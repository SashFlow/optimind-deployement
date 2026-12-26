import {
	inferEgressContentType,
	resolveEgressPlayableUrl,
} from "@repo/api/modules/sessions/lib/egress-media-url";
import { getEgressJobById } from "@repo/database";
import { NextResponse } from "next/server";
import {
	canAccessOrganization,
	copyUpstreamMediaHeaders,
	getDashboardUser,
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

	const job = await getEgressJobById(id);
	if (!job) {
		return NextResponse.json({ error: "Not found" }, { status: 404 });
	}

	if (!(await canAccessOrganization(user.id, job.organizationId))) {
		return NextResponse.json({ error: "Forbidden" }, { status: 403 });
	}

	const playableUrl = await resolveEgressPlayableUrl(job);
	if (!playableUrl) {
		return NextResponse.json({ error: "Not found" }, { status: 404 });
	}

	const range = req.headers.get("range");
	const upstream = await fetch(playableUrl, {
		headers: range ? { Range: range } : undefined,
	});
	if (!upstream.ok && upstream.status !== 206) {
		return NextResponse.json({ error: "Not found" }, { status: 404 });
	}

	return new NextResponse(upstream.body, {
		status: upstream.status,
		headers: copyUpstreamMediaHeaders(upstream, {
			contentType: inferEgressContentType(job),
		}),
	});
}
