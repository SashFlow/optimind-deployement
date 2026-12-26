import {
	cancelSession,
	createPhoneSession,
	createWebSession,
	getSessionMedia,
	getSessionReport,
	getSessionReportPdf,
	getSessionResult,
	getSessionStatus,
	listReports,
} from "./procedures";

export const serviceApiRouter = {
	createWebSession,
	createPhoneSession,
	getSessionStatus,
	cancelSession,
	getSessionResult,
	getSessionMedia,
	getSessionReport,
	getSessionReportPdf,
	listReports,
};
