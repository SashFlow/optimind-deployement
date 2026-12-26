import { withContentCollections } from "@content-collections/next";
import { PrismaPlugin } from "@prisma/nextjs-monorepo-workaround-plugin";
import { withAvatarkit } from "@repo/optimodel/next";
import { existsSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import nextIntlPlugin from "next-intl/plugin";

const withNextIntl = nextIntlPlugin("./i18n/request.ts");
const require = createRequire(import.meta.url);

/** @type {import("next").NextConfig} */
const nextConfig = {
	// output: "standalone",
	serverExternalPackages: [
		"@aws-sdk/client-s3",
		"@aws-sdk/s3-request-presigner",
		"bullmq",
		"fast-xml-parser",
		"google-auth-library",
		"ioredis",
		"pdf-parse",
		// Reads its own font metrics from disk, so it cannot be bundled.
		"pdfkit",
		"strnum",
	],
	transpilePackages: [
		"@repo/api",
		"@repo/arkit-flame",
		"@repo/optimodel",
		"@repo/auth",
		"@repo/database",
		"@repo/jobs",
		"@repo/utils",
		"@repo/i18n",
		"@repo/mail",
		"@repo/payments",
		"@repo/post-processing",
		"@repo/storage",
		"@repo/ui",
		"@repo/logs",
		"@repo/livekit",
	],
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "lh3.googleusercontent.com",
			},
			{
				protocol: "https",
				hostname: "avatars.githubusercontent.com",
			},
			{
				protocol: "https",
				hostname: "images.unsplash.com",
			},
			{
				protocol: "https",
				hostname: "picsum.photos",
			},
			{
				protocol: "https",
				hostname: "assets.aceternity.com",
			},
			{
				protocol: "https",
				hostname: "tweakcn.com",
			},
		],
	},
	async redirects() {
		return [
			{
				source: "/app",
				destination: "/app/dashboard",
				permanent: false,
			},
		];
	},
	async rewrites() {
		return [
			{
				source: "/optimodel-api/v2.1/avatar/:id",
				destination: "/optimodel-api/v2/avatar/:id",
			},
			{
				source: "/optimodel/:path*",
				destination: "/optimodel-api/v1/asset/:path*",
			},
		];
	},
	/**
	 * SharedArrayBuffer / WASM threads for OptiModel require cross-origin
	 * isolation. Scoped to session surfaces so marketing pages keep embeds.
	 */
	async headers() {
		const isolation = [
			{ key: "Cross-Origin-Opener-Policy", value: "same-origin" },
			{ key: "Cross-Origin-Embedder-Policy", value: "require-corp" },
		];
		const corp = [
			{
				key: "Cross-Origin-Resource-Policy",
				value: "same-origin",
			},
		];
		return [
			{ source: "/app/:path*", headers: isolation },
			{ source: "/share/:path*", headers: isolation },
			{ source: "/join/:path*", headers: isolation },
			{ source: "/_next/static/:path*", headers: corp },
			{ source: "/_avatarkit/:path*", headers: corp },
			{ source: "/assets/:path*", headers: corp },
			{ source: "/gsplat/:path*", headers: corp },
			{ source: "/optimodel/:path*", headers: corp },
			{ source: "/optimodel-api/:path*", headers: corp },
		];
	},
	webpack: (config, { webpack, isServer }) => {
		config.plugins.push(
			new webpack.IgnorePlugin({
				resourceRegExp: /^pg-native$|^cloudflare:sockets$/,
			}),
		);

		if (isServer) {
			config.plugins.push(new PrismaPlugin());
		}

		return config;
	},
};

/** Scope AvatarKit WASM glue loader to the vendored SDK only. */
function withAvatarkitWasmLoader(config) {
	const vendorDir = dirname(require.resolve("@repo/optimodel/next"));
	const avatarKitLoader = join(
		vendorDir,
		".cache/wasm-script-dir-loader.cjs",
	);

	const turbopackRules = { ...(config.turbopack?.rules ?? {}) };
	delete turbopackRules["**/avatar_core_wasm*.js"];
	if (existsSync(avatarKitLoader)) {
		turbopackRules["**/packages/optimodel/vendor/**/avatar_core_wasm*.js"] =
			{
				loaders: [avatarKitLoader],
				as: "*.js",
			};
	}

	const distAssets = join(vendorDir, "dist", "assets");
	const opusWorkers = existsSync(distAssets)
		? readdirSync(distAssets).filter(
				(file) => file.includes(".worker-") && file.endsWith(".js"),
			)
		: [];
	const resolveAlias = { ...(config.turbopack?.resolveAlias ?? {}) };
	for (const file of opusWorkers) {
		const abs = join(distAssets, file).replace(/\\/g, "/");
		resolveAlias[`assets/${file}`] = abs;
		resolveAlias[`./assets/${file}`] = abs;
	}

	const prevWebpack = config.webpack;

	return {
		...config,
		turbopack: {
			...config.turbopack,
			rules: turbopackRules,
			resolveAlias,
		},
		webpack: (webpackConfig, context) => {
			const resolved =
				typeof prevWebpack === "function"
					? prevWebpack(webpackConfig, context)
					: webpackConfig;

			resolved.module.rules = (resolved.module.rules ?? []).filter(
				(rule) =>
					!(
						rule?.enforce === "pre" &&
						rule.test instanceof RegExp &&
						rule.test.source === "avatar_core_wasm.*\\.js$" &&
						!rule.include
					),
			);

			if (existsSync(avatarKitLoader)) {
				resolved.module.rules.push({
					test: /avatar_core_wasm.*\.js$/,
					include: /[\\/]packages[\\/]optimodel[\\/]vendor[\\/]/,
					enforce: "pre",
					use: [{ loader: avatarKitLoader }],
				});
			}

			return resolved;
		},
	};
}

export default withContentCollections(
	withNextIntl(withAvatarkitWasmLoader(withAvatarkit(nextConfig))),
);
