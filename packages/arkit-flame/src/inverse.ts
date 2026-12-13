import {
	ARKIT_COUNT,
	ARKIT_INDEX,
	SPEECH_BLENDSHAPE_SET,
	clamp01,
	weightsToRecord,
	type ARKitBlendshape,
} from "./arkit";
import { getDefaultArkit2FlameModel } from "./defaults";
import type { FlameKeyframe } from "./flame";
import {
	ARKIT2FLAME_CHANNELS,
	ARKIT2FLAME_COLS,
	ARKIT2FLAME_EXPR_DIMS,
	ARKIT2FLAME_JAW_OFFSET,
	ARKIT2FLAME_NECK_OFFSET,
	ARKIT2FLAME_ROWS,
	DEFAULT_JAW_SCALE,
	type Arkit2FlameModel,
} from "./model";

const RIDGE = 1e-3;
const NECK_EPS = 1e-4;

type RidgeCache = {
	/** Inverse of (M Mᵀ + λI), row-major n×n where n = model.rows. */
	ainv: Float32Array;
	rows: number;
	cols: number;
};

const ridgeCache = new WeakMap<Arkit2FlameModel, RidgeCache>();

export type FlameToArkitOptions = {
	model?: Arkit2FlameModel;
	jawScale?: number;
};

function invertSquare(a: Float32Array, n: number): Float32Array {
	const m = new Float64Array(n * 2 * n);
	for (let r = 0; r < n; r++) {
		for (let c = 0; c < n; c++) {
			m[r * 2 * n + c] = a[r * n + c];
		}
		m[r * 2 * n + n + r] = 1;
	}
	for (let col = 0; col < n; col++) {
		let pivot = col;
		let best = Math.abs(m[col * 2 * n + col]);
		for (let r = col + 1; r < n; r++) {
			const v = Math.abs(m[r * 2 * n + col]);
			if (v > best) {
				best = v;
				pivot = r;
			}
		}
		if (best < 1e-12) {
			continue;
		}
		if (pivot !== col) {
			for (let c = 0; c < 2 * n; c++) {
				const i = col * 2 * n + c;
				const j = pivot * 2 * n + c;
				const tmp = m[i];
				m[i] = m[j];
				m[j] = tmp;
			}
		}
		const diag = m[col * 2 * n + col];
		for (let c = 0; c < 2 * n; c++) {
			m[col * 2 * n + c] /= diag;
		}
		for (let r = 0; r < n; r++) {
			if (r === col) continue;
			const f = m[r * 2 * n + col];
			if (f === 0) continue;
			for (let c = 0; c < 2 * n; c++) {
				m[r * 2 * n + c] -= f * m[col * 2 * n + c];
			}
		}
	}
	const inv = new Float32Array(n * n);
	for (let r = 0; r < n; r++) {
		for (let c = 0; c < n; c++) {
			inv[r * n + c] = m[r * 2 * n + n + c];
		}
	}
	return inv;
}

function getRidgeCache(model: Arkit2FlameModel): RidgeCache {
	const hit = ridgeCache.get(model);
	if (hit) return hit;

	const { rows, cols, matrix } = model;
	const gram = new Float32Array(rows * rows);
	for (let r = 0; r < rows; r++) {
		for (let s = r; s < rows; s++) {
			let sum = 0;
			for (let c = 0; c < cols; c++) {
				sum += matrix[r * cols + c] * matrix[s * cols + c];
			}
			if (r === s) sum += RIDGE;
			gram[r * rows + s] = sum;
			gram[s * rows + r] = sum;
		}
	}
	const cached: RidgeCache = {
		ainv: invertSquare(gram, rows),
		rows,
		cols,
	};
	ridgeCache.set(model, cached);
	return cached;
}

