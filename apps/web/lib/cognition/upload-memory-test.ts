import { orpcClient } from "@shared/lib/orpc-client";
import { blobToBase64 } from "@/lib/cognition/blob-to-base64";
import type { MemoryStimulusImage } from "@/lib/cognition/memory-catalog";

export type MemoryTestStimulusPayload = {
	title: string;
	durationSeconds: number;
	shownAt: number;
	completedAt: number;
	images: MemoryStimulusImage[];
};

/** Upload the encoding stimulus as a SessionFile for post-processing. */
export async function uploadMemoryTestStimulus(args: {
	sessionId: string;
	participantToken: string;
	stimulus: MemoryTestStimulusPayload;
}) {
	const blob = new Blob([JSON.stringify(args.stimulus, null, 2)], {
		type: "application/json",
	});
	const contentBase64 = await blobToBase64(blob);

	const uploaded = await orpcClient.sessions.uploadParticipantFile({
		id: args.sessionId,
		contentBase64,
		contentType: "application/json",
		name: "memory-test.json",
		participantToken: args.participantToken,
	});
	return { file: uploaded.file };
}
