/**
 * Prebuilt session tools: bundled Python RPC triggers + session UI modalities.
 * Enabling a tool auto-enables the matching client overlay/RPC registration.
 */

export const PREBUILT_TOOL_KEYS = [
	"face_capture",
	"id_capture",
	"body_capture",
	"otp_input",
	"aadhaar_otp_input",
	"memory_test",
	"drawing_test",
	"record_response",
] as const;

export type PrebuiltToolKey = (typeof PREBUILT_TOOL_KEYS)[number];

export type PrebuiltToolOverride = {
	/** LLM-facing tool pack name (org tool `name`). */
	name?: string;
	description?: string;
	/** Full Python script; when omitted, catalog default is used. */
	script?: string;
};

export type PrebuiltToolEntry = {
	enabled: boolean;
} & PrebuiltToolOverride;

export type PrebuiltToolsConfig = Partial<
	Record<PrebuiltToolKey, PrebuiltToolEntry>
>;

export type PrebuiltToolCatalogItem = {
	key: PrebuiltToolKey;
	label: string;
	summary: string;
	defaultName: string;
	defaultDescription: string;
	defaultScript: string;
	/** Feature output hint key used in Call Session / docs. */
	featureOutput?: string;
};

const FACE_CAPTURE_SCRIPT = `from livekit.agents import function_tool, RunContext

class Tools:
    def __init__(self, host):
        self.host = host

    @function_tool(on_duplicate="reject")
    async def face_capture(self, context: RunContext) -> str:
        """Ask the candidate to keep their face still for face capture. Only call this once."""
        if getattr(self, "_face_capture_started", False):
            return "error: face capture has already been requested"
        try:
            room_io = context.session.room_io
        except RuntimeError:
            return "error: room not available yet"
        await context.wait_for_playout()
        participant = room_io.linked_participant
        if participant is None:
            return "error: no candidate participant in the room"
        try:
            response = await room_io.room.local_participant.perform_rpc(
                destination_identity=participant.identity,
                method="start_face_capture",
                payload="",
            )
        except Exception as e:
            return f"error: RPC failed: {e}"
        self._face_capture_started = True
        context.session.history.add_message(
            role="system",
            content="Face capture started. DO NOT REVEAL, DO NOT REPLY ",
        )
        return f"Face capture started: {response}"
`;

const ID_CAPTURE_SCRIPT = `from livekit.agents import function_tool, RunContext

class Tools:
    def __init__(self, host):
        self.host = host

    @function_tool()
    async def verify_identity(self, context: RunContext) -> str:
        """Ask the candidate to show their ID card for verification.

        Call this when you need the candidate to present a government ID.
        The browser opens a capture overlay. Wait for confirmation that
        the ID was submitted before continuing sensitive steps.
        """
        try:
            room_io = context.session.room_io
        except RuntimeError:
            return "error: room not available yet"
        participant = room_io.linked_participant
        if participant is None:
            return "error: no candidate participant in the room"
        try:
            response = await room_io.room.local_participant.perform_rpc(
                destination_identity=participant.identity,
                method="start_id_capture",
                payload="",
            )
            return (
                f"ID capture request sent: {response}. "
                "Waiting for candidate to submit ID."
            )
        except Exception as e:
            return f"error: failed to start ID capture: {e}"
`;

const BODY_CAPTURE_SCRIPT = `from livekit.agents import function_tool, RunContext

class Tools:
    def __init__(self, host):
        self.host = host

    @function_tool()
    async def body_capture(self, context: RunContext) -> str:
        """Ask the candidate to stand so their body is in frame for body capture."""
        try:
            room_io = context.session.room_io
        except RuntimeError:
            return "error: room not available yet"
        participant = room_io.linked_participant
        if participant is None:
            return "error: no candidate participant in the room"
        try:
            response = await room_io.room.local_participant.perform_rpc(
                destination_identity=participant.identity,
                method="start_body_capture",
                payload="",
            )
        except Exception as e:
            return f"error: RPC failed: {e}"
        return f"Body capture started: {response}"
`;

