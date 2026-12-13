/** Mirrors the actions handled by the worker's `add_context` RPC. */
export type ProctoringAction = "say" | "generate_reply" | "silent";

export type ProctoringViolation =
	| "multiple_people"
	| "additional_device"
	| "no_face"
	| "gaze_away";

export interface ProctoringCheckConfig {
	enabled: boolean;
	/** How long the condition must hold continuously before it is reported. */
	minDurationMs: number;
	/** Minimum gap between two reports of the same violation while it persists. */
	cooldownMs: number;
	/** What the agent should do with the context. */
	action: ProctoringAction;
	/** Toast title shown to the candidate. */
	title: string;
	/** Sent as `state` to the agent (spoken verbatim when `action` is `say`) and shown in the toast. */
	message: string;
}

export interface MultiplePeopleCheckConfig extends ProctoringCheckConfig {
	/** Minimum object-detector score for a `person` detection to count (0-1). */
	minPersonConfidence: number;
}

export interface AdditionalDeviceCheckConfig extends ProctoringCheckConfig {
	/** Minimum object-detector score for a device detection to count (0-1). */
	minConfidence: number;
	/** COCO labels treated as additional devices. */
	labels: string[];
}

export interface GazeCheckConfig extends ProctoringCheckConfig {
	/** Max head rotation left/right before the candidate counts as looking away (degrees). */
	maxHeadYawDeg: number;
	/** Max head rotation up/down before the candidate counts as looking away (degrees). */
	maxHeadPitchDeg: number;
	/** Eye-look blendshape score above which the eyes count as looking away (0-1). Lower is more sensitive. */
	eyeLookThreshold: number;
}

export interface IdCaptureConfig {
	/** How often a frame is analysed while ID capture is active. */
	intervalMs: number;
	/** Give up and close ID capture after this long without a good frame. */
	timeoutMs: number;
	/** Consecutive good, stable frames required before the frame is captured. */
	requiredStableFrames: number;
	/** Max movement of the detected card between frames, as a fraction of the frame size. */
	stabilityTolerance: number;
	/** Guide width as a fraction of the frame width. */
	guideWidthRatio: number;
	/** Card width / height. ID-1 cards (driving licences, national IDs) are 85.6 x 54 mm. */
	aspectRatio: number;
	/** Allowed relative deviation of the detected card's aspect ratio. */
	aspectTolerance: number;
	/**
	 * Detected card must cover at least this fraction of the guide width and
	 * height so a partial / distant card is not treated as whole-card present.
	 */
	minGuideFill: number;
	/** How far outside/inside the guide the card edges may be, as a fraction of the guide size. */
	edgeSearchMargin: number;
	/** Fraction of an edge that must be continuous for that side of the card to count (0-1). */
	minEdgeCoverage: number;
	/** Floor for the Sobel gradient threshold; raised automatically on busy backgrounds. */
	minEdgeStrength: number;
	/** Minimum variance of the Laplacian inside the card. Higher is stricter about blur. */
	minSharpness: number;
	/** Max fraction of blown-out pixels inside the card (0-1). */
	maxGlareRatio: number;
	/** Acceptable mean brightness range inside the card (0-255). */
	minBrightness: number;
	maxBrightness: number;
	/** JPEG quality of the captured images (0-1). */
	jpegQuality: number;
	/** Padding added around the detected card when cropping, as a fraction of the card size. */
	cropPadding: number;
}

export interface FaceCaptureConfig {
	/** How often a frame is analysed while face capture is active. */
	intervalMs: number;
	/** Give up and close face capture after this long without a good frame. */
	timeoutMs: number;
	/** Consecutive good, stable frames required before the frame is captured. */
	requiredStableFrames: number;
	/** Max movement of the detected face between frames, as a fraction of the frame size. */
	stabilityTolerance: number;
	/** Guide oval width as a fraction of the frame width. */
	guideWidthRatio: number;
	/** Visual height/width of the guide oval (portrait > 1). */
	aspectRatio: number;
	/** Minimum face width relative to the guide width (0-1). */
	minFaceWidthRatio: number;
	/** Maximum face width relative to the guide width (0-1). */
	maxFaceWidthRatio: number;
	/** How far the face center may drift from the guide center (fraction of guide size). */
	centerTolerance: number;
	/** Minimum face detection confidence (0-1). */
	minConfidence: number;
	/** JPEG quality of the captured images (0-1). */
	jpegQuality: number;
	/** Padding added around the detected face when cropping, as a fraction of the face size. */
	cropPadding: number;
	/** Block capture when Gemini reports glasses / spectacles. */
	blockGlasses: boolean;
	/** Block capture when Gemini reports headphones / earbuds. */
	blockHeadphones: boolean;
	/** How often to poll Gemini with a still JPEG while scanning (ms). */
	geminiAccessoryPollMs: number;
}

