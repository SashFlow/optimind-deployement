import { getAgentSessionById } from "@repo/database";
import { logger } from "@repo/logs";
import { getReportPdf, REPORT_PDF_NAME } from "@repo/post-processing/report";
import { NextResponse } from "next/server";
import { canAccessOrganization, getDashboardUser } from "@/lib/dashboard-media";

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
	const session = id ? await getAgentSessionById(id) : null;
	if (!session) {
		return NextResponse.json({ error: "Not found" }, { status: 404 });
	}

	if (!(await canAccessOrganization(user.id, session.organizationId))) {
		return NextResponse.json({ error: "Forbidden" }, { status: 403 });
	}

	try {
		const pdf = await getReportPdf(session.id);
		if (!pdf) {
			return NextResponse.json({ error: "Not found" }, { status: 404 });
		}
		return new Response(new Uint8Array(pdf), {
			headers: {
				"Content-Type": "application/pdf",
				"Content-Disposition": `attachment; filename="${REPORT_PDF_NAME}"`,
				"Content-Length": String(pdf.byteLength),
				"Cache-Control": "private, no-store",
				"X-Content-Type-Options": "nosniff",
			},
		});
	} catch (error) {
		logger.error("Failed to build report PDF", {
			sessionId: session.id,
			error,
		});
		return NextResponse.json(
			{ error: "Could not build the report" },
			{ status: 500 },
		);
	}
}
