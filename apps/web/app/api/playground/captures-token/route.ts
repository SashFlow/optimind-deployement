import { auth } from "@repo/auth";
import {
	createParticipantToken,
	createRoom,
	getLiveKitConfig,
} from "@repo/livekit";
import { NextResponse } from "next/server";

export const revalidate = 0;

/**
 * Authenticated LiveKit token for the agent capture playground.
 * Creates a room with no agent dispatch so ID / face / body capture can be
 * exercised without starting a session.
 */
export async function POST(request: Request) {
	const session = await auth.api
		.getSession({ headers: request.headers })
		.catch(() => null);
	if (!session?.user) {
		return new NextResponse("Unauthorized", { status: 401 });
	}

	try {
		const cfg = getLiveKitConfig();
		const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
		const roomName = `AGENT_PLAYGROUND_${timestamp}_${Math.floor(Math.random() * 10_000)}`;
		const identity = `playground_${session.user.id.slice(0, 8)}_${Math.floor(Math.random() * 10_000)}`;

		await createRoom({
			name: roomName,
			metadata: JSON.stringify({
				source: "agent-playground",
				userId: session.user.id,
			}),
			emptyTimeout: 60 * 15,
			maxParticipants: 2,
		});

		const participantToken = await createParticipantToken({
			identity,
			name: session.user.name || "playground",
			roomName,
			ttl: "1h",
		});

		return NextResponse.json(
			{
				serverUrl: cfg.url,
				roomName,
				participantToken,
			},
			{ headers: { "Cache-Control": "no-store" } },
		);
	} catch (error) {
		console.error("playground captures token failed", error);
		return new NextResponse(
			error instanceof Error ? error.message : "Failed to create token",
			{ status: 500 },
		);
	}
}