const OTP_INPUT_SCRIPT = `from livekit.agents import function_tool, RunContext
import json

class Tools:
    def __init__(self, host):
        self.host = host

    @function_tool()
    async def request_otp(self, context: RunContext) -> str:
        """Open the candidate's OTP input popover in the browser.

        Send the OTP out-of-band first (SMS/email), then call this.
        Returns when the popover has opened — not when the OTP is submitted.
        """
        try:
            room_io = context.session.room_io
        except RuntimeError:
            return "error: room not available yet"
        participant = room_io.linked_participant
        if participant is None:
            return "error: no candidate participant in the room"
        payload = json.dumps({
            "length": 6,
            "hint": "Enter the code we just sent you",
        })
        try:
            response = await room_io.room.local_participant.perform_rpc(
                destination_identity=participant.identity,
                method="start_otp_input",
                payload=payload,
            )
        except Exception as e:
            return f"error: RPC failed: {e}"
        return f"OTP input started: {response}"
`;

const AADHAAR_OTP_SCRIPT = `from livekit.agents import function_tool, RunContext
import json

class Tools:
    def __init__(self, host):
        self.host = host

    @function_tool()
    async def request_aadhaar_otp(self, context: RunContext, aadhaar_number: str) -> str:
        """Open the candidate's Aadhaar OTP popover and start OKYC OTP.

        Pass the 12-digit Aadhaar number. The browser requests the OTP,
        collects the code, verifies it, then notifies you via add_context.
        Returns when the popover has opened — not when verification finishes.
        """
        try:
            room_io = context.session.room_io
        except RuntimeError:
            return "error: room not available yet"
        participant = room_io.linked_participant
        if participant is None:
            return "error: no candidate participant in the room"
        payload = json.dumps({
            "length": 6,
            "hint": "Enter the Aadhaar OTP sent to your registered mobile",
            "aadhaar_number": aadhaar_number,
        })
        try:
            response = await room_io.room.local_participant.perform_rpc(
                destination_identity=participant.identity,
                method="start_aadhaar_otp_input",
                payload=payload,
            )
        except Exception as e:
            return f"error: RPC failed: {e}"
        return f"Aadhaar OTP input started: {response}"
`;

const MEMORY_TEST_SCRIPT = `from livekit.agents import function_tool, RunContext
import json

class Tools:
    def __init__(self, host):
        self.host = host

    @function_tool(on_duplicate="reject")
    async def memory_encoding(self, context: RunContext) -> str:
        """Show the candidate a timed set of images to remember. Only call this once before delayed recall."""
        if getattr(self, "_memory_test_started", False):
            return "error: memory encoding has already been requested"
        try:
            room_io = context.session.room_io
        except RuntimeError:
            return "error: room not available yet"
        await context.wait_for_playout()
        participant = room_io.linked_participant
        if participant is None:
            return "error: no candidate participant in the room"
        try:
            response = await room_io.room.local_participant.perform_rpc(
                destination_identity=participant.identity,
                method="start_memory_test",
                payload=json.dumps({
                    "title": "Remember these images",
                    "durationSeconds": 30,
                    "imageIds": ["apple", "key", "chair"],
                }),
            )
        except Exception as e:
            return f"error: RPC failed: {e}"
        self._memory_test_started = True
        context.session.history.add_message(
            role="system",
            content=(
                "Memory encoding started. Wait for memory_test_encoded, then later "
                "ask the candidate to recall the images. DO NOT REVEAL THE IMAGE LIST."
            ),
        )
        return f"Memory encoding started: {response}"
`;

const DRAWING_TEST_SCRIPT = `from livekit.agents import function_tool, RunContext
import json

class Tools:
    def __init__(self, host):
        self.host = host

    @function_tool(on_duplicate="reject")
    async def clock_drawing(self, context: RunContext) -> str:
        """Ask the candidate to draw a wall clock on the on-screen canvas. Only call this once."""
        if getattr(self, "_drawing_test_started", False):
            return "error: drawing test has already been requested"
        try:
            room_io = context.session.room_io
        except RuntimeError:
            return "error: room not available yet"
        await context.wait_for_playout()
        participant = room_io.linked_participant
        if participant is None:
            return "error: no candidate participant in the room"
        try:
            response = await room_io.room.local_participant.perform_rpc(
                destination_identity=participant.identity,
                method="start_drawing_test",
                payload=json.dumps({"prompt": "Draw a wall clock showing 11:10"}),
            )
        except Exception as e:
            return f"error: RPC failed: {e}"
        self._drawing_test_started = True
        context.session.history.add_message(
            role="system",
            content=(
                "Clock drawing started. Wait for drawing_test_completed before "
                "continuing. DO NOT REPLY YET."
            ),
        )
        return f"Drawing test started: {response}"
`;

