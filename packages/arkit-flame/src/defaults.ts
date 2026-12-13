import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArkitFlameFilter, type ArkitFlameFilterParams } from "./filter";
import {
	parseArkit2FlameModel,
	type Arkit2FlameMatJson,
	type Arkit2FlameModel,
} from "./model";
import { ArkitFlameProcessor } from "./stream";

let cachedModel: Arkit2FlameModel | null = null;
let cachedFilter: ArkitFlameFilterParams | null = null;

function assetsDir(): string {
	const fromMeta = dirname(fileURLToPath(import.meta.url));
	return join(fromMeta, "..", "assets");
}

function readJsonFile(path: string): unknown {
	return JSON.parse(readFileSync(path, "utf8"));
}

function resolveMatPath(): string {
	const env = process.env.ARKIT2FLAME_MAT_PATH?.trim();
	if (env) return env;
	return join(assetsDir(), "arkit2flame-mat.json");
}

/**
 * Fitted ARKit→FLAME matrix. Loads from `ARKIT2FLAME_MAT_PATH` or
 * gitignored `assets/arkit2flame-mat.json` — never bundled into the web app.
 */
export function getDefaultArkit2FlameModel(): Arkit2FlameModel {
	if (!cachedModel) {
		const path = resolveMatPath();
		if (!existsSync(path)) {
			throw new Error(
				`ARKit→FLAME weights not found at ${path}. Set ARKIT2FLAME_MAT_PATH or place arkit2flame-mat.json next to the convert entry.`,
			);
		}
		cachedModel = parseArkit2FlameModel(
			readJsonFile(path) as Arkit2FlameMatJson,
		);
	}
	return cachedModel;
}

/** Filter params (attack/release/hold/jaw…). */
export function getDefaultArkitFlameFilter(): ArkitFlameFilterParams {
	if (!cachedFilter) {
		const path = join(assetsDir(), "arkit2flame-filter.json");
		cachedFilter = existsSync(path)
			? parseArkitFlameFilter(
					readJsonFile(path) as Partial<ArkitFlameFilterParams> & {
						best?: Partial<ArkitFlameFilterParams>;
					},
				)
			: parseArkitFlameFilter({});
	}
	return cachedFilter;
}

/** Ready-to-use causal processor with fitted model + filter. */
export function createDefaultArkitFlameProcessor(
	params?: Partial<ArkitFlameFilterParams>,
): ArkitFlameProcessor {
	return new ArkitFlameProcessor({
		model: getDefaultArkit2FlameModel(),
		params: { ...getDefaultArkitFlameFilter(), ...params },
	});
}
