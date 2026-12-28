import {
	type PostProcessingAuditInterval,
	type PostProcessingAuditKpi,
	type PostProcessingAuditMode,
	type PostProcessingAuditMoment,
	type PostProcessingAuditPhase,
	type PostProcessingAuditSummary,
	stripAgentDirectives,
} from "@repo/utils";

const YAW_T = 25;
const PITCH_T = 20;
const EXIT_FRAC = 0.6;
const GAZE_MIN_SEC = 3;
const GAZE_MERGE_GAP = 2;
const EXTRA_PERSON_MIN_SEC = 5;
/** Only the applicant may be on screen. */
export const MAX_PEOPLE_ALLOWED = 1;
const LIPSYNC_POOR_RUN = 3;
const LOST_FACE_MIN_SEC = 3;
const MERGE_WINDOW = 3;
const MAX_MOMENT_SEC = 30;

const LENIENT = new Set(["body_capture", "id_capture"]);
const PHASE_LABEL: Record<string, string> = {
	intro: "Intro",
	face_capture: "Face capture",
	body_capture: "Full-body capture",
	id_capture: "ID capture (+OTP wait)",
	qa: "Q&A / closing",
};

const RX_FACE = /face the camera|face capture (has )?started|चेहरा/i;
const RX_BODY = /body scan has started|stand back|full body|पीछे जाइए|पूरा शरीर/i;
const RX_ID =
	/बॉडी स्कैन हो गया|body scan (is )?(complete|done|finished)|आधार कार्ड (कैमरे|सामने)|(show|hold)[^.]{0,30}aadhaar/i;
const RX_QA =
	/आधार वेरिफिकेशन हो गया|aadhaar verification (is )?(complete|done)|aadhaar (is )?verified and|let'?s confirm your date of birth/i;

type Turn = {
	role: string;
	start_sec: number;
	end_sec: number;
	text: string;
};

type AttrSegment = {
	start: number;
	end: number;
	class: string;
};

type MomentItem = {
	a: number;
	b: number;
	kind: string;
	score: number;
	detail: string;
};

