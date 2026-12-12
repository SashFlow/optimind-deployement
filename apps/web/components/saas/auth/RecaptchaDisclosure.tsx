"use client";

import { cn } from "@repo/ui/utils";
import { useTranslations } from "next-intl";
import { getRecaptchaSiteKey } from "@/lib/recaptcha";

/**
 * Google requires a visible disclosure when using reCAPTCHA v3
 * (especially if the floating badge is hidden).
 */
export function RecaptchaDisclosure({ className }: { className?: string }) {
	const t = useTranslations();
	const siteKey = getRecaptchaSiteKey();

	if (!siteKey) {
		return null;
	}

	return (
		<p
			className={cn(
				"text-[11px] leading-relaxed text-muted-foreground",
				className,
			)}
		>
			{t.rich("auth.recaptcha.disclosure", {
				privacy: (chunks) => (
					<a
						href="https://policies.google.com/privacy"
						target="_blank"
						rel="noopener noreferrer"
						className="underline underline-offset-2 hover:text-foreground"
					>
						{chunks}
					</a>
				),
				terms: (chunks) => (
					<a
						href="https://policies.google.com/terms"
						target="_blank"
						rel="noopener noreferrer"
						className="underline underline-offset-2 hover:text-foreground"
					>
						{chunks}
					</a>
				),
			})}
		</p>
	);
}
