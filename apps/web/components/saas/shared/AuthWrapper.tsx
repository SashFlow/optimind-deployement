import { AuthShell } from "@saas/auth/AuthShell";
import type { PropsWithChildren } from "react";

/** @deprecated Use AuthShell — kept as alias for onboarding / invitation routes */
export function AuthWrapper({
	children,
}: PropsWithChildren<{ contentClass?: string }>) {
	const recaptchaSiteKey =
		process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim() || null;

	return (
		<AuthShell recaptchaSiteKey={recaptchaSiteKey}>{children}</AuthShell>
	);
}