const RECORD_RESPONSE_SCRIPT = `from livekit.agents import function_tool, RunContext
from datetime import datetime, timezone
import json

class Tools:
    def __init__(self, host):
        self.host = host

    def _valid_records(self):
        return [
            item
            for item in list(self.host.records)
            if isinstance(item, dict)
            and str(item.get("question", "")).strip()
            and str(item.get("answer", "")).strip()
        ]

    def _format_responses_for_display(self, records) -> str:
        lines = []
        for index, item in enumerate(records, start=1):
            question = str(item.get("question", "")).strip()
            answer = str(item.get("answer", "")).strip()
            lines.append(f"{index}. Q: {question}\\n   A: {answer}")
        return "\\n".join(lines)

    async def _open_confirmation(
        self,
        context: RunContext,
        prompt: str,
        accept_label: str,
    ) -> str:
        try:
            room_io = context.session.room_io
        except RuntimeError:
            return "error: room not available yet"
        participant = room_io.linked_participant
        if participant is None:
            return "error: no candidate participant in the room"
        payload = json.dumps({
            "prompt": (prompt or "").strip() or "Please confirm to continue.",
            "acceptLabel": (accept_label or "").strip() or "I accept",
        })
        try:
            response = await room_io.room.local_participant.perform_rpc(
                destination_identity=participant.identity,
                method="start_confirmation",
                payload=payload,
            )
        except Exception as exc:
            return f"error: confirmation UI failed ({exc})"
        return f"Confirmation UI opened: {response}"

    @function_tool()
    async def request_confirmation(
        self,
        context: RunContext,
        prompt: str = "Please confirm to continue.",
        accept_label: str = "I accept",
    ) -> str:
        """Open an on-screen checkbox confirmation for the candidate.

        Use after a declaration or regulatory statement, or any yes/no
        confirmation that is not the full saved Q&A review. Wait for
        confirmation_accepted or confirmation_declined via add_context.
        """
        return await self._open_confirmation(context, prompt, accept_label)

    @function_tool()
    async def save_answer(self, question: str, answer: str) -> str:
        """Save the current question and the user's answer.

        Call immediately after the user gives a clear answer to one interview
        question. Pass the question text you asked and the user's answer.
        """
        q = (question or "").strip()
        a = (answer or "").strip()
        if not q or not a:
            return "error: both question and answer are required"
        self.host.records.append({"question": q, "answer": a})
        self.host.state["responses_confirmed"] = False
        return f"Saved answer ({len(self.host.records)} total)."

    @function_tool()
    async def confirm_responses(self, context: RunContext) -> str:
        """Show all saved Q&A on screen and ask the user to confirm them.

        Call once after all interview questions are answered and before
        submit_user_responses. Opens the confirmation popover with every saved
        response. Then wait for confirmation_accepted or confirmation_declined
        before continuing.
        """
        records = self._valid_records()
        if not records:
            return "error: no answers saved yet — call save_answer first"
        summary = self._format_responses_for_display(records)
        prompt = (
            "Please review your answers below and confirm they are correct:\\n\\n"
            f"{summary}\\n\\n"
            "I confirm that these answers are true and complete."
        )
        self.host.state["responses_confirmed"] = False
        opened = await self._open_confirmation(
            context,
            prompt,
            "I confirm these answers are correct",
        )
        if opened.startswith("error:"):
            return opened
        return (
            f"{opened} ({len(records)} response(s)). "
            "Wait for confirmation_accepted before calling submit_user_responses "
            "with user_confirmed=True. If confirmation_declined, ask which answers "
            "to correct, call save_answer again, then call confirm_responses again."
        )

    @function_tool()
    async def submit_user_responses(
        self,
        context: RunContext,
        user_confirmed: bool = False,
    ) -> str:
        """Upload all saved Q&A pairs as User_response.json for this session.

        Call once after confirm_responses and the user accepted on screen
        (confirmation_accepted). Set user_confirmed=True only after that accept.
        Do not call this if the user declined.
        """
        del context
        if not user_confirmed:
            return (
                "error: responses not confirmed — call confirm_responses, wait "
                "for the user to accept, then call again with user_confirmed=True"
            )
        records = self._valid_records()
        if not records:
            return "error: no answers saved yet — call save_answer first"
        payload = {
            "generatedAt": datetime.now(timezone.utc).isoformat(),
            "count": len(records),
            "responses": [
                {
                    "question": str(item.get("question", "")),
                    "answer": item.get("answer"),
                }
                for item in records
            ],
        }
        body = json.dumps(payload, indent=2) + "\\n"
        result = await self.host.upload_file(
            "User_response.json",
            body,
            content_type="application/json",
            display_name="User_response.json",
        )
        if result is None:
            return "error: failed to upload User_response.json"
        self.host.state["responses_confirmed"] = True
        return f"Uploaded User_response.json with {payload['count']} response(s)."
`;

