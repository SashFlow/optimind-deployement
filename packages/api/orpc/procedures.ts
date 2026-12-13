import { ORPCError, os } from "@orpc/server";
import { auth } from "@repo/auth";
import {
	findAgentApiKeyBySecret,
	touchAgentApiKeyLastUsed,
} from "@repo/database";

export const publicProcedure = os.$context<{
	headers: Headers;
}>();

export const protectedProcedure = publicProcedure.use(
	async ({ context, next }) => {
		const session = await auth.api.getSession({
			headers: context.headers,
		});

		if (!session) {
			throw new ORPCError("UNAUTHORIZED");
		}

		return await next({
			context: {
				session: session.session,
				user: session.user,
			},
		});
	},
);

export const adminProcedure = protectedProcedure.use(
	async ({ context, next }) => {
		if (context.user.role !== "admin") {
			throw new ORPCError("FORBIDDEN");
		}

		return await next();
	},
);

function readBearerToken(headers: Headers): string | null {
	const authorization = headers.get("authorization");
	if (!authorization) {
		return null;
	}
	const match = /^Bearer\s+(.+)$/i.exec(authorization.trim());
	return match?.[1]?.trim() || null;
}

/** Backend Service API auth via `Authorization: Bearer opt_...`. */
export const apiKeyProcedure = publicProcedure.use(
	async ({ context, next }) => {
		const secret = readBearerToken(context.headers);
		if (!secret) {
			throw new ORPCError("UNAUTHORIZED", {
				message: "Missing Authorization Bearer token",
			});
		}

		const apiKey = await findAgentApiKeyBySecret(secret);
		if (!apiKey) {
			throw new ORPCError("UNAUTHORIZED", {
				message: "Invalid API key",
			});
		}

		void touchAgentApiKeyLastUsed(apiKey.id).catch(() => undefined);

		return await next({
			context: {
				apiKey: {
					id: apiKey.id,
					organizationId: apiKey.organizationId,
					agentId: apiKey.agentId,
					name: apiKey.name,
					prefix: apiKey.prefix,
				},
				organizationId: apiKey.organizationId,
				agentId: apiKey.agentId,
			},
		});
	},
);
