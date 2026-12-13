/**
 * ARKit→FLAME conversion. Do not import from client/browser code.
 * Fitted weights live in gitignored `assets/arkit2flame-mat.json`.
 */

export {
	ARKIT2FLAME_CHANNELS,
	ARKIT2FLAME_COLS,
	ARKIT2FLAME_COLS_LEGACY,
	ARKIT2FLAME_EXPR_DIMS,
	ARKIT2FLAME_JAW_OFFSET,
	ARKIT2FLAME_NECK_OFFSET,
	ARKIT2FLAME_ROWS,
	DEFAULT_ARKIT_LAG_FRAMES,
	DEFAULT_JAW_SCALE,
	SILENCE_ENERGY_THRESH,
	ArkitWeightRing,
	arkitSpeechEnergy,
	arkitWeightHistoryToFlame,
	arkitWeightsToFlame,
	extractArkitRow,
	isArkitSilence,
	matVec,
	parseArkit2FlameModel,
	restKeyframe,
	type Arkit2FlameMatJson,
	type Arkit2FlameModel,
	type ArkitToFlameOptions,
} from "./src/model";

export {
	DEFAULT_ARKIT_FLAME_FILTER,
	SoftSpeechGate,
	arApproach,
	bakeArkitFlameFiltered,
	composeGatedKeyframe,
	decodeDelta,
	emptyRestKeyframe,
	gaussianSmooth1d,
	gaussianSmoothWeightSeries,
	parseArkitFlameFilter,
	pickFilterParams,
	sampleArkitWeightSeries,
	slewLimit,
	smoothstep,
	type ArkitFlameFilterParams,
	type BakeArkitFlameFilteredOptions,
} from "./src/filter";

export {
	ArkitFlameProcessor,
	type ArkitFlameProcessorOptions,
} from "./src/stream";

export {
	createDefaultArkitFlameProcessor,
	getDefaultArkit2FlameModel,
	getDefaultArkitFlameFilter,
} from "./src/defaults";

export {
	flameNeckToOverride,
	flameSpeechToArkit,
	type FlameToArkitOptions,
} from "./src/inverse";
