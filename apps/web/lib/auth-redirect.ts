import { withQuery } from "ufo";

const PROTECTED_PATH_PREFIXES = [
	"/app",
	"/onboarding",
	"/choose-plan",
	"/new-organization",
	"/organization-invitation",
] as const;

export function isProtectedPath(pathname: string) {
	return PROTECTED_PATH_PREFIXES.some(
		(prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
	);
}

let redirectingToLogin = false;

/**
 * Hard-navigate to login when a session expires on a protected surface.
 * No-ops on public/auth pages and after the first call in this tab.
 */
export function redirectToLoginOnSessionExpiry(pathname?: string) {
	if (typeof window === "undefined" || redirectingToLogin) {
		return;
	}

	const path = pathname ?? window.location.pathname;
	if (!isProtectedPath(path) || path.startsWith("/auth")) {
		return;
	}

	redirectingToLogin = true;
	window.location.assign(
		withQuery("/auth/login", {
			redirectTo: `${path}${window.location.search}`,
		}),
	);
}
