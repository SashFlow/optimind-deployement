/**
 * Resolve the browser page origin for OptiModel asset sessions.
 *
 * Behind Docker/Cloudflare, `req.url` is often `https://localhost:3000/...`
 * while the page Origin is the public site. Never require those to match.
 */

export function requestOrigin(req: Request): string | null {
	const browser = browserReportedOrigin(req);
	const pub = resolvePublicOrigin(req);
	const site = req.headers.get("sec-fetch-site");
	const sameSite = site === "same-origin" || site === "none";

	if (browser) {
		// Real browsers send Sec-Fetch-Site on fetch(); same-origin means the
		// page URL (as the browser sees it) matches this Origin.
		if (sameSite) {
			return browser;
		}
		if (pub && originsMatch(browser, pub)) {
			return browser;
		}
		if (configuredSiteMatches(browser)) {
			return browser;
		}
		return null;
	}

	if (sameSite) {
		return preferPublicOrigin(pub);
	}
	return null;
}

function browserReportedOrigin(req: Request): string | null {
	const originHeader = req.headers.get("origin");
	if (originHeader) {
		return parseOrigin(originHeader);
	}
	const referer = req.headers.get("referer");
	if (referer) {
		return parseOrigin(referer);
	}
	return null;
}

/**
 * Reconstruct the public origin from reverse-proxy headers, then Host,
 * then the internal request URL.
 */
function resolvePublicOrigin(req: Request): string | null {
	const xfHost = firstHeaderValue(req.headers.get("x-forwarded-host"));
	const xfProto =
		firstHeaderValue(req.headers.get("x-forwarded-proto")) ||
		firstHeaderValue(req.headers.get("x-forwarded-scheme"));

	if (xfHost) {
		const proto = xfProto || "https";
		const fromForwarded = parseOrigin(`${proto}://${xfHost}`);
		if (fromForwarded) {
			return fromForwarded;
		}
	}

	const host = firstHeaderValue(req.headers.get("host"));
	if (host) {
		let proto = xfProto;
		if (!proto) {
			try {
				proto = new URL(req.url).protocol.replace(":", "") || "http";
			} catch {
				proto = "http";
			}
		}
		const fromHost = parseOrigin(`${proto}://${host}`);
		if (fromHost) {
			return fromHost;
		}
	}

	return parseOrigin(req.url);
}

function preferPublicOrigin(origin: string | null): string | null {
	if (!origin) {
		return null;
	}
	if (!isLoopbackOrigin(origin)) {
		return origin;
	}
	const configured = configuredSiteOrigin();
	if (configured && !isLoopbackOrigin(configured)) {
		return configured;
	}
	return origin;
}

function configuredSiteMatches(origin: string): boolean {
	const configured = configuredSiteOrigin();
	return Boolean(configured && originsMatch(origin, configured));
}

function configuredSiteOrigin(): string | null {
	const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
	if (!raw) {
		return null;
	}
	return parseOrigin(raw);
}

function originsMatch(a: string, b: string): boolean {
	return a === b;
}

function isLoopbackOrigin(origin: string): boolean {
	try {
		const { hostname } = new URL(origin);
		return (
			hostname === "localhost" ||
			hostname === "127.0.0.1" ||
			hostname === "0.0.0.0" ||
			hostname === "[::1]"
		);
	} catch {
		return false;
	}
}

function parseOrigin(value: string): string | null {
	try {
		return new URL(value).origin;
	} catch {
		return null;
	}
}

function firstHeaderValue(value: string | null): string | null {
	if (!value) {
		return null;
	}
	const first = value.split(",")[0]?.trim();
	return first || null;
}
