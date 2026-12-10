"use client";

import { useRoomContext } from "@livekit/components-react";
import { ParticipantKind, type Room } from "livekit-client";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
	DEFAULT_MEMORY_DURATION_SECONDS,
	DEFAULT_MEMORY_TEST_TITLE,
	type MemoryStimulusImage,
	resolveMemoryStimulusImages,
} from "@/lib/cognition/memory-catalog";
import {
	type MemoryTestStimulusPayload,
	uploadMemoryTestStimulus,
} from "@/lib/cognition/upload-memory-test";
import { useDeferUntilAgentTurnEnd } from "@/hooks/useDeferUntilAgentTurnEnd";

/** RPC the agent can call on the candidate to open the memory encoding UI. */
export const START_MEMORY_TEST_RPC = "start_memory_test";

export interface MemoryTestOptions {
	title: string;
	durationSeconds: number;
	images: MemoryStimulusImage[];
}

interface AgentContext {
	state: string;
	action: "say" | "generate_reply" | "silent";
	type: "memory_test_encoded";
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

function parseStartPayload(payload: string): MemoryTestOptions {
	let parsed: {
		title?: unknown;
		durationSeconds?: unknown;
		duration_seconds?: unknown;
		imageIds?: unknown;
		image_ids?: unknown;
		images?: unknown;
	} = {};

	if (payload) {
		try {
			parsed = JSON.parse(payload) as typeof parsed;
		} catch {
			parsed = {};
		}
	}

	const title =
		typeof parsed.title === "string" && parsed.title.trim()
			? parsed.title.trim()
			: DEFAULT_MEMORY_TEST_TITLE;

	const rawDuration =
		typeof parsed.durationSeconds === "number"
			? parsed.durationSeconds
			: typeof parsed.duration_seconds === "number"
				? parsed.duration_seconds
				: DEFAULT_MEMORY_DURATION_SECONDS;
	const durationSeconds = Math.min(
		120,
		Math.max(5, Math.round(rawDuration) || DEFAULT_MEMORY_DURATION_SECONDS),
	);

	const imageIds = Array.isArray(parsed.imageIds)
		? (parsed.imageIds as unknown[]).filter(
				(id): id is string => typeof id === "string",
			)
		: Array.isArray(parsed.image_ids)
			? (parsed.image_ids as unknown[]).filter(
					(id): id is string => typeof id === "string",
				)
			: undefined;

	const imagesRaw = Array.isArray(parsed.images)
		? (parsed.images as Array<{
				id?: string;
				label?: string;
				url?: string;
			}>)
		: undefined;

	return {
		title,
		durationSeconds,
		images: resolveMemoryStimulusImages({
			imageIds,
			images: imagesRaw,
		}),
	};
}

interface UseMemoryTestOptions {
	enabled?: boolean;
	sessionId?: string | null;
	participantToken?: string | null;
}

export function useMemoryTest({
	enabled = false,
	sessionId = null,
	participantToken = null,
}: UseMemoryTestOptions = {}) {
	const room = useRoomContext();
	const runAfterAgentTurnEnd = useDeferUntilAgentTurnEnd();
	const [open, setOpen] = useState(false);
	const [options, setOptions] = useState<MemoryTestOptions>(() =>
		parseStartPayload(""),
	);
	const [secondsLeft, setSecondsLeft] = useState(
		DEFAULT_MEMORY_DURATION_SECONDS,
	);
	const [submitting, setSubmitting] = useState(false);
	const submitInFlightRef = useRef(false);
	const contextSentRef = useRef(false);
	const shownAtRef = useRef<number>(0);
	const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

	const clearTimer = useCallback(() => {
		if (timerRef.current) {
			clearInterval(timerRef.current);
			timerRef.current = null;
		}
	}, []);

	const dismiss = useCallback(() => {
		clearTimer();
		submitInFlightRef.current = false;
		setOpen(false);
		setSubmitting(false);
	}, [clearTimer]);

	const complete = useCallback(async () => {
		if (submitInFlightRef.current || contextSentRef.current) {
			return;
		}
		submitInFlightRef.current = true;
		contextSentRef.current = true;
		clearTimer();
		setSubmitting(true);

		const completedAt = Date.now();
		const stimulus: MemoryTestStimulusPayload = {
			title: options.title,
			durationSeconds: options.durationSeconds,
			shownAt: shownAtRef.current || completedAt,
			completedAt,
			images: options.images,
		};

		try {
			if (sessionId && participantToken) {
				await uploadMemoryTestStimulus({
					sessionId,
					participantToken,
					stimulus,
				});
			}

			await sendContext(room, {
				state: `The candidate finished the memory encoding step and viewed ${options.images.length} images (${options.images.map((image) => image.label).join(", ")}). Later, ask them to recall as many as they can.`,
				action: "generate_reply",
				type: "memory_test_encoded",
				details: stimulus,
			});
			toast.success("Memory images reviewed");
			dismiss();
		} catch (error) {
			console.error("Memory test completion failed", error);
			contextSentRef.current = false;
			const detail =
				error instanceof Error && error.message.trim()
					? error.message.trim()
					: "Please try again.";
			toast.error(`Could not finish memory test: ${detail}`);
			submitInFlightRef.current = false;
			setSubmitting(false);
		}
	}, [
		clearTimer,
		dismiss,
		options.durationSeconds,
		options.images,
		options.title,
		participantToken,
		room,
		sessionId,
	]);

	const openMemoryTest = useCallback(
		(next: MemoryTestOptions) => {
			if (submitInFlightRef.current) {
				return;
			}
			clearTimer();
			submitInFlightRef.current = false;
			contextSentRef.current = false;
			shownAtRef.current = Date.now();
			setOptions(next);
			setSecondsLeft(next.durationSeconds);
			setSubmitting(false);
			setOpen(true);
		},
		[clearTimer],
	);

	const completeRef = useRef(complete);
	completeRef.current = complete;

	useEffect(() => {
		if (!open || submitting) {
			return;
		}

		clearTimer();
		timerRef.current = setInterval(() => {
			setSecondsLeft((prev) => {
				if (prev <= 1) {
					clearTimer();
					void completeRef.current();
					return 0;
				}
				return prev - 1;
			});
		}, 1000);

		return clearTimer;
	}, [clearTimer, open, submitting]);

	useEffect(() => {
		if (!enabled) {
			return;
		}

		try {
			room.registerRpcMethod(START_MEMORY_TEST_RPC, async (data) => {
				const next = parseStartPayload(data.payload);
				runAfterAgentTurnEnd(() => openMemoryTest(next));
				return JSON.stringify({ started: true });
			});
		} catch (error) {
			console.warn(
				`${START_MEMORY_TEST_RPC} RPC already registered`,
				error,
			);
			return;
		}
		return () => room.unregisterRpcMethod(START_MEMORY_TEST_RPC);
	}, [enabled, openMemoryTest, room, runAfterAgentTurnEnd]);

	return {
		open,
		options,
		secondsLeft,
		submitting,
		dismiss,
		complete,
		/** Local / playground helper without LiveKit RPC. */
		openMemoryTest,
	};
}

export type MemoryTestState = ReturnType<typeof useMemoryTest>;
