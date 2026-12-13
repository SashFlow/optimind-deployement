/**
 * Normalize a hostname or URL-ish string to a comparable host[:port].
 * Strips protocol, path, query, trailing dots/slashes; lowercases.
 */
export function normalizeEmbedHost(value: string): string | null {
	const raw = value.trim().toLowerCase();
	if (!raw) {
		return null;
	}

	let candidate = raw;
	if (candidate.includes("://")) {
		try {
			const url = new URL(candidate);
			candidate = url.host;
		} catch {
			return null;
		}
	} else {
		// Strip path/query if someone pasted example.com/path
		candidate = candidate.split("/")[0]?.split("?")[0] ?? "";
		candidate = candidate.replace(/^\.+|\.+$/g, "");
	}

	if (!candidate || candidate.includes(" ") || candidate.includes("@")) {
		return null;
	}

	return candidate;
}

/** Extract host[:port] from an Origin or Referer header value. */
export function hostFromOriginOrReferer(
	originOrReferer: string | null | undefined,
): string | null {
	if (!originOrReferer?.trim()) {
		return null;
	}
	try {
		const url = new URL(originOrReferer.trim());
		return url.host.toLowerCase() || null;
	} catch {
		return normalizeEmbedHost(originOrReferer);
	}
}

/**
 * True when `host` is listed in `allowedDomains`.
 * Empty allowlist always rejects (must whitelist explicitly).
 */
export function isEmbedHostAllowed(
	host: string | null | undefined,
	allowedDomains: string[] | null | undefined,
): boolean {
	if (!host) {
		return false;
	}
	const list = (allowedDomains ?? [])
		.map((d) => normalizeEmbedHost(d))
		.filter((d): d is string => Boolean(d));
	if (list.length === 0) {
		return false;
	}
	return list.includes(host.toLowerCase());
}

/** Dedupe + normalize a list of domain inputs for storage. */
export function normalizeEmbedAllowedDomains(domains: string[]): string[] {
	const seen = new Set<string>();
	const out: string[] = [];
	for (const entry of domains) {
		const host = normalizeEmbedHost(entry);
		if (!host || seen.has(host)) {
			continue;
		}
		seen.add(host);
		out.push(host);
	}
	return out;
}