function keyframeToDelta(
	kf: FlameKeyframe,
	model: Arkit2FlameModel,
	jawScale: number,
): Float32Array {
	const y = new Float32Array(model.cols);
	const rest = model.rest;
	const exprN = Math.min(ARKIT2FLAME_EXPR_DIMS, model.cols);
	for (let i = 0; i < exprN; i++) {
		const v = kf.expression[i];
		y[i] = (typeof v === "number" && Number.isFinite(v) ? v : 0) - rest[i];
	}
	if (model.cols > ARKIT2FLAME_JAW_OFFSET) {
		const scale = jawScale === 0 ? 1 : jawScale;
		for (let j = 0; j < 3; j++) {
			const idx = ARKIT2FLAME_JAW_OFFSET + j;
			if (idx >= model.cols) break;
			const v = kf.jawPose[j];
			y[idx] =
				((typeof v === "number" && Number.isFinite(v) ? v : 0) -
					rest[idx]) /
				scale;
		}
	}
	if (model.hasNeck && model.cols >= ARKIT2FLAME_COLS) {
		for (let j = 0; j < 3; j++) {
			const idx = ARKIT2FLAME_NECK_OFFSET + j;
			const v = kf.neckPose[j];
			y[idx] =
				(typeof v === "number" && Number.isFinite(v) ? v : 0) -
				rest[idx];
		}
	}
	return y;
}

function solveSpeechRow(
	model: Arkit2FlameModel,
	y: Float32Array,
): Float32Array {
	const { ainv, rows, cols } = getRidgeCache(model);
	const rhs = new Float32Array(rows);
	for (let r = 0; r < rows; r++) {
		let sum = 0;
		for (let c = 0; c < cols; c++) {
			sum += model.matrix[r * cols + c] * (y[c] ?? 0);
		}
		rhs[r] = sum;
	}
	const x = new Float32Array(rows);
	for (let r = 0; r < rows; r++) {
		let sum = 0;
		for (let s = 0; s < rows; s++) {
			sum += ainv[r * rows + s] * rhs[s];
		}
		x[r] = sum;
	}
	return x;
}

function jawOpenFallback(
	kf: FlameKeyframe,
	model: Arkit2FlameModel,
	jawScale: number,
): Record<string, number> {
	const rest = model.rest[ARKIT2FLAME_JAW_OFFSET] ?? 0;
	const jaw0 = kf.jawPose[0] ?? 0;
	const scale = jawScale === 0 ? 1 : jawScale;
	const open = clamp01(Math.abs(jaw0 - rest) / scale);
	return open > 1e-4 ? { jawOpen: open } : {};
}

/**
 * Approximate inverse of `arkitWeightsToFlame` for speech channels.
 * PCA / temporal models fall back to jaw-open from `jawPose[0]`.
 */
export function flameSpeechToArkit(
	kf: FlameKeyframe,
	options: FlameToArkitOptions = {},
): Record<string, number> {
	const model = options.model ?? getDefaultArkit2FlameModel();
	const jawScale = options.jawScale ?? DEFAULT_JAW_SCALE;
	if (model.pcaComponents > 0 || model.temporalRadius > 0) {
		return jawOpenFallback(kf, model, jawScale);
	}

	const y = keyframeToDelta(kf, model, jawScale);
	const x = solveSpeechRow(model, y);
	const weights = new Float32Array(ARKIT_COUNT);
	const n = Math.min(x.length, ARKIT2FLAME_ROWS);
	for (let r = 0; r < n; r++) {
		const name = ARKIT2FLAME_CHANNELS[r];
		if (!SPEECH_BLENDSHAPE_SET.has(name)) continue;
		const idx = ARKIT_INDEX[name as ARKitBlendshape];
		if (idx === undefined) continue;
		weights[idx] = clamp01(x[r]);
	}
	return weightsToRecord(weights) as Record<string, number>;
}

/** Euler YXZ radians for Myned `getNeckPose`, or null when at rest. */
export function flameNeckToOverride(
	kf: FlameKeyframe,
	options: FlameToArkitOptions = {},
): { neck: [number, number, number] } | null {
	const model = options.model ?? getDefaultArkit2FlameModel();
	const rest = model.rest;
	const neck: [number, number, number] = [
		(kf.neckPose[0] ?? 0) - (rest[ARKIT2FLAME_NECK_OFFSET] ?? 0),
		(kf.neckPose[1] ?? 0) - (rest[ARKIT2FLAME_NECK_OFFSET + 1] ?? 0),
		(kf.neckPose[2] ?? 0) - (rest[ARKIT2FLAME_NECK_OFFSET + 2] ?? 0),
	];
	if (
		Math.abs(neck[0]) < NECK_EPS &&
		Math.abs(neck[1]) < NECK_EPS &&
		Math.abs(neck[2]) < NECK_EPS
	) {
		return null;
	}
	return { neck };
}
