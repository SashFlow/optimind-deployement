"use client";

import { useRoomContext } from "@livekit/components-react";
import { ParticipantKind, type Room } from "livekit-client";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { uploadDrawingTestImage } from "@/lib/cognition/upload-drawing-test";
import { useDeferUntilAgentTurnEnd } from "@/hooks/useDeferUntilAgentTurnEnd";

/** RPC the agent can call on the candidate to open the clock drawing UI. */
export const START_DRAWING_TEST_RPC = "start_drawing_test";

export const DEFAULT_DRAWING_PROMPT =
	"Draw a wall clock showing 11:10";

export interface DrawingTestOptions {
	prompt: string;
}

interface AgentContext {
	state: string;
	action: "say" | "generate_reply" | "silent";
	type: "drawing_test_completed";
	details?: Record<string, unknown>;
}

async function sendContext(room: Room, context: AgentContext) {
	const agent = Array.from(room.remoteParticipants.values()).find(
		(p) => p.kind === ParticipantKind.AGENT,
	);
	if (!agent) {
		throw new Error("Agent is not connected");
	}

	try {
		await room.localParticipant.performRpc({
			destinationIdentity: agent.identity,
			method: "add_context",
			payload: JSON.stringify(context),
		});
	} catch (error) {
		console.error("add_context RPC failed", error);
		throw error;
	}
}

function parseStartPayload(payload: string): DrawingTestOptions {
	if (!payload) {
		return { prompt: DEFAULT_DRAWING_PROMPT };
	}
	try {
		const parsed = JSON.parse(payload) as { prompt?: unknown };
		const prompt =
			typeof parsed.prompt === "string" && parsed.prompt.trim()
				? parsed.prompt.trim()
				: DEFAULT_DRAWING_PROMPT;
		return { prompt };
	} catch {
		return { prompt: DEFAULT_DRAWING_PROMPT };
	}
}

interface UseDrawingTestOptions {
	enabled?: boolean;
	sessionId?: string | null;
	participantToken?: string | null;
}

export function useDrawingTest({
	enabled = false,
	sessionId = null,
	participantToken = null,
}: UseDrawingTestOptions = {}) {
	const room = useRoomContext();
	const runAfterAgentTurnEnd = useDeferUntilAgentTurnEnd();
	const [open, setOpen] = useState(false);
	const [options, setOptions] = useState<DrawingTestOptions>({
		prompt: DEFAULT_DRAWING_PROMPT,
	});
	const [submitting, setSubmitting] = useState(false);
	const [clearToken, setClearToken] = useState(0);
	const submitInFlightRef = useRef(false);
	const contextSentRef = useRef(false);

	const dismiss = useCallback(() => {
		submitInFlightRef.current = false;
		setOpen(false);
		setSubmitting(false);
	}, []);

	const openDrawingTest = useCallback((next: DrawingTestOptions) => {
		if (submitInFlightRef.current) {
			return;
		}
		submitInFlightRef.current = false;
		contextSentRef.current = false;
		setOptions(next);
		setClearToken((value) => value + 1);
		setSubmitting(false);
		setOpen(true);
	}, []);

	const clearCanvas = useCallback(() => {
		setClearToken((value) => value + 1);
	}, []);

	const submit = useCallback(
		async (png: Blob) => {
			if (submitInFlightRef.current || contextSentRef.current) {
				return;
			}
			if (!png || png.size === 0) {
				toast.error("Please draw something before submitting.");
				return;
			}

			submitInFlightRef.current = true;
			contextSentRef.current = true;
			setSubmitting(true);

			try {
				if (sessionId && participantToken) {
					await uploadDrawingTestImage({
						sessionId,
						participantToken,
						png,
						prompt: options.prompt,
					});
				}

				await sendContext(room, {
					state: `The candidate submitted a clock drawing for: "${options.prompt}". Continue with the next step.`,
					action: "generate_reply",
					type: "drawing_test_completed",
					details: {
						prompt: options.prompt,
						completedAt: Date.now(),
						fileName: "clock-drawing.png",
					},
				});
				toast.success("Drawing submitted");
				dismiss();
			} catch (error) {
				console.error("Drawing test submit failed", error);
				contextSentRef.current = false;
				const detail =
					error instanceof Error && error.message.trim()
						? error.message.trim()
						: "Please try again.";
				toast.error(`Could not submit drawing: ${detail}`);
				submitInFlightRef.current = false;
				setSubmitting(false);
			}
		},
		[dismiss, options.prompt, participantToken, room, sessionId],
	);

	useEffect(() => {
		if (!enabled) {
			return;
		}

		try {
			room.registerRpcMethod(START_DRAWING_TEST_RPC, async (data) => {
				const next = parseStartPayload(data.payload);
				runAfterAgentTurnEnd(() => openDrawingTest(next));
				return JSON.stringify({ started: true });
			});
		} catch (error) {
			console.warn(
				`${START_DRAWING_TEST_RPC} RPC already registered`,
				error,
			);
			return;
		}
		return () => room.unregisterRpcMethod(START_DRAWING_TEST_RPC);
	}, [enabled, openDrawingTest, room, runAfterAgentTurnEnd]);

	return {
		open,
		options,
		submitting,
		clearToken,
		dismiss,
		clearCanvas,
		submit,
		openDrawingTest,
	};
}

export type DrawingTestState = ReturnType<typeof useDrawingTest>;
