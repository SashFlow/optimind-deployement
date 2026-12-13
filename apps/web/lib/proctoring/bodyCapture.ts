import type {
	NormalizedLandmark,
	PoseLandmarkerResult,
} from "@mediapipe/tasks-vision";
import type { BodyCaptureConfig } from "@/lib/proctoring/config";
import { boxDelta, type NormalizedRect } from "@/lib/proctoring/idCard";

export type BodyCaptureHint =
	| "no_body"
	| "multiple_people"
	| "move_closer"
	| "move_back"
	| "center"
	| "blurry"
	| "hold_steady";

export const BODY_CAPTURE_HINTS: Record<BodyCaptureHint, string> = {
	no_body: "Stand so your head, shoulders, hips, and legs are in frame",
	multiple_people: "Only one person should be visible",
	move_closer: "Step a little closer to the camera",
	move_back:
		"Step farther back — a face close-up is not enough for body capture",
	center: "Center your body in the frame",
	blurry: "Hold still — the photo is too blurry",
	hold_steady: "Hold steady — capturing soon…",
};

/** Spoken / agent-facing framing tips (used for periodic add_context). */
export const BODY_FRAMING_CONTEXT: Record<BodyCaptureHint, string> = {
	no_body:
		"The candidate's body is not fully visible. Ask them to stand so their head, shoulders, hips, and at least one knee are in frame.",
	multiple_people:
		"More than one person is visible. Ask the candidate to ensure only they are in the camera frame.",
	move_closer:
		"The candidate is too far from the camera. Ask them to step closer so their body fills more of the frame.",
	move_back:
		"The candidate is too close — likely face-only. Ask them to step back so shoulders, hips, and legs fit in the frame.",
	center: "The candidate is off-center. Ask them to center their body in the frame.",
	blurry: "The body frame is blurry. Ask the candidate to hold still so a sharp photo can be taken.",
	hold_steady:
		"The candidate's body is well framed. A short countdown is running before capture.",
};

export interface BodyDetection {
	/** Body is well framed and ready to capture. */
	detected: boolean;
	/** At least one pose was found with key joints visible. */
	bodyFound: boolean;
	confidence: number;
	box: NormalizedRect | null;
	hint: BodyCaptureHint;
}

export interface BodyCaptureResult {
	/** Full JPEG frame as evidence. */
	frame: Blob;
	/** Data URL of `frame`, for previews. */
	dataUrl: string;
	box: NormalizedRect;
	confidence: number;
	timestamp: number;
}

/** BlazePose landmark indices used for torso / lower-limb framing. */
const NOSE = 0;
const LEFT_SHOULDER = 11;
const RIGHT_SHOULDER = 12;
const LEFT_HIP = 23;
const RIGHT_HIP = 24;
const LEFT_KNEE = 25;
const RIGHT_KNEE = 26;
const LEFT_ANKLE = 27;
const RIGHT_ANKLE = 28;

/** Reject face close-ups that PoseLandmarker often hallucinates as a torso. */
const MAX_NOSE_Y = 0.42;
const MIN_TORSO_SPAN = 0.22;
const MIN_SHOULDER_WIDTH = 0.1;
const MIN_HEAD_TO_SHOULDER = 0.04;
const MIN_SHOULDER_TO_HIP = 0.07;

/** Frames are downscaled before blur analysis — cheap and enough for edges. */
const SHARPNESS_ANALYSIS_WIDTH = 320;

const clamp = (value: number, min: number, max: number) =>
	Math.min(max, Math.max(min, value));

let sharpnessCanvas: HTMLCanvasElement | null = null;
let sharpnessCtx: CanvasRenderingContext2D | null = null;

/** Laplacian variance of the body region — higher means sharper. */
function measureBodySharpness(
	video: HTMLVideoElement,
	box: NormalizedRect,
): number {
	const srcW = video.videoWidth;
	const srcH = video.videoHeight;
	if (srcW <= 0 || srcH <= 0) {
		return 0;
	}

	const scale = SHARPNESS_ANALYSIS_WIDTH / srcW;
	const W = SHARPNESS_ANALYSIS_WIDTH;
	const H = Math.max(1, Math.round(srcH * scale));

	if (!sharpnessCanvas) {
		sharpnessCanvas = document.createElement("canvas");
		sharpnessCtx = sharpnessCanvas.getContext("2d", {
			willReadFrequently: true,
		});
	}
	const canvas = sharpnessCanvas;
	const ctx = sharpnessCtx;
	if (!ctx) {
		return 0;
	}
	if (canvas.width !== W || canvas.height !== H) {
		canvas.width = W;
		canvas.height = H;
	}
	ctx.drawImage(video, 0, 0, W, H);

	const x0 = clamp(Math.round(box.x * W) + 1, 1, W - 2);
	const y0 = clamp(Math.round(box.y * H) + 1, 1, H - 2);
	const x1 = clamp(Math.round((box.x + box.width) * W) - 1, 1, W - 2);
	const y1 = clamp(Math.round((box.y + box.height) * H) - 1, 1, H - 2);
	if (x1 <= x0 || y1 <= y0) {
		return 0;
	}

	const { data } = ctx.getImageData(0, 0, W, H);
	const gray = new Float32Array(W * H);
	for (let i = 0, p = 0; i < data.length; i += 4, p++) {
		gray[p] = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
	}

	let count = 0;
	let lapSum = 0;
	let lapSqSum = 0;
	for (let y = y0; y <= y1; y++) {
		for (let x = x0; x <= x1; x++) {
			const i = y * W + x;
			const lap =
				4 * gray[i] -
				gray[i - 1] -
				gray[i + 1] -
				gray[i - W] -
				gray[i + W];
			lapSum += lap;
			lapSqSum += lap * lap;
			count++;
		}
	}
	return count ? lapSqSum / count - (lapSum / count) ** 2 : 0;
}