function asRecord(value: unknown): Record<string, unknown> {
	return value && typeof value === "object" && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

function asArray(value: unknown): unknown[] {
	return Array.isArray(value) ? value : [];
}

function num(value: unknown, fallback = 0): number {
	return typeof value === "number" && Number.isFinite(value)
		? value
		: fallback;
}

function ts(sec: number): string {
	const safe = Math.max(0, sec);
	const h = Math.floor(safe / 3600);
	const m = Math.floor((safe % 3600) / 60);
	const s = Math.floor(safe % 60);
	return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function median(values: number[]): number {
	if (values.length === 0) {
		return 0;
	}
	const sorted = [...values].sort((a, b) => a - b);
	const mid = Math.floor(sorted.length / 2);
	return sorted.length % 2 === 0
		? (sorted[mid - 1]! + sorted[mid]!) / 2
		: sorted[mid]!;
}

function mean(values: number[]): number {
	if (values.length === 0) {
		return 0;
	}
	return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function stepOf(times: number[]): number {
	if (times.length < 2) {
		return 1;
	}
	return median(times.slice(1).map((time, i) => time - times[i]!));
}

function runs(
	flags: boolean[],
	times: number[],
	step: number,
): Array<[number, number]> {
	const out: Array<[number, number]> = [];
	let start: number | null = null;
	for (let i = 0; i < flags.length; i++) {
		if (flags[i] && start == null) {
			start = i;
		}
		if ((!flags[i] || i === flags.length - 1) && start != null) {
			const last = flags[i] ? i : i - 1;
			out.push([times[start]!, times[last]! + step]);
			start = null;
		}
	}
	return out;
}

function mergeIntervals(
	intervals: Array<[number, number]>,
	gap: number,
): Array<[number, number]> {
	const out: Array<[number, number]> = [];
	for (const [a, b] of [...intervals].sort((x, y) => x[0] - y[0])) {
		const last = out[out.length - 1];
		if (last && a - last[1] <= gap) {
			last[1] = Math.max(last[1], b);
		} else {
			out.push([a, b]);
		}
	}
	return out;
}

function medfilt3(values: number[]): number[] {
	return values.map((_, i) =>
		median(values.slice(Math.max(0, i - 1), i + 2)),
	);
}

function turnsOf(audit: Record<string, unknown>): Turn[] {
	return asArray(asRecord(audit.transcript).turns).flatMap((item) => {
		const row = asRecord(item);
		if (typeof row.role !== "string") {
			return [];
		}
		return [
			{
				role: row.role,
				start_sec: num(row.start_sec),
				end_sec: num(row.end_sec),
				text: typeof row.text === "string" ? row.text : "",
			},
		];
	});
}

function attrSegments(audit: Record<string, unknown>): AttrSegment[] {
	return asArray(asRecord(audit.attribution).segments).flatMap((item) => {
		const row = asRecord(item);
		return [
			{
				start: num(row.start),
				end: num(row.end),
				class: typeof row.class === "string" ? row.class : "silence",
			},
		];
	});
}

function detectPhases(
	turns: Turn[],
	dur: number,
): Array<[string, number, number]> {
	const agent = turns.filter((turn) => turn.role === "agent");
	const first = (rx: RegExp, after: number) => {
		for (const turn of agent) {
			if (turn.start_sec >= after && rx.test(turn.text)) {
				return turn.start_sec;
			}
		}
		return null;
	};
	const face = first(RX_FACE, 0);
	const body = first(RX_BODY, face ?? 0);
	const idc = body != null ? first(RX_ID, body) : null;
	const qa = idc != null ? first(RX_QA, idc) : null;
	const found = (
		[
			["intro", 0],
			["face_capture", face],
			["body_capture", body],
			["id_capture", idc],
			["qa", qa],
		] as Array<[string, number | null]>
	).filter((row): row is [string, number] => row[1] != null);
	found.sort((a, b) => a[1] - b[1]);
	return found.map(([name, start], i) => [
		name,
		start,
		found[i + 1]?.[1] ?? dur,
	]);
}

function phaseOf(phases: Array<[string, number, number]>, t: number): string {
	for (const [name, a, b] of phases) {
		if (a <= t && t < b) {
			return name;
		}
	}
	return "qa";
}

function speakerAt(segments: AttrSegment[], a: number, b: number): string {
	const counts = new Map<string, number>();
	for (const seg of segments) {
		const ov = Math.min(b, seg.end) - Math.max(a, seg.start);
		if (ov > 0) {
			counts.set(seg.class, (counts.get(seg.class) ?? 0) + ov);
		}
	}
	const spoken = [...counts.values()].reduce((sum, value) => sum + value, 0);
	counts.set("silence", Math.max(0, b - a - spoken));
	return (
		[...counts.entries()].sort((x, y) => y[1] - x[1])[0]?.[0] ?? "silence"
	);
}

function snippet(turns: Turn[], a: number, b: number): string {
	let best: Turn | null = null;
	let bestOv = 0;
	for (const turn of turns) {
		const ov = Math.min(b, turn.end_sec) - Math.max(a, turn.start_sec);
		if (ov > bestOv) {
			best = turn;
			bestOv = ov;
		}
	}
	if (!best) {
		return "";
	}
	const text = stripAgentDirectives(best.text.replace(/\s+/g, " "));
	if (!text) {
		return "";
	}
	return `${best.role.charAt(0).toUpperCase()}${best.role.slice(1)}: "${text.slice(0, 110)}${text.length > 110 ? "…" : ""}"`;
}

function flagSummary(items: MomentItem[]): string {
	const by = new Map<string, MomentItem[]>();
	for (const item of items) {
		const list = by.get(item.kind) ?? [];
		list.push(item);
		by.set(item.kind, list);
	}
	return [...by.entries()]
		.sort(([a], [b]) => a.localeCompare(b))
		.map(([kind, list]) => {
			const secs = list.reduce((sum, item) => sum + (item.b - item.a), 0);
			if (kind === "Extra person in frame") {
				const maxPeople = Math.max(
					...list.map(
						(item) => Number.parseInt(item.detail, 10) || 0,
					),
				);
				return `${kind} (up to ${maxPeople} people, ${secs.toFixed(0)}s)`;
			}
			const extra =
				list.length === 1
					? list[0]!.detail
					: `${list.length} times, ${Math.max(1, Math.round(secs))}s in total`;
			return `${kind} (${extra})`;
		})
		.join("; ");
}

/**
 * Build the local review summary from a finished audit.json.
 * Audio mode uses transcript + attribution only.
 */
export function buildAuditSummary(
	auditRaw: unknown,
	mode: PostProcessingAuditMode,
): PostProcessingAuditSummary {
	const audit = asRecord(auditRaw);
	const turns = turnsOf(audit);
	const segments = attrSegments(audit);
	const durationSec =
		typeof audit.video_duration_sec === "number"
			? audit.video_duration_sec
			: typeof asRecord(audit.attribution).session_duration_sec ===
					"number"
				? (asRecord(audit.attribution).session_duration_sec as number)
				: null;
	const dur = durationSec && durationSec > 0 ? durationSec : 0;
	const phases = detectPhases(turns, dur || 1);
	const isLenient = (t: number) => LENIENT.has(phaseOf(phases, t));
	const moments: MomentItem[] = [];
	const extraPerson: PostProcessingAuditInterval[] = [];
	const gazeAway: Array<
		PostProcessingAuditInterval & { direction?: string; speaking?: string }
	> = [];
	let lipsyncTurns = 0;
	let lipsyncGood = 0;
	let lipsyncFair = 0;
	let lipsyncPoor = 0;
	const poorLipsyncTurns: number[] = [];
	const poorLipsync: PostProcessingAuditInterval[] = [];
	const backgroundSpeech: PostProcessingAuditInterval[] = [];

	const add = (
		a: number,
		b: number,
		kind: string,
		score: number,
		detail: string,
		relaxOnly = false,
	) => {
		let nextScore = score;
		if (isLenient((a + b) / 2)) {
			if (!relaxOnly) {
				return;
			}
			nextScore = Math.max(1, score - 1);
		}
		moments.push({ a, b, kind, score: nextScore, detail });
	};

	const totals = asRecord(asRecord(audit.attribution).totals_sec);
	if (segments.length > 0) {
		const bg = segments
			.filter((seg) => seg.class === "background_speech")
			.map((seg) => [seg.start, seg.end] as [number, number]);
		for (const [a, b] of mergeIntervals(bg, 1.5)) {
			backgroundSpeech.push({
				startSec: a,
				endSec: b,
				durationSec: b - a,
				label: "Background speech",
			});
			add(
				a,
				b,
				"Background speech",
				b - a >= 2 ? 3 : 2,
				`${Math.max(1, Math.round(b - a))}s`,
				true,
			);
		}
	}

	if (mode === "full") {
		const hcSamples = asArray(asRecord(audit.human_count).samples).map(
			(item) => asRecord(item),
		);
		if (hcSamples.length > 0) {
			const htimes = hcSamples.map((row) => num(row.time_sec));
			const hstep = stepOf(htimes);
			const counts = hcSamples.map((row) => num(row.humans));
			const extra = mergeIntervals(
				runs(
					counts.map((count) => count > MAX_PEOPLE_ALLOWED),
					htimes,
					hstep,
				).filter(([a, b]) => b - a >= EXTRA_PERSON_MIN_SEC),
				2,
			);
			for (const [a, b] of extra) {
				const mx = Math.max(
					...hcSamples
						.filter(
							(row) =>
								num(row.time_sec) >= a && num(row.time_sec) < b,
						)
						.map((row) => num(row.humans)),
				);
				extraPerson.push({
					startSec: a,
					endSec: b,
					durationSec: b - a,
					label: `Up to ${mx} people`,
					extra: String(mx),
				});
				add(
					a,
					b,
					"Extra person in frame",
					mx > MAX_PEOPLE_ALLOWED + 1 ? 3 : 2,
					`${mx} people`,
					true,
				);
			}
		}

		const gaze = asRecord(audit.gaze);
		const gazeSamples = asArray(gaze.samples).map((item) => asRecord(item));
		if (gazeSamples.length > 0) {
			const times = gazeSamples.map((row) => num(row.time_sec));
			const step = stepOf(times);
			const usable = gazeSamples.filter(
				(row) =>
					row.has_face === true &&
					row.face_count === 1 &&
					typeof row.yaw_deg === "number" &&
					!isLenient(num(row.time_sec)),
			);
			const baseline = usable.length
				? usable
				: gazeSamples.filter(
						(row) =>
							row.has_face === true &&
							typeof row.yaw_deg === "number",
					);
			const yb = median(baseline.map((row) => num(row.yaw_deg)));
			const pb = median(baseline.map((row) => num(row.pitch_deg)));
			const valid: boolean[] = [];
			const yaw: number[] = [];
			const pit: number[] = [];
			for (const row of gazeSamples) {
				const ok =
					row.has_face === true &&
					typeof row.yaw_deg === "number" &&
					!isLenient(num(row.time_sec));
				valid.push(ok);
				yaw.push(ok ? num(row.yaw_deg) - yb : 0);
				pit.push(ok ? num(row.pitch_deg) - pb : 0);
			}
			const yawF = medfilt3(yaw);
			const pitF = medfilt3(pit);
			const away: boolean[] = [];
			let state = false;
			for (let i = 0; i < yawF.length; i++) {
				if (!valid[i]) {
					away.push(false);
					state = false;
					continue;
				}
				if (state) {
					state =
						Math.abs(yawF[i]!) > YAW_T * EXIT_FRAC ||
						Math.abs(pitF[i]!) > PITCH_T * EXIT_FRAC;
				} else {
					state =
						Math.abs(yawF[i]!) > YAW_T ||
						Math.abs(pitF[i]!) > PITCH_T;
				}
				away.push(state);
			}
			for (const [a, b] of mergeIntervals(
				runs(away, times, step),
				GAZE_MERGE_GAP,
			)) {
				if (b - a < GAZE_MIN_SEC) {
					continue;
				}
				const idx = times
					.map((time, i) => (time >= a && time < b ? i : -1))
					.filter((i) => i >= 0);
				const my = mean(idx.map((i) => yawF[i]!));
				const mp = mean(idx.map((i) => pitF[i]!));
				const sideways = Math.abs(my) / YAW_T >= Math.abs(mp) / PITCH_T;
				const direction = sideways
					? `sideways ${my < 0 ? "left" : "right"}`
					: mp > 0
						? "down"
						: "up";
				const speaking = speakerAt(segments, a, b);
				gazeAway.push({
					startSec: a,
					endSec: b,
					durationSec: b - a,
					label: direction,
					direction,
					speaking,
				});
				if (!sideways) {
					continue;
				}
				const kind = `Looked away (${direction.replace("sideways ", "")})`;
				let score = 2;
				if (speaking === "applicant") {
					score = 3;
				}
				add(a, b, kind, score, `${(b - a).toFixed(0)}s`);
			}
			for (const [a, b] of runs(
				gazeSamples.map((row) => row.has_face !== true),
				times,
				step,
			)) {
				if (b - a >= LOST_FACE_MIN_SEC) {
					add(a, b, "Face not visible", 3, `${(b - a).toFixed(0)}s`);
				}
			}
		}

		const lipsyncResults = asArray(asRecord(audit.lipsync).results).map(
			(item) => asRecord(item),
		);
		lipsyncTurns = lipsyncResults.length;
		for (const row of lipsyncResults) {
			const quality = String(row.quality ?? "").toUpperCase();
			if (quality === "GOOD") {
				lipsyncGood += 1;
			} else if (quality === "FAIR") {
				lipsyncFair += 1;
			} else if (quality === "POOR") {
				lipsyncPoor += 1;
				const start = num(row.start_sec);
				const end = Math.max(start, num(row.end_sec, start));
				poorLipsyncTurns.push(start);
				poorLipsync.push({
					startSec: start,
					endSec: end,
					durationSec: end - start,
					label: "Poor lip sync",
				});
			}
		}
		let poor: Record<string, unknown>[] = [];
		for (const row of [...lipsyncResults, null]) {
			if (row && row.quality === "POOR") {
				poor.push(row);
				continue;
			}
			if (poor.length >= LIPSYNC_POOR_RUN) {
				add(
					num(poor[0]?.start_sec),
					num(poor[poor.length - 1]?.end_sec),
					"Poor lip sync",
					2,
					`${poor.length} turns in a row`,
				);
			}
			poor = [];
		}
	}

	moments.sort((a, b) => a.a - b.a);
	const merged: Array<{
		a: number;
		b: number;
		items: MomentItem[];
		score: number;
		who: string;
		snip: string;
		phase: string;
	}> = [];
	for (const moment of moments) {
		const last = merged[merged.length - 1];
		if (
			last &&
			moment.a - last.b <= MERGE_WINDOW &&
			moment.a - last.a < MAX_MOMENT_SEC
		) {
			last.b = Math.max(last.b, moment.b);
			last.items.push(moment);
		} else {
			merged.push({
				a: moment.a,
				b: moment.b,
				items: [moment],
				score: 0,
				who: "",
				snip: "",
				phase: "",
			});
		}
	}
	for (const cluster of merged) {
		const types = new Set(
			cluster.items.map((item) => item.kind.split(" (")[0]),
		);
		cluster.score =
			cluster.items.reduce((sum, item) => sum + item.score, 0) +
			(types.size > 1 ? 2 : 0);
		cluster.who = speakerAt(segments, cluster.a, cluster.b);
		cluster.snip = snippet(turns, cluster.a, cluster.b);
		cluster.phase =
			PHASE_LABEL[phaseOf(phases, (cluster.a + cluster.b) / 2)] ??
			"Q&A / closing";
	}
	const ranked = [...merged].sort((a, b) => b.score - a.score);
	const highPriorityCount = ranked.filter((item) => item.score >= 5).length;
	const glance = [
		{
			label: "Review moments",
			value: `${ranked.length} (${highPriorityCount} high-priority)`,
		},
		{
			label: "Transcript",
			value: `${turns.length} turns`,
		},
	];
	// The detector's own peak counts a single frame, so a momentary false
	// positive would flag the session. Only sustained intervals count.
	const rawMax = asRecord(audit.human_count).max_humans;
	const maxPeople =
		typeof rawMax !== "number"
			? null
			: extraPerson.length > 0
				? Math.max(...extraPerson.map((row) => Number(row.extra)))
				: Math.min(rawMax, MAX_PEOPLE_ALLOWED);
	const speech =
		Object.keys(totals).length > 0
			? {
					agentSec: num(totals.agent),
					applicantSec: num(totals.applicant),
					backgroundSec: num(totals.background_speech),
					noiseSec: num(totals.noise),
				}
			: undefined;
	if (speech) {
		glance.push({
			label: "Speech split",
			value: `Agent ${speech.agentSec.toFixed(0)}s · Applicant ${speech.applicantSec.toFixed(0)}s · Background ${speech.backgroundSec.toFixed(0)}s · Noise ${speech.noiseSec.toFixed(0)}s`,
		});
	}
	if (mode === "full") {
		if (maxPeople != null) {
			const extraSec = extraPerson.reduce(
				(sum, row) => sum + row.durationSec,
				0,
			);
			glance.push({
				label: "People in frame",
				value:
					maxPeople > MAX_PEOPLE_ALLOWED
						? `Up to ${maxPeople} people. Extra person for ${extraSec.toFixed(0)}s across ${extraPerson.length} interval${extraPerson.length === 1 ? "" : "s"}`
						: "Only the applicant was seen in frame",
			});
		}
		const gaze = asRecord(audit.gaze);
		if (typeof gaze.looking_away_ratio === "number") {
			glance.push({
				label: "Gaze away",
				value: `${Math.round(gaze.looking_away_ratio * 100)}% away, ${gazeAway.length} sustained episode${gazeAway.length === 1 ? "" : "s"} of ${GAZE_MIN_SEC}s or more`,
			});
		}
		if (lipsyncTurns > 0) {
			glance.push({
				label: "Lip-sync",
				value: `GOOD ${lipsyncGood} · FAIR ${lipsyncFair} · POOR ${lipsyncPoor}`,
			});
		}
	}

	const summaryMoments: PostProcessingAuditMoment[] = ranked
		.slice(0, 25)
		.map((item) => ({
			startSec: item.a,
			endSec: item.b,
			phase: item.phase,
			score: item.score,
			flags: flagSummary(item.items),
			speaking: item.who,
			context: item.snip,
		}));

	const headline =
		highPriorityCount > 0
			? `${highPriorityCount} high-priority review moment${highPriorityCount === 1 ? "" : "s"}`
			: ranked.length > 0
				? `${ranked.length} review moment${ranked.length === 1 ? "" : "s"}`
				: mode === "audio"
					? "No background-speech review moments"
					: "No material review moments";

	const disposition: PostProcessingAuditSummary["disposition"] =
		highPriorityCount > 0
			? "Negative"
			: ranked.length > 0
				? "Review"
				: "Clear";

	const highWindows = ranked
		.filter((item) => item.score >= 5)
		.slice(0, 3)
		.map(
			(item) =>
				`${ts(item.a)} to ${ts(item.b)} (${item.phase}: ${flagSummary(item.items)})`,
		);
	const insightParts = [
		disposition === "Negative"
			? `The video audit disposition is Negative. ${highPriorityCount} window${highPriorityCount === 1 ? "" : "s"} need a person to confirm before this session can be accepted.`
			: disposition === "Review"
				? `The video audit found ${ranked.length} review moment${ranked.length === 1 ? "" : "s"} that a person should confirm.`
				: "The video audit found no material review moments.",
	];
	if (highWindows.length > 0) {
		insightParts.push(`Priority windows: ${highWindows.join("; ")}.`);
	}
	if (extraPerson.length > 0) {
		const extraSec = extraPerson.reduce(
			(sum, row) => sum + row.durationSec,
			0,
		);
		insightParts.push(
			`An extra person was in frame for ${extraSec.toFixed(0)}s across ${extraPerson.length} interval${extraPerson.length === 1 ? "" : "s"}.`,
		);
	}
	if (speech && speech.backgroundSec >= 2) {
		insightParts.push(
			`Background voices accounted for ${speech.backgroundSec.toFixed(0)}s of the session audio.`,
		);
	}

	const kpis: PostProcessingAuditKpi[] = [
		{
			kpi: "Review moments",
			result: `${ranked.length} total, ${highPriorityCount} high priority`,
			status:
				highPriorityCount > 0
					? "Review"
					: ranked.length > 0
						? "Watch"
						: "Pass",
		},
	];
	if (speech) {
		kpis.push({
			kpi: "Speech split",
			result: `Agent ${speech.agentSec.toFixed(0)}s · Applicant ${speech.applicantSec.toFixed(0)}s · Background ${speech.backgroundSec.toFixed(0)}s · Noise ${speech.noiseSec.toFixed(0)}s`,
			status: speech.backgroundSec >= 2 ? "Watch" : "Pass",
		});
	}
	kpis.push({
		kpi: "Transcript",
		result: `${turns.length} turns`,
		status: turns.length > 0 ? "Complete" : "Not run",
	});
	if (mode === "full") {
		if (maxPeople != null) {
			const extraSec = extraPerson.reduce(
				(sum, row) => sum + row.durationSec,
				0,
			);
			kpis.push({
				kpi: "People in frame",
				result:
					maxPeople > MAX_PEOPLE_ALLOWED
						? `Up to ${maxPeople} people seen. Extra people for ${extraSec.toFixed(0)}s.`
						: "Only one person seen.",
				status: maxPeople > MAX_PEOPLE_ALLOWED ? "Review" : "Pass",
			});
		}
		const gaze = asRecord(audit.gaze);
		if (typeof gaze.looking_away_ratio === "number") {
			kpis.push({
				kpi: "Gaze away",
				result: `${Math.round(gaze.looking_away_ratio * 100)}% of the session, ${gazeAway.length} look${gazeAway.length === 1 ? "" : "s"} of ${GAZE_MIN_SEC}s or more.`,
				status: gazeAway.length > 0 ? "Watch" : "Pass",
			});
		}
		if (lipsyncTurns > 0) {
			kpis.push({
				kpi: "Lip-sync",
				result: `${lipsyncGood} good, ${lipsyncFair} fair, ${lipsyncPoor} poor.`,
				status: lipsyncPoor >= 3 ? "Watch" : "Pass",
			});
		}
	}

	const phaseRows: PostProcessingAuditPhase[] = phases.map(
		([name, start, end]) => ({
			name: PHASE_LABEL[name] ?? name,
			startSec: start,
			endSec: end,
			checks: LENIENT.has(name)
				? "Relaxed: gaze, face-visible and lip-sync off; person and background on"
				: "Strict: all checks on",
		}),
	);

	return {
		mode,
		durationSec,
		headline,
		glance,
		moments: summaryMoments,
		highPriorityCount,
		disposition,
		insight: insightParts.join(" "),
		kpis,
		phases: phaseRows,
		speech,
		maxOnScreen: mode === "full" ? (maxPeople ?? undefined) : undefined,
		extraPerson: extraPerson.length > 0 ? extraPerson : undefined,
		gazeAway: gazeAway.length > 0 ? gazeAway : undefined,
		backgroundSpeech:
			backgroundSpeech.length > 0 ? backgroundSpeech : undefined,
		poorLipsync: poorLipsync.length > 0 ? poorLipsync : undefined,
		lipsync:
			lipsyncTurns > 0
				? {
						turns: lipsyncTurns,
						good: lipsyncGood,
						fair: lipsyncFair,
						poor: lipsyncPoor,
						poorTurns: poorLipsyncTurns,
					}
				: undefined,
	};
}

export function formatAuditMomentTime(moment: PostProcessingAuditMoment) {
	return `${ts(moment.startSec)}–${ts(moment.endSec)}`;
}
