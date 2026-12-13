import { NextResponse } from "next/server";
import {
	requestOrigin,
	sessionTokenFromRequest,
	verifyOptiModelSession,
} from "@/lib/optimodel/asset-session";
import { assetExists, readClearAsset } from "@/lib/optimodel/asset-store";
import {
	packAvatarAsset,
	relativizeRemotes,
} from "@/lib/optimodel/avatar-asset";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type IndexJson = {
	avatars: Array<{ id: string; dir: string; name?: string }>;
};

async function loadIndex(): Promise<IndexJson> {
	const raw = await readClearAsset("index.json");
	return JSON.parse(raw.toString("utf8")) as IndexJson;
}

export async function GET(
	req: Request,
	ctx: { params: Promise<{ id: string }> },
) {
	const origin = requestOrigin(req);
	if (
		!origin ||
		!verifyOptiModelSession(sessionTokenFromRequest(req), origin)
	) {
		return NextResponse.json(
			{ errors: [{ title: "unauthorized", detail: "invalid session" }] },
			{ status: 401, headers: { "Cache-Control": "no-store" } },
		);
	}

	const { id: rawId } = await ctx.params;
	const characterId = decodeURIComponent(rawId);

	try {
		const index = await loadIndex();
		const byId = index.avatars.find((a) => a.id === characterId);
		const byName = index.avatars.find((a) => a.name === characterId);
		const entry = byId ?? byName;
		if (!entry) {
			return NextResponse.json(
				{
					errors: [
						{
							title: "avatar not found",
							detail: `No local OptiModel cache for ${characterId}`,
						},
					],
				},
				{ status: 404 },
			);
		}

		const info = JSON.parse(
			(await readClearAsset(`${entry.dir}/model_info.json`)).toString(
				"utf8",
			),
		) as { version?: string; camera?: Record<string, unknown> };
		const compressedGs = (await assetExists(
			`${entry.dir}/point_cloud_low.csplat.gz`,
		))
			? "point_cloud_low.csplat.gz"
			: (await assetExists(`${entry.dir}/point_cloud_low.ply.gz`))
				? "point_cloud_low.ply.gz"
				: null;
		const payload = relativizeRemotes(
			packAvatarAsset({
				dir: entry.dir,
				version: info.version,
				camera: info.camera ?? null,
				compressedGs,
				hasMono: await assetExists(`${entry.dir}/mono.pb`),
			}),
		);

		return NextResponse.json(payload, {
			headers: { "Cache-Control": "no-store" },
		});
	} catch (err) {
		const message = err instanceof Error ? err.message : String(err);
		return NextResponse.json(
			{
				errors: [{ title: "avatar load failed", detail: message }],
			},
			{ status: 500 },
		);
	}
}