export const PREBUILT_TOOL_CATALOG: readonly PrebuiltToolCatalogItem[] = [
	{
		key: "face_capture",
		label: "Face Capture",
		summary:
			"Opens the face capture overlay via RPC and uploads face evidence.",
		defaultName: "Face Capture",
		defaultDescription:
			"Request a guided face capture from the candidate during the session.",
		defaultScript: FACE_CAPTURE_SCRIPT,
		featureOutput: "face_verification",
	},
	{
		key: "id_capture",
		label: "ID Capture",
		summary:
			"Opens the ID card capture overlay via RPC and runs optional OCR.",
		defaultName: "ID Capture",
		defaultDescription:
			"Request government ID card capture from the candidate during the session.",
		defaultScript: ID_CAPTURE_SCRIPT,
		featureOutput: "id_verification",
	},
	{
		key: "body_capture",
		label: "Body Capture",
		summary:
			"Opens the body capture overlay and sends framing tips while scanning.",
		defaultName: "Body Capture",
		defaultDescription:
			"Request a full-body capture from the candidate during the session.",
		defaultScript: BODY_CAPTURE_SCRIPT,
		featureOutput: "body_verification",
	},
	{
		key: "otp_input",
		label: "OTP Input",
		summary: "Opens a generic OTP entry popover for out-of-band codes.",
		defaultName: "OTP Input",
		defaultDescription:
			"Open an on-screen OTP entry popover after sending a code out-of-band.",
		defaultScript: OTP_INPUT_SCRIPT,
		featureOutput: "otp_input",
	},
	{
		key: "aadhaar_otp_input",
		label: "Aadhaar OTP Input",
		summary: "Opens Aadhaar eKYC OTP verification via Deepvue.",
		defaultName: "Aadhaar OTP Input",
		defaultDescription:
			"Open Aadhaar OKYC OTP input for the candidate with a 12-digit Aadhaar number.",
		defaultScript: AADHAAR_OTP_SCRIPT,
		featureOutput: "otp_input",
	},
	{
		key: "memory_test",
		label: "Memory Test",
		summary:
			"Shows a timed image grid for encoding, then verbal recall later.",
		defaultName: "Memory Test",
		defaultDescription:
			"Start a timed memory-encoding image grid for cognitive assessment.",
		defaultScript: MEMORY_TEST_SCRIPT,
		featureOutput: "memory_test",
	},
	{
		key: "drawing_test",
		label: "Drawing Test",
		summary: "Opens a canvas for clock-drawing cognitive assessment.",
		defaultName: "Drawing Test",
		defaultDescription:
			"Open a clock-drawing canvas for the candidate to complete.",
		defaultScript: DRAWING_TEST_SCRIPT,
		featureOutput: "drawing_test",
	},
	{
		key: "record_response",
		label: "Record Response & Save Response",
		summary:
			"Save Q&A, open confirmation UI (declarations or full answer review), and upload User_response.json.",
		defaultName: "Record Response & Save Response",
		defaultDescription:
			"Save interview answers, open on-screen confirmation for declarations or answer review, and upload User_response.json.",
		defaultScript: RECORD_RESPONSE_SCRIPT,
		featureOutput: "confirmation_input",
	},
] as const;

const CATALOG_BY_KEY = Object.fromEntries(
	PREBUILT_TOOL_CATALOG.map((item) => [item.key, item]),
) as Record<PrebuiltToolKey, PrebuiltToolCatalogItem>;

export function isPrebuiltToolKey(value: unknown): value is PrebuiltToolKey {
	return (
		typeof value === "string" &&
		(PREBUILT_TOOL_KEYS as readonly string[]).includes(value)
	);
}

export function getPrebuiltCatalogItem(
	key: PrebuiltToolKey,
): PrebuiltToolCatalogItem {
	return CATALOG_BY_KEY[key];
}

export function isPrebuiltToolEnabled(
	config: PrebuiltToolsConfig | null | undefined,
	key: PrebuiltToolKey,
): boolean {
	return config?.[key]?.enabled === true;
}

