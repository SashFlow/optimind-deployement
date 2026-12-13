import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { SESSION_TTL_SEC } from "./asset-protect";
import { getOptiModelAssetSecret, getOptiModelDek } from "./asset-secret";

export type OptiModelSessionPayload = {
	exp: number;
	o: string;
};

export function mintOptiModelSession(origin: string): {
	token: string;
	exp: number;
	origin: string;
	dek: string;
} {
	const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SEC;
	const payload: OptiModelSessionPayload = { exp, o: origin };
	const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
	const sig = signBody(body);
	return {
		token: `v1.${body}.${sig}`,
		exp,
		origin,
		dek: getOptiModelDek().toString("base64"),
	};
}

export function verifyOptiModelSession(
	token: string | null | undefined,
	origin: string,
): OptiModelSessionPayload | null {
	if (!token) {
		return null;
	}
	const parts = token.split(".");
	if (parts.length !== 3 || parts[0] !== "v1") {
		return null;
	}
	const [, body, sig] = parts;
	if (!body || !sig) {
		return null;
	}
	const expected = signBody(body);
	const a = Buffer.from(sig);
	const b = Buffer.from(expected);
	if (a.length !== b.length || !timingSafeEqual(a, b)) {
		return null;
	}

	let payload: OptiModelSessionPayload;
	try {
		payload = JSON.parse(
			Buffer.from(body, "base64url").toString("utf8"),
		) as OptiModelSessionPayload;
	} catch {
		return null;
	}
	if (
		typeof payload.exp !== "number" ||
		typeof payload.o !== "string" ||
		payload.o !== origin ||
		payload.exp * 1000 < Date.now()
	) {
		return null;
	}
	return payload;
}

export function sessionTokenFromRequest(req: Request): string | null {
	const header = req.headers.get("authorization");
	if (header?.toLowerCase().startsWith("bearer ")) {
		return header.slice(7).trim();
	}
	return null;
}

/**
 * Bind the session to this page origin so a copied token is useless elsewhere.
 */
export function requestOrigin(req: Request): string | null {
	const url = new URL(req.url);
	const expected = url.origin;
	const originHeader = req.headers.get("origin");
	if (originHeader) {
		try {
			if (new URL(originHeader).origin !== expected) {
				return null;
			}
			return expected;
		} catch {
			return null;
		}
	}
	const referer = req.headers.get("referer");
	if (referer) {
		try {
			if (new URL(referer).origin !== expected) {
				return null;
			}
			return expected;
		} catch {
			return null;
		}
	}
	const site = req.headers.get("sec-fetch-site");
	if (site === "same-origin" || site === "none") {
		return expected;
	}
	return null;
}

function signBody(body: string): string {
	return createHmac("sha256", getOptiModelAssetSecret())
		.update(`v1\n${body}`)
		.digest("base64url");
}