export interface BodyCaptureConfig {
	/** How often a frame is analysed while body capture is active. */
	intervalMs: number;
	/** Give up and close body capture after this long without a good frame. */
	timeoutMs: number;
	/** Consecutive good, stable frames required before the countdown starts. */
	requiredStableFrames: number;
	/** Hold duration after framing is stable before the photo is taken. */
	countdownMs: number;
	/** Max movement of the detected body between frames, as a fraction of the frame size. */
	stabilityTolerance: number;
	/** Guide width as a fraction of the frame width. */
	guideWidthRatio: number;
	/** Visual height/width of the body guide (portrait > 1). */
	aspectRatio: number;
	/** Minimum body height relative to the guide height (0-1). */
	minBodyHeightRatio: number;
	/** Maximum body height relative to the guide height (0-1). */
	maxBodyHeightRatio: number;
	/** How far the body center may drift from the guide center (fraction of guide size). */
	centerTolerance: number;
	/** Minimum landmark visibility to count a key joint (0-1). */
	minVisibility: number;
	/** Minimum Laplacian variance inside the body box. Higher rejects blurrier frames. */
	minSharpness: number;
	/** JPEG quality of the captured images (0-1). */
	jpegQuality: number;
	/**
	 * How often to send framing `add_context` to the agent while still scanning.
	 * Driven from agent `body_capture_interval_seconds`.
	 */
	contextIntervalMs: number;
}

export interface ProctoringConfig {
	/** How often a camera frame is analysed. */
	intervalMs: number;
	/** Minimum face detection/presence confidence for the face landmarker (0-1). */
	faceConfidence: number;
	/** Max faces the landmarker tracks; must be > 1 to detect multiple people. */
	maxFaces: number;
	wasmBaseUrl: string;
	faceModelUrl: string;
	objectModelUrl: string;
	poseModelUrl: string;
	checks: {
		multiplePeople: MultiplePeopleCheckConfig;
		additionalDevice: AdditionalDeviceCheckConfig;
		facePresent: ProctoringCheckConfig;
		gaze: GazeCheckConfig;
	};
	idCapture: IdCaptureConfig;
	faceCapture: FaceCaptureConfig;
	bodyCapture: BodyCaptureConfig;
}

export type ProctoringConfigOverrides = Partial<
	Omit<
		ProctoringConfig,
		"checks" | "idCapture" | "faceCapture" | "bodyCapture"
	>
> & {
	checks?: {
		[K in keyof ProctoringConfig["checks"]]?: Partial<
			ProctoringConfig["checks"][K]
		>;
	};
	idCapture?: Partial<IdCaptureConfig>;
	faceCapture?: Partial<FaceCaptureConfig>;
	bodyCapture?: Partial<BodyCaptureConfig>;
};