/**
 * Centred tall guide the candidate lines their body up with.
 * `aspectRatio` is visual height/width (portrait > 1). Width/height are
 * fractions of frame width/height, so height accounts for frameAspect.
 */
export function bodyGuideRect(
	frameWidth: number,
	frameHeight: number,
	config: BodyCaptureConfig,
): NormalizedRect {
	const frameAspect = frameWidth / Math.max(frameHeight, 1);
	let width = config.guideWidthRatio;
	let height = width * frameAspect * config.aspectRatio;
	if (height > 0.92) {
		height = 0.92;
		width = height / (frameAspect * config.aspectRatio);
	}
	return { x: (1 - width) / 2, y: (1 - height) / 2, width, height };
}

function landmarkVisible(
	landmark: NormalizedLandmark | undefined,
	minVisibility: number,
): landmark is NormalizedLandmark {
	if (!landmark) {
		return false;
	}
	const visibility =
		typeof landmark.visibility === "number" ? landmark.visibility : 1;
	return visibility >= minVisibility;
}

function landmarksBox(points: NormalizedLandmark[]): NormalizedRect {
	let minX = 1;
	let minY = 1;
	let maxX = 0;
	let maxY = 0;
	for (const point of points) {
		minX = Math.min(minX, point.x);
		minY = Math.min(minY, point.y);
		maxX = Math.max(maxX, point.x);
		maxY = Math.max(maxY, point.y);
	}
	return {
		x: clamp(minX, 0, 1),
		y: clamp(minY, 0, 1),
		width: clamp(maxX - minX, 0, 1),
		height: clamp(maxY - minY, 0, 1),
	};
}

