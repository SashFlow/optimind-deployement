import { config } from "@repo/config";
import { getSessionFileById } from "@repo/database";
import { getObject } from "@repo/storage";
import { NextResponse } from "next/server";
import {
	canAccessOrganization,
	getDashboardUser,
	storageObjectResponse,
} from "@/lib/dashboard-media";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
	req: Request,
	{ params }: { params: Promise<{ id: string }> },
) {
	const user = await getDashboardUser(req);
	if (!user?.id) {
		return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
	}

	const { id } = await params;
	if (!id) {
		return NextResponse.json({ error: "Not found" }, { status: 404 });
	}

	const file = await getSessionFileById(id);
	if (!file) {
		return NextResponse.json({ error: "Not found" }, { status: 404 });
	}

	if (!(await canAccessOrganization(user.id, file.organizationId))) {
		return NextResponse.json({ error: "Forbidden" }, { status: 403 });
	}

	try {
		const object = await getObject(file.url, {
			bucket: config.storage.bucketNames.endUserFiles,
			range: req.headers.get("range"),
		});
		return storageObjectResponse(object, {
			contentType: file.type || object.contentType,
			filename: file.name,
		});
	} catch {
		return NextResponse.json({ error: "Not found" }, { status: 404 });
	}
}