export const DEFAULT_PROCTORING_CONFIG: ProctoringConfig = {
	intervalMs: 1000,
	faceConfidence: 0.5,
	maxFaces: 3,
	wasmBaseUrl:
		"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.0.1/wasm",
	faceModelUrl:
		"https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",
	objectModelUrl:
		"https://storage.googleapis.com/mediapipe-models/object_detector/efficientdet_lite0/float16/1/efficientdet_lite0.tflite",
	poseModelUrl:
		"https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task",
	checks: {
		multiplePeople: {
			enabled: true,
			minDurationMs: 1_500,
			cooldownMs: 30_000,
			action: "generate_reply",
			minPersonConfidence: 0.5,
			title: "Multiple people detected",
			message:
				"More than one person is visible in the camera. Only the candidate may be present.",
		},
		additionalDevice: {
			enabled: true,
			minDurationMs: 1_000,
			cooldownMs: 30_000,
			action: "generate_reply",
			minConfidence: 0.5,
			labels: ["cell phone", "laptop", "tv", "remote"],
			title: "Additional device detected",
			message:
				"An additional electronic device is visible in the camera. Please put it away.",
		},
		facePresent: {
			enabled: true,
			minDurationMs: 3_000,
			cooldownMs: 20_000,
			action: "generate_reply",
			title: "Face not visible",
			message:
				"I can no longer see your face. Please stay in front of the camera.",
		},
		gaze: {
			enabled: false,
			minDurationMs: 3_000,
			cooldownMs: 20_000,
			action: "generate_reply",
			maxHeadYawDeg: 25,
			maxHeadPitchDeg: 20,
			eyeLookThreshold: 0.6,
			title: "Looking away",
			message: "Please keep looking at the screen.",
		},
	},
	idCapture: {
		intervalMs: 150,
		timeoutMs: 90_000,
		// Hold until the whole card stays framed and sharp (~750ms).
		requiredStableFrames: 5,
		stabilityTolerance: 0.03,
		guideWidthRatio: 0.7,
		aspectRatio: 85.6 / 54,
		aspectTolerance: 0.15,
		minGuideFill: 0.82,
		edgeSearchMargin: 0.15,
		minEdgeCoverage: 0.55,
		minEdgeStrength: 45,
		minSharpness: 70,
		maxGlareRatio: 0.08,
		minBrightness: 40,
		maxBrightness: 235,
		jpegQuality: 0.92,
		cropPadding: 0.04,
	},
	faceCapture: {
		intervalMs: 150,
		timeoutMs: 90_000,
		requiredStableFrames: 5,
		stabilityTolerance: 0.02,
		/** Width of the face oval relative to the frame width. */
		guideWidthRatio: 0.42,
		/** Visual height/width of the oval (~face proportions). */
		aspectRatio: 1.3,
		/** Face may be smaller in-frame so candidates need not sit so close. */
		minFaceWidthRatio: 0.45,
		maxFaceWidthRatio: 1.1,
		centerTolerance: 0.18,
		minConfidence: 0.5,
		jpegQuality: 0.92,
		cropPadding: 0.2,
		blockGlasses: true,
		blockHeadphones: true,
		geminiAccessoryPollMs: 1000,
	},
	bodyCapture: {
		intervalMs: 150,
		timeoutMs: 90_000,
		requiredStableFrames: 3,
		countdownMs: 3_000,
		stabilityTolerance: 0.05,
		/** Width of the body silhouette relative to the frame width. */
		guideWidthRatio: 0.32,
		/** Visual height/width of the silhouette (~standing person). */
		aspectRatio: 2.15,
		minBodyHeightRatio: 0.4,
		maxBodyHeightRatio: 1.5,
		centerTolerance: 0.35,
		minVisibility: 0.35,
		minSharpness: 50,
		jpegQuality: 0.92,
		contextIntervalMs: 5_000,
	},
};

export function mergeProctoringConfig(
	overrides: ProctoringConfigOverrides = {},
): ProctoringConfig {
	const {
		checks = {},
		idCapture,
		faceCapture,
		bodyCapture,
		...rest
	} = overrides;
	const base = DEFAULT_PROCTORING_CONFIG;
	return {
		...base,
		...rest,
		checks: {
			multiplePeople: {
				...base.checks.multiplePeople,
				...checks.multiplePeople,
			},
			additionalDevice: {
				...base.checks.additionalDevice,
				...checks.additionalDevice,
			},
			facePresent: { ...base.checks.facePresent, ...checks.facePresent },
			gaze: { ...base.checks.gaze, ...checks.gaze },
		},
		idCapture: { ...base.idCapture, ...idCapture },
		faceCapture: { ...base.faceCapture, ...faceCapture },
		bodyCapture: { ...base.bodyCapture, ...bodyCapture },
	};
}
