import { AuthShell } from "@saas/auth/AuthShell";
import { Document } from "@shared/components/Document";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import type { PropsWithChildren } from "react";
import { SessionProvider } from "@/context/SessionProvider";

export default async function AuthLayout({ children }: PropsWithChildren) {
	const locale = await getLocale();
	const messages = await getMessages();
	// Read on the server at request time — NEXT_PUBLIC_* is often only set in
	// the running container, not during `next build`, so the client bundle
	// alone cannot see this key.
	const recaptchaSiteKey =
		process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim() || null;

	return (
		<Document locale={locale}>
			<NextIntlClientProvider messages={messages}>
				<SessionProvider>
					<AuthShell recaptchaSiteKey={recaptchaSiteKey}>
						{children}
					</AuthShell>
				</SessionProvider>
			</NextIntlClientProvider>
		</Document>
	);
}
