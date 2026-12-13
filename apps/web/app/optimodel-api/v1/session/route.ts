import { NextResponse } from "next/server";
import {
	mintOptiModelSession,
	requestOrigin,
} from "@/lib/optimodel/asset-session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
	const origin = requestOrigin(req);
	if (!origin) {
		return NextResponse.json(
			{ error: "origin mismatch" },
			{ status: 403, headers: { "Cache-Control": "no-store" } },
		);
	}
	const session = mintOptiModelSession(origin);
	return NextResponse.json(session, {
		headers: { "Cache-Control": "no-store" },
	});
}
