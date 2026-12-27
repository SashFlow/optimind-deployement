import { OpenAPIGenerator } from "@orpc/openapi";
import { ZodToJsonSchemaConverter } from "@orpc/zod/zod4";
import { auth } from "@repo/auth";
import { config } from "@repo/config";
import { logger } from "@repo/logs";
import { webhookHandler as paymentsWebhookHandler } from "@repo/payments";
import { getBaseUrl } from "@repo/utils";
import { Scalar } from "@scalar/hono-api-reference";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger as honoLogger } from "hono/logger";
import { mergeOpenApiSchemas } from "./lib/openapi-schema";
import { livekitWebhookHandler } from "./modules/sessions/webhooks/livekit";
import {
	openApiHandler,
	rpcHandler,
	serviceOpenApiHandler,
} from "./orpc/handler";
import { router } from "./orpc/router";
import { serviceRouter } from "./orpc/service-router";

export const app = new Hono()
	.basePath("/api")
	// Logger middleware
	.use(honoLogger((message, ...rest) => logger.log(message, ...rest)))
	// Cors middleware — embed v1 init/frame-check reflect customer Origin
	// (allowlist is enforced in the procedure). All other routes stay app-origin only.
	.use(
		cors({
			origin: (origin, c) => {
				const path = c.req.path;
				const isEmbedV1 =
					path.includes("/sessions/embed/v1/") ||
					path.includes("/api/sessions/embed/v1/");
				if (isEmbedV1 && origin) {
					try {
						const url = new URL(origin);
						if (
							url.protocol === "http:" ||
							url.protocol === "https:"
						) {
							return origin;
						}
					} catch {
						/* fall through */
					}
				}
				return getBaseUrl();
			},
			allowHeaders: ["Content-Type", "Authorization", "X-Worker-Api-Key"],
			allowMethods: ["POST", "GET", "PATCH", "PUT", "DELETE", "OPTIONS"],
			exposeHeaders: ["Content-Length"],
			maxAge: 600,
			credentials: true,
		}),
	)
	// Auth handler
	.on(["POST", "GET"], "/auth/**", (c) => auth.handler(c.req.raw))
	// OpenAPI schema endpoint
	.get("/openapi", async (c) => {
		const authSchema = await auth.api.generateOpenAPISchema();

		const appSchema = await new OpenAPIGenerator({
			schemaConverters: [new ZodToJsonSchemaConverter()],
		}).generate(router, {
			info: {
				title: `${config.appName} API`,
				version: "1.0.0",
			},
			servers: [
				{
					url: getBaseUrl(),
					description: "API server",
				},
			],
		});

		const mergedSchema = mergeOpenApiSchemas({
			authSchema: authSchema as any,
			appSchema: appSchema as any,
		});

		return c.json(mergedSchema);
	})
	.get("/orpc-openapi", async (c) => {
		const appSchema = await new OpenAPIGenerator({
			schemaConverters: [new ZodToJsonSchemaConverter()],
		}).generate(router, {
			info: {
				title: `${config.appName} API`,
				version: "1.0.0",
			},
		});

		return c.json(appSchema);
	})
	// Scalar API reference based on OpenAPI schema
	.get(
		"/docs",
		Scalar({
			theme: "saturn",
			url: "/api/openapi",
		}),
	)
	// Public Backend Service API OpenAPI + docs
	.get("/v1/openapi", async (c) => {
		const appSchema = await new OpenAPIGenerator({
			schemaConverters: [new ZodToJsonSchemaConverter()],
		}).generate(serviceRouter, {
			info: {
				title: `${config.appName} Service API`,
				version: "1.0.0",
				description:
					"Per-agent Backend Service API. Authenticate with `Authorization: Bearer <api_key>` and send `User-Agent: Mozilla/5.0`.",
			},
			servers: [
				{
					url: getBaseUrl(),
					description: "API server",
				},
			],
		});
		const schema = appSchema as Record<string, unknown>;
		const components =
			schema.components && typeof schema.components === "object"
				? (schema.components as Record<string, unknown>)
				: {};
		schema.components = {
			...components,
			securitySchemes: {
				...(typeof components.securitySchemes === "object"
					? (components.securitySchemes as object)
					: {}),
				bearerAuth: {
					type: "http",
					scheme: "bearer",
					bearerFormat: "API Key",
					description:
						"Agent API key created under Access → API (prefix opt_…)",
				},
			},
		};
		schema.security = [{ bearerAuth: [] }];
		return c.json(schema);
	})
	.get(
		"/v1/docs",
		Scalar({
			theme: "saturn",
			url: "/api/v1/openapi",
		}),
	)
	// Payments webhook handler
	.post("/webhooks/payments", (c) => paymentsWebhookHandler(c.req.raw))
	// LiveKit egress / room webhook handler
	.post("/webhooks/livekit", (c) => livekitWebhookHandler(c.req.raw))
	// Campaign workflow webhook trigger
	.post("/workflows/hooks/:token", async (c) => {
		const token = c.req.param("token");
		let body: unknown = {};
		try {
			body = await c.req.json();
		} catch {
			const text = await c.req.text();
			body = text ? { raw: text } : {};
		}
		const headers: Record<string, string> = {};
		c.req.raw.headers.forEach((v, k) => {
			headers[k] = v;
		});
		const { startWebhookRun } = await import(
			"./modules/workflows/procedures"
		);
		try {
			const run = await startWebhookRun(token, {
				body,
				headers,
				query: c.req.query(),
			});
			return c.json({ ok: true, runId: run?.id, status: run?.status });
		} catch (err) {
			return c.json(
				{
					ok: false,
					error: err instanceof Error ? err.message : String(err),
				},
				400,
			);
		}
	})
	// Health check
	.get("/health", (c) => c.text("OK"))
	// oRPC handlers (for RPC and OpenAPI)
	.use("*", async (c, next) => {
		const context = {
			headers: c.req.raw.headers,
		};

		const isRpc = c.req.path.includes("/rpc/");
		const isServiceApi =
			!isRpc &&
			(c.req.path === "/api/v1" || c.req.path.startsWith("/api/v1/"));

		if (isServiceApi) {
			const { matched, response } = await serviceOpenApiHandler.handle(
				c.req.raw,
				{ context },
			);
			if (matched) {
				return c.newResponse(response.body, response);
			}
		}

		const handler = isRpc ? rpcHandler : openApiHandler;

		// RPC paths are matched relative to `/api/rpc`.
		// OpenAPI routes already include `/api` from `router.prefix("/api")`,
		// so do not strip that prefix again or every REST route 404s.
		const { matched, response } = await handler.handle(c.req.raw, {
			...(isRpc ? { prefix: "/api/rpc" } : {}),
			context,
		});

		if (matched) {
			return c.newResponse(response.body, response);
		}

		await next();
	});
