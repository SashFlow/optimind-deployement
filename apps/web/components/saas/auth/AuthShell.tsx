"use client";

import type { PropsWithChildren } from "react";
import { useEffect } from "react";
import { preloadRecaptcha, setRecaptchaSiteKeyOverride } from "@/lib/recaptcha";
import { AuthPreviewPanel } from "./AuthPreviewPanel";

export function AuthShell({
	children,
	recaptchaSiteKey,
}: PropsWithChildren<{
	/** Server-read site key so captcha works when NEXT_PUBLIC_* is runtime-only. */
	recaptchaSiteKey?: string | null;
}>) {
	// Sync during render so disclosure / submit see the key before effects run.
	setRecaptchaSiteKeyOverride(recaptchaSiteKey);

	useEffect(() => {
		setRecaptchaSiteKeyOverride(recaptchaSiteKey);
		preloadRecaptcha();
	}, [recaptchaSiteKey]);

	return (
		<div className="flex h-svh w-full overflow-hidden bg-white">
			<main className="flex h-full w-full flex-col justify-center overflow-y-auto px-8 py-10 sm:px-12 md:w-[45%] lg:px-16">
				{children}
			</main>
			<div className="relative hidden h-full w-[55%] md:block">
				<AuthPreviewPanel />
			</div>
		</div>
	);
}
