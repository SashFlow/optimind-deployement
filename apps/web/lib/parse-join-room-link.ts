export function parseJoinRoomLink(joinLink: string): {
	sessionId: string;
	participantToken: string;
	serverUrl: string;
} {
	const url = new URL(joinLink);
	const segments = url.pathname.split("/").filter(Boolean);
	const sessionId = segments[segments.length - 1] ?? "";
	const participantToken = url.searchParams.get("t")?.trim() ?? "";
	const serverUrl = url.searchParams.get("u")?.trim() ?? "";
	if (!sessionId || !participantToken || !serverUrl) {
		throw new Error("Invalid join room link");
	}
	return { sessionId, participantToken, serverUrl };
}
