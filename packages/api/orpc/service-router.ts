import type { RouterClient } from "@orpc/server";
import { serviceApiRouter } from "../modules/service-api/router";
import { publicProcedure } from "./procedures";

/** Public Backend Service API (API-key auth). Mounted at `/api/v1`. */
export const serviceRouter = publicProcedure
	.prefix("/api/v1")
	.router(serviceApiRouter);

export type ServiceApiRouterClient = RouterClient<typeof serviceRouter>;
