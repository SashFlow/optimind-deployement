import { orpcClient } from "@shared/lib/orpc-client";
import { blobToBase64 } from "@/lib/cognition/blob-to-base64";

/** Upload the clock drawing PNG as a SessionFile for post-processing. */
export async function uploadDrawingTestImage(args: {
	sessionId: string;
	participantToken: string;
	png: Blob;
	prompt: string;
}) {
	const contentBase64 = await blobToBase64(args.png);

	const uploaded = await orpcClient.sessions.uploadParticipantFile({
		id: args.sessionId,
		contentBase64,
		contentType: args.png.type || "image/png",
		name: "clock-drawing.png",
		participantToken: args.participantToken,
	});
	return { file: uploaded.file, prompt: args.prompt };
}
