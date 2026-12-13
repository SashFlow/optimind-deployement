import {
	dispatchPhoneSession,
	ServiceSessionError,
} from "@repo/api/modules/sessions/lib/service-session";
import type { PhoneDialJobData } from "@repo/jobs";
import { logger } from "@repo/logs";

export async function handlePhoneDial(data: PhoneDialJobData): Promise<void> {
	logger.info("Starting phone dial job", {
		sessionId: data.sessionId,
		organizationId: data.organizationId,
	});

	try {
		await dispatchPhoneSession(data.sessionId);
		logger.info("Phone dial dispatched", {
			sessionId: data.sessionId,
		});
	} catch (error) {
		if (error instanceof ServiceSessionError && error.code === "CONFLICT") {
			// Org at concurrency limit — BullMQ fixed backoff will retry.
			logger.info("Phone concurrency full; will retry", {
				sessionId: data.sessionId,
			});
			throw error;
		}
		if (
			error instanceof ServiceSessionError &&
			(error.code === "NOT_FOUND" || error.code === "BAD_REQUEST")
		) {
			logger.warn("Phone dial skipped", {
				sessionId: data.sessionId,
				code: error.code,
				message: error.message,
			});
			return;
		}
		throw error;
	}
}