/** Evaluate whether a MediaPipe pose result is well framed for body capture. */
export function evaluateBodyFraming(
	result: PoseLandmarkerResult,
	frameWidth: number,
	frameHeight: number,
	config: BodyCaptureConfig,
	video?: HTMLVideoElement,
): BodyDetection {
	const poses = result.landmarks;
	if (poses.length === 0) {
		return {
			detected: false,
			bodyFound: false,
			confidence: 0,
			box: null,
			hint: "no_body",
		};
	}
	if (poses.length > 1) {
		return {
			detected: false,
			bodyFound: false,
			confidence: 0,
			box: null,
			hint: "multiple_people",
		};
	}

	const landmarks = poses[0];
	if (!landmarks?.length) {
		return {
			detected: false,
			bodyFound: false,
			confidence: 0,
			box: null,
			hint: "no_body",
		};
	}

	const nose = landmarks[NOSE];
	const leftShoulder = landmarks[LEFT_SHOULDER];
	const rightShoulder = landmarks[RIGHT_SHOULDER];
	const leftHip = landmarks[LEFT_HIP];
	const rightHip = landmarks[RIGHT_HIP];
	const leftKnee = landmarks[LEFT_KNEE];
	const rightKnee = landmarks[RIGHT_KNEE];
	const leftAnkle = landmarks[LEFT_ANKLE];
	const rightAnkle = landmarks[RIGHT_ANKLE];

	const core: NormalizedLandmark[] = [];
	for (const point of [
		nose,
		leftShoulder,
		rightShoulder,
		leftHip,
		rightHip,
	]) {
		if (landmarkVisible(point, config.minVisibility)) {
			core.push(point);
		}
	}

	// Need nose + shoulders + hips for a usable body frame.
	const noseOk = landmarkVisible(nose, config.minVisibility);
	const shouldersOk =
		landmarkVisible(leftShoulder, config.minVisibility) &&
		landmarkVisible(rightShoulder, config.minVisibility);
	const hipsOk =
		landmarkVisible(leftHip, config.minVisibility) &&
		landmarkVisible(rightHip, config.minVisibility);

	if (!noseOk || !shouldersOk || !hipsOk || core.length < 5) {
		return {
			detected: false,
			bodyFound: false,
			confidence: 0,
			box: null,
			hint: "no_body",
		};
	}

	// Face close-ups often invent shoulder/hip points; knees/ankles stay missing.
	const lowerLimbOk =
		landmarkVisible(leftKnee, config.minVisibility) ||
		landmarkVisible(rightKnee, config.minVisibility) ||
		landmarkVisible(leftAnkle, config.minVisibility) ||
		landmarkVisible(rightAnkle, config.minVisibility);
	if (!lowerLimbOk) {
		return {
			detected: false,
			bodyFound: true,
			confidence: 0,
			box: null,
			hint: "move_back",
		};
	}

	const shoulderMidY = (leftShoulder.y + rightShoulder.y) / 2;
	const hipMidY = (leftHip.y + rightHip.y) / 2;
	const shoulderWidth = Math.abs(leftShoulder.x - rightShoulder.x);
	const torsoSpan = hipMidY - nose.y;

	if (!(nose.y < shoulderMidY && shoulderMidY < hipMidY)) {
		return {
			detected: false,
			bodyFound: false,
			confidence: 0,
			box: null,
			hint: "no_body",
		};
	}
	if (
		nose.y > MAX_NOSE_Y ||
		torsoSpan < MIN_TORSO_SPAN ||
		shoulderMidY - nose.y < MIN_HEAD_TO_SHOULDER ||
		hipMidY - shoulderMidY < MIN_SHOULDER_TO_HIP ||
		shoulderWidth < MIN_SHOULDER_WIDTH
	) {
		return {
			detected: false,
			bodyFound: true,
			confidence: 0,
			box: null,
			hint: "move_back",
		};
	}

	const extent = [...core];
	for (const point of [leftKnee, rightKnee, leftAnkle, rightAnkle]) {
		if (landmarkVisible(point, config.minVisibility)) {
			extent.push(point);
		}
	}

	const box = landmarksBox(extent);
	const guide = bodyGuideRect(frameWidth, frameHeight, config);
	const bodyCenterX = box.x + box.width / 2;
	const bodyCenterY = box.y + box.height / 2;
	const guideCenterX = guide.x + guide.width / 2;
	const guideCenterY = guide.y + guide.height / 2;
	const offsetX = Math.abs(bodyCenterX - guideCenterX) / guide.width;
	const offsetY = Math.abs(bodyCenterY - guideCenterY) / guide.height;
	const heightRatio = box.height / guide.height;

	const visibilityScores = core.map((p) =>
		typeof p.visibility === "number" ? p.visibility : 1,
	);
	const confidence = clamp(
		visibilityScores.reduce((a, b) => a + b, 0) / visibilityScores.length,
		0,
		1,
	);

	let hint: BodyCaptureHint = "hold_steady";
	if (heightRatio < config.minBodyHeightRatio) {
		hint = "move_closer";
	} else if (heightRatio > config.maxBodyHeightRatio) {
		hint = "move_back";
	} else if (
		offsetX > config.centerTolerance ||
		offsetY > config.centerTolerance
	) {
		hint = "center";
	} else if (video) {
		const sharpness = measureBodySharpness(video, box);
		if (sharpness < config.minSharpness) {
			hint = "blurry";
		}
	}

	return {
		detected: hint === "hold_steady",
		bodyFound: true,
		confidence,
		box,
		hint,
	};
}

export { boxDelta };

function canvasToBlob(canvas: HTMLCanvasElement, quality: number) {
	return new Promise<Blob>((resolve, reject) => {
		canvas.toBlob(
			(blob) =>
				blob
					? resolve(blob)
					: reject(new Error("Unable to encode captured frame")),
			"image/jpeg",
			quality,
		);
	});
}

/** Grabs the current camera frame at full resolution. */
export async function captureBody(
	video: HTMLVideoElement,
	detection: BodyDetection & { box: NormalizedRect },
	config: BodyCaptureConfig,
): Promise<BodyCaptureResult> {
	const frameCanvas = document.createElement("canvas");
	frameCanvas.width = video.videoWidth;
	frameCanvas.height = video.videoHeight;
	const frameCtx = frameCanvas.getContext("2d");
	if (!frameCtx) {
		throw new Error("Unable to create capture canvas");
	}
	frameCtx.drawImage(video, 0, 0, frameCanvas.width, frameCanvas.height);

	const frame = await canvasToBlob(frameCanvas, config.jpegQuality);

	return {
		frame,
		dataUrl: frameCanvas.toDataURL("image/jpeg", config.jpegQuality),
		box: detection.box,
		confidence: detection.confidence,
		timestamp: Date.now(),
	};
}
