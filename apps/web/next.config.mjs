import { withContentCollections } from "@content-collections/next";
import { PrismaPlugin } from "@prisma/nextjs-monorepo-workaround-plugin";
import { withAvatarkit } from "@spatius/avatarkit/next";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import nextIntlPlugin from "next-intl/plugin";

const withNextIntl = nextIntlPlugin("./i18n/request.ts");

const configDir = dirname(fileURLToPath(import.meta.url));

/** @type {import("next").NextConfig} */
const nextConfig = {
	// output: "standalone",
	serverExternalPackages: [
		"@aws-sdk/client-s3",
		"@aws-sdk/s3-request-presigner",
		"bullmq",
		"fast-xml-parser",
		"ioredis",
		"pdf-parse",
		"strnum",
	],
	transpilePackages: [
		"@repo/api",
		"@repo/arkit-flame",
		"@repo/auth",
		"@repo/database",
		"@repo/jobs",
		"@repo/utils",
		"@repo/i18n",
		"@repo/mail",
		"@repo/payments",
		"@repo/storage",
		"@repo/ui",
		"@repo/logs",
		"@repo/livekit",
		"@myned-ai/gsplat-flame-avatar-renderer",
	],
	images: {
		remotePatterns: [
			{
				// google profile images
				protocol: "https",
				hostname: "lh3.googleusercontent.com",
			},
			{
				// github profile images
				protocol: "https",
				hostname: "avatars.githubusercontent.com",
			},
			{
				// unsplash images
				protocol: "https",
				hostname: "images.unsplash.com",
			},
			{
				// placeholder images
				protocol: "https",
				hostname: "picsum.photos",
			},
			{
				// aceternity images
				protocol: "https",
				hostname: "assets.aceternity.com",
			},
			{
				// tweakcn images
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
	/**
	 * SharedArrayBuffer / WASM threads for `@myned-ai/gsplat-flame-avatar-renderer`
	 * require cross-origin isolation (same as the avatar Vite app).
	 * Scoped to session surfaces so marketing pages keep third-party embeds.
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
			// /embed/v1.js is a cross-origin script — do not isolate /embed/*
			// COEP require-corp needs CORP on every subresource (WASM, workers,
			// chunks, model packs) — missing headers block OptiModel in Firefox
			// and break Workers under Chrome when isolation is on.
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

/** Scope AvatarKit WASM glue loader to `@spatius/avatarkit` only. */
function withAvatarkitWasmLoader(config) {
	const avatarKitLoader = join(
		configDir,
		"node_modules/@spatius/avatarkit/.cache/wasm-script-dir-loader.cjs",
	);

	const turbopackRules = { ...(config.turbopack?.rules ?? {}) };
	delete turbopackRules["**/avatar_core_wasm*.js"];
	if (existsSync(avatarKitLoader)) {
		turbopackRules["**/node_modules/@spatius/**/avatar_core_wasm*.js"] = {
			loaders: [avatarKitLoader],
			as: "*.js",
		};
	}

	const prevWebpack = config.webpack;

	return {
		...config,
		turbopack: {
			...config.turbopack,
			rules: turbopackRules,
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
					include: /[\\/]node_modules[\\/]@spatius[\\/]/,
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
