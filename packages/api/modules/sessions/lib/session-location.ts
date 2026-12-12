/** Browser geolocation captured once in the prejoin lobby. */
export type SessionLocation = {
	latitude: number;
	longitude: number;
	accuracy: number | null;
	capturedAt: string;
};

/**
 * Read a validated lobby location from contact metadata for persistence on
 * AgentSession.metadata.location (post-processing `{{location}}`).
 */
export function readSessionLocationFromContactMetadata(
	contactMetadata: Record<string, unknown> | null | undefined,
): SessionLocation | null {
	const raw = contactMetadata?.location;
	if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
		return null;
	}
	const record = raw as Record<string, unknown>;
	if (
		typeof record.latitude !== "number" ||
		!Number.isFinite(record.latitude) ||
		typeof record.longitude !== "number" ||
		!Number.isFinite(record.longitude)
	) {
		return null;
	}
	return {
		latitude: record.latitude,
		longitude: record.longitude,
		accuracy:
			typeof record.accuracy === "number" &&
			Number.isFinite(record.accuracy)
				? record.accuracy
				: null,
		capturedAt:
			typeof record.capturedAt === "string" && record.capturedAt.trim()
				? record.capturedAt
				: new Date().toISOString(),
	};
}

/** Merge location into session metadata when present. */
export function withSessionLocationMetadata(
	metadata: Record<string, unknown>,
	contactMetadata: Record<string, unknown> | null | undefined,
): Record<string, unknown> {
	const location = readSessionLocationFromContactMetadata(contactMetadata);
	if (!location) {
		return metadata;
	}
	return { ...metadata, location };
}
