/**
 * Run with: pnpm --filter @repo/web exec tsx lib/optimodel/asset-session.test.ts
 */
import { requestOrigin } from "./asset-origin";

function assert(cond: unknown, msg: string): void {
	if (!cond) {
		throw new Error(msg);
	}
}

function req(url: string, headers: Record<string, string>): Request {
	return new Request(url, { headers });
}

function main() {
	// Prod Cloudflare / Docker: internal req.url is localhost, browser is public.
	const prod = requestOrigin(
		req("https://localhost:3000/optimodel-api/v1/session", {
			Origin: "https://app.sashflow.com",
			"Sec-Fetch-Site": "same-origin",
		}),
	);
	assert(
		prod === "https://app.sashflow.com",
		`prod same-origin Origin, got ${prod}`,
	);

	// Cross-site Origin must not mint against a random attacker origin.
	const cross = requestOrigin(
		req("https://localhost:3000/optimodel-api/v1/session", {
			Origin: "https://evil.example",
			"Sec-Fetch-Site": "cross-site",
		}),
	);
	assert(cross === null, `cross-site must be rejected, got ${cross}`);

	// Forwarded host allows Origin without Sec-Fetch-Site (API clients / curl).
	const forwarded = requestOrigin(
		req("https://localhost:3000/optimodel-api/v1/session", {
			Origin: "https://app.sashflow.com",
			"X-Forwarded-Host": "app.sashflow.com",
			"X-Forwarded-Proto": "https",
		}),
	);
	assert(
		forwarded === "https://app.sashflow.com",
		`forwarded host Origin, got ${forwarded}`,
	);

	// Local dev: Origin matches req.url.
	const local = requestOrigin(
		req("http://localhost:3000/optimodel-api/v1/session", {
			Origin: "http://localhost:3000",
			"Sec-Fetch-Site": "same-origin",
		}),
	);
	assert(local === "http://localhost:3000", `local Origin, got ${local}`);

	// Sec-Fetch-Site only (no Origin): prefer non-loopback public origin.
	const secOnly = requestOrigin(
		req("https://localhost:3000/optimodel-api/v1/session", {
			"Sec-Fetch-Site": "same-origin",
			"X-Forwarded-Host": "app.sashflow.com",
			"X-Forwarded-Proto": "https",
		}),
	);
	assert(
		secOnly === "https://app.sashflow.com",
		`sec-fetch + forwarded, got ${secOnly}`,
	);

	console.log("asset-session.test.ts: ok");
}

main();
