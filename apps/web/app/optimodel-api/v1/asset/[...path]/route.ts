import { NextResponse } from "next/server";
import {
	requestOrigin,
	sessionTokenFromRequest,
	verifyOptiModelSession,
} from "@/lib/optimodel/asset-session";
import { readServedAsset } from "@/lib/optimodel/asset-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET(
	req: Request,
	ctx: { params: Promise<{ path: string[] }> },
) {
	const origin = requestOrigin(req);
	if (!origin) {
		return NextResponse.json(
			{ error: "origin mismatch" },
			{ status: 403, headers: noStore() },
		);
	}
	if (!verifyOptiModelSession(sessionTokenFromRequest(req), origin)) {
		return NextResponse.json(
			{ error: "invalid session" },
			{ status: 401, headers: noStore() },
		);
	}

	const { path: segments } = await ctx.params;
	const relPath = (segments ?? []).join("/");
	try {
		const asset = await readServedAsset(relPath);
		return new NextResponse(new Uint8Array(asset.bytes), {
			status: 200,
			headers: {
				"Cache-Control": "no-store",
				"Content-Type": asset.contentType,
				"X-OptiModel-Encrypted": asset.encrypted ? "1" : "0",
			},
		});
	} catch {
		return NextResponse.json(
			{ error: "asset not found" },
			{ status: 404, headers: noStore() },
		);
	}
}

function noStore(): HeadersInit {
	return { "Cache-Control": "no-store" };
}
