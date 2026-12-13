import { nunito } from "@app/fonts";
import { cn } from "@repo/ui/utils";
import { ClientProviders } from "@shared/components/ClientProviders";
import { ConsentProvider } from "@shared/components/ConsentProvider";
import { cookies } from "next/headers";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import type { PropsWithChildren } from "react";

export async function Document({
	children,
	locale,
	fillParent = false,
}: PropsWithChildren<{ locale: string; fillParent?: boolean }>) {
	const cookieStore = await cookies();
	const consentCookie = cookieStore.get("consent");

	return (
		<html
			lang={locale}
			suppressHydrationWarning
			className={cn(nunito.variable, fillParent && "h-full")}
		>
			<body
				className={cn(
					nunito.className,
					"bg-background text-foreground antialiased",
					fillParent
						? "h-full min-h-0 overflow-hidden"
						: "min-h-screen",
				)}
			>
				<NuqsAdapter>
					<ConsentProvider
						initialConsent={consentCookie?.value === "true"}
					>
						<ClientProviders>{children}</ClientProviders>
					</ConsentProvider>
				</NuqsAdapter>
			</body>
		</html>
	);
}
