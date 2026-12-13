export {
	ARKIT_BLENDSHAPES,
	ARKIT_COUNT,
	ARKIT_INDEX,
	SPEECH_BLENDSHAPES,
	SPEECH_BLENDSHAPE_SET,
	clamp01,
	recordToWeights,
	weightsToRecord,
	type ARKitBlendshape,
} from "./src/arkit";

export {
	DEFAULT_FLAME_REST_NECK,
	FLAME_FIELDS,
	cloneKeyframe,
	getDefaultFlameRestNeck,
	normalizeKeyframe,
	wasmParamsToKeyframe,
	zeroKeyframe,
	type FlameField,
	type FlameKeyframe,
	type WasmFrameParams,
} from "./src/flame";

export {
	DEFAULT_ARKIT_FLAME_FILTER,
	type ArkitFlameFilterParams,
} from "./src/filter";
