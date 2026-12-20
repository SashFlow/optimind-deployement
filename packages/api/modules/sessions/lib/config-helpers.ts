export function configRecordingEnabled(config: unknown): boolean {
	if (!config || typeof config !== "object") {
		return false;
	}
	const c = config as {
		recording_enabled?: boolean;
		recordingEnabled?: boolean;
	};
	return Boolean(c.recording_enabled ?? c.recordingEnabled);
}

export type EgressMode =
	| "track"
	| "room_composite"
	| "composite_participant";

export const EGRESS_MODES = [
	"track",
	"room_composite",
	"composite_participant",
] as const;

export function egressModeRecordsTracks(mode: EgressMode): boolean {
	return mode === "track" || mode === "composite_participant";
}

export function egressModeRecordsComposite(mode: EgressMode): boolean {
	return mode === "room_composite" || mode === "composite_participant";
}

export function configEgressMode(config: unknown): EgressMode {
	if (!config || typeof config !== "object") {
		return "track";
	}
	const c = config as {
		egress_mode?: string;
		egressMode?: string;
	};
	const raw = (c.egress_mode ?? c.egressMode ?? "track")
		.toString()
		.trim()
		.toLowerCase()
		.replace(/-/g, "_");
	if (
		raw === "composite_participant" ||
		raw === "composite_and_participant" ||
		raw === "composite_and_track" ||
		raw === "both"
	) {
		return "composite_participant";
	}
	if (
		raw === "room_composite" ||
		raw === "roomcomposite" ||
		raw === "composite"
	) {
		return "room_composite";
	}
	return "track";
}
