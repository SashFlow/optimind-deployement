import {
	cancelSession,
	createPhoneSession,
	createWebSession,
	getSessionMedia,
	getSessionReport,
	getSessionResult,
	getSessionStatus,
} from "./procedures";

export const serviceApiRouter = {
	createWebSession,
	createPhoneSession,
	getSessionStatus,
	cancelSession,
	getSessionResult,
	getSessionMedia,
	getSessionReport,
};