export function normalizePrebuiltTools(raw: unknown): PrebuiltToolsConfig {
	if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
		return {};
	}
	const source = raw as Record<string, unknown>;
	const out: PrebuiltToolsConfig = {};
	for (const key of PREBUILT_TOOL_KEYS) {
		const entry = source[key];
		if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
			continue;
		}
		const record = entry as Record<string, unknown>;
		const normalized: PrebuiltToolEntry = {
			enabled: record.enabled === true,
		};
		if (typeof record.name === "string" && record.name.trim()) {
			normalized.name = record.name.trim();
		}
		if (
			typeof record.description === "string" &&
			record.description.trim()
		) {
			normalized.description = record.description.trim();
		}
		if (typeof record.script === "string" && record.script.trim()) {
			normalized.script = record.script;
		}
		out[key] = normalized;
	}

	// Legacy: User Confirmation merged into Record Response & Save Response.
	const legacyConfirmation = source.user_confirmation;
	if (
		legacyConfirmation &&
		typeof legacyConfirmation === "object" &&
		!Array.isArray(legacyConfirmation) &&
		(legacyConfirmation as Record<string, unknown>).enabled === true
	) {
		const existing = out.record_response;
		out.record_response = existing
			? { ...existing, enabled: true }
			: { enabled: true };
	}

	return out;
}

/**
 * Seed prebuilt_tools from legacy Call Session modality toggles when the agent
 * has modality flags but no prebuilt entries yet.
 */
export function migrateModalitiesToPrebuiltTools(
	prebuilt: PrebuiltToolsConfig,
	sessionModalities: Record<string, unknown> | null | undefined,
): PrebuiltToolsConfig {
	const hasAnyEntry = PREBUILT_TOOL_KEYS.some((key) => prebuilt[key] != null);
	if (hasAnyEntry || !sessionModalities) {
		return prebuilt;
	}

	const proctoring =
		sessionModalities.proctoring &&
		typeof sessionModalities.proctoring === "object" &&
		!Array.isArray(sessionModalities.proctoring)
			? (sessionModalities.proctoring as Record<string, unknown>)
			: {};
	const otp =
		sessionModalities.otp_input &&
		typeof sessionModalities.otp_input === "object"
			? (sessionModalities.otp_input as Record<string, unknown>)
			: {};
	const aadhaar =
		sessionModalities.aadhaar_otp_input &&
		typeof sessionModalities.aadhaar_otp_input === "object"
			? (sessionModalities.aadhaar_otp_input as Record<string, unknown>)
			: {};
	const confirmation =
		sessionModalities.confirmation_input &&
		typeof sessionModalities.confirmation_input === "object"
			? (sessionModalities.confirmation_input as Record<string, unknown>)
			: {};
	const memoryTest =
		sessionModalities.memory_test &&
		typeof sessionModalities.memory_test === "object"
			? (sessionModalities.memory_test as Record<string, unknown>)
			: {};
	const drawingTest =
		sessionModalities.drawing_test &&
		typeof sessionModalities.drawing_test === "object"
			? (sessionModalities.drawing_test as Record<string, unknown>)
			: {};

	const next: PrebuiltToolsConfig = { ...prebuilt };
	const enable = (key: PrebuiltToolKey, on: boolean) => {
		if (on) {
			next[key] = { enabled: true };
		}
	};

	enable("face_capture", proctoring.face_verification === true);
	enable("id_capture", proctoring.id_verification === true);
	enable("body_capture", proctoring.body_verification === true);
	enable("otp_input", otp.enabled === true);
	enable(
		"aadhaar_otp_input",
		aadhaar.enabled === true ||
			// Legacy: Aadhaar shared the OTP modality flag.
			(otp.enabled === true && aadhaar.enabled == null),
	);
	enable("record_response", confirmation.enabled === true);
	enable("memory_test", memoryTest.enabled === true);
	enable("drawing_test", drawingTest.enabled === true);
	return next;
}

/** Apply prebuilt tool enablement onto session_modalities (UI/RPC gates). */
export function syncSessionModalitiesFromPrebuiltTools<
	T extends Record<string, unknown>,
>(sessionModalities: T, prebuilt: PrebuiltToolsConfig): T {
	const proctoringRaw =
		sessionModalities.proctoring &&
		typeof sessionModalities.proctoring === "object" &&
		!Array.isArray(sessionModalities.proctoring)
			? (sessionModalities.proctoring as Record<string, unknown>)
			: {};

	const confirmationEnabled = isPrebuiltToolEnabled(
		prebuilt,
		"record_response",
	);

	return {
		...sessionModalities,
		proctoring: {
			...proctoringRaw,
			face_verification: isPrebuiltToolEnabled(prebuilt, "face_capture"),
			id_verification: isPrebuiltToolEnabled(prebuilt, "id_capture"),
			body_verification: isPrebuiltToolEnabled(prebuilt, "body_capture"),
		},
		otp_input: {
			...(typeof sessionModalities.otp_input === "object" &&
			sessionModalities.otp_input &&
			!Array.isArray(sessionModalities.otp_input)
				? (sessionModalities.otp_input as Record<string, unknown>)
				: {}),
			enabled: isPrebuiltToolEnabled(prebuilt, "otp_input"),
		},
		aadhaar_otp_input: {
			...(typeof sessionModalities.aadhaar_otp_input === "object" &&
			sessionModalities.aadhaar_otp_input &&
			!Array.isArray(sessionModalities.aadhaar_otp_input)
				? (sessionModalities.aadhaar_otp_input as Record<
						string,
						unknown
					>)
				: {}),
			enabled: isPrebuiltToolEnabled(prebuilt, "aadhaar_otp_input"),
		},
		confirmation_input: {
			...(typeof sessionModalities.confirmation_input === "object" &&
			sessionModalities.confirmation_input &&
			!Array.isArray(sessionModalities.confirmation_input)
				? (sessionModalities.confirmation_input as Record<
						string,
						unknown
					>)
				: {}),
			enabled: confirmationEnabled,
		},
		memory_test: {
			...(typeof sessionModalities.memory_test === "object" &&
			sessionModalities.memory_test &&
			!Array.isArray(sessionModalities.memory_test)
				? (sessionModalities.memory_test as Record<string, unknown>)
				: {}),
			enabled: isPrebuiltToolEnabled(prebuilt, "memory_test"),
		},
		drawing_test: {
			...(typeof sessionModalities.drawing_test === "object" &&
			sessionModalities.drawing_test &&
			!Array.isArray(sessionModalities.drawing_test)
				? (sessionModalities.drawing_test as Record<string, unknown>)
				: {}),
			enabled: isPrebuiltToolEnabled(prebuilt, "drawing_test"),
		},
	};
}

export type ResolvedPrebuiltToolDefinition = {
	id: string;
	agent_id: string;
	name: string;
	description: string;
	tool_type: "python";
	config: { script: string; prebuilt_key: PrebuiltToolKey };
	parameters_schema: Record<string, unknown>;
};

/** Materialize enabled prebuilt tools as python tool_definitions for the worker. */
export function resolvePrebuiltToolDefinitions(
	prebuilt: PrebuiltToolsConfig | null | undefined,
	agentId = "",
): ResolvedPrebuiltToolDefinition[] {
	const defs: ResolvedPrebuiltToolDefinition[] = [];
	for (const item of PREBUILT_TOOL_CATALOG) {
		const entry = prebuilt?.[item.key];
		if (!entry?.enabled) {
			continue;
		}
		const name = entry.name?.trim() || item.defaultName;
		const description =
			entry.description?.trim() || item.defaultDescription;
		const script = entry.script?.trim() || item.defaultScript;
		defs.push({
			id: `prebuilt:${item.key}`,
			agent_id: agentId,
			name,
			description,
			tool_type: "python",
			config: { script, prebuilt_key: item.key },
			parameters_schema: {},
		});
	}
	return defs;
}

export function setPrebuiltToolEnabled(
	prebuilt: PrebuiltToolsConfig,
	key: PrebuiltToolKey,
	enabled: boolean,
): PrebuiltToolsConfig {
	const current = prebuilt[key] ?? { enabled: false };
	return {
		...prebuilt,
		[key]: {
			...current,
			enabled,
		},
	};
}

export function setPrebuiltToolOverride(
	prebuilt: PrebuiltToolsConfig,
	key: PrebuiltToolKey,
	override: PrebuiltToolOverride,
): PrebuiltToolsConfig {
	const catalog = getPrebuiltCatalogItem(key);
	const current = prebuilt[key] ?? { enabled: true };
	const next: PrebuiltToolEntry = {
		...current,
		enabled: current.enabled !== false,
	};

	const name = override.name?.trim();
	if (name && name !== catalog.defaultName) {
		next.name = name;
	} else {
		delete next.name;
	}

	const description = override.description?.trim();
	if (description && description !== catalog.defaultDescription) {
		next.description = description;
	} else {
		delete next.description;
	}

	const script = override.script;
	if (
		typeof script === "string" &&
		script.trim() &&
		script.trim() !== catalog.defaultScript.trim()
	) {
		next.script = script;
	} else {
		delete next.script;
	}

	return { ...prebuilt, [key]: next };
}
