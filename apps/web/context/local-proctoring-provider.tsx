"use client";

import {
	createLocalVideoTrack,
	type LocalVideoTrack,
	Track,
} from "livekit-client";
import {
	type ReactNode,
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import { toast } from "sonner";
import { BodyCaptureOverlay } from "@/components/saas/agents/proctoring/body-capture-overlay";
import { FaceCaptureOverlay } from "@/components/saas/agents/proctoring/face-capture-overlay";
import { IdCaptureOverlay } from "@/components/saas/agents/proctoring/id-capture-overlay";
import { ProctoringContext } from "@/context/proctoring-provider";
import { useProctoringEngine } from "@/hooks/useProctoring";
import type { BodyCaptureResult } from "@/lib/proctoring/bodyCapture";
import type { ProctoringConfigOverrides } from "@/lib/proctoring/config";
import type { FaceCaptureResult } from "@/lib/proctoring/faceCapture";
import type { IdCaptureResult } from "@/lib/proctoring/idCard";

function silentCheckOverrides(): ProctoringConfigOverrides {
	return {
		checks: {
			multiplePeople: { action: "silent" },
			additionalDevice: { action: "silent" },
			facePresent: { action: "silent" },
			gaze: { action: "silent" },
		},
	};
}

function stopLocalTrack(track: LocalVideoTrack | undefined) {
	if (!track) {
		return;
	}
	try {
		track.stop();
	} catch {
		// already stopped
	}
	const media = track.mediaStreamTrack;
	if (media && media.readyState !== "ended") {
		media.stop();
	}
}

function cameraErrorMessage(error: unknown) {
	if (!(error instanceof Error)) {
		return "Could not enable camera";
	}
	const name = "name" in error ? String(error.name) : "";
	if (name === "NotAllowedError" || name === "PermissionDeniedError") {
		return "Camera permission denied. Allow camera access and try again.";
	}
	if (name === "NotFoundError" || name === "DevicesNotFoundError") {
		return "No camera was found on this device.";
	}
	if (name === "NotReadableError" || name === "TrackStartError") {
		return "Camera is already in use by another app.";
	}
	if (name === "OverconstrainedError") {
		return "No camera matched the requested settings.";
	}
	return error.message || "Could not enable camera";
}

async function openLocalCamera(): Promise<LocalVideoTrack> {
	if (
		typeof navigator === "undefined" ||
		!navigator.mediaDevices?.getUserMedia
	) {
		throw new Error("Camera is not available in this browser");
	}

	// Prefer LiveKit's helper (handles constraints/fallbacks). If that fails
	// with OverconstrainedError, retry with the browser default camera.
	try {
		const local = await createLocalVideoTrack({
			facingMode: "user",
			resolution: { width: 1280, height: 720 },
		});
		local.source = Track.Source.Camera;
		return local;
	} catch (error) {
		const name =
			error instanceof Error && "name" in error ? String(error.name) : "";
		if (name !== "OverconstrainedError" && name !== "NotFoundError") {
			throw error;
		}
		const local = await createLocalVideoTrack();
		local.source = Track.Source.Camera;
		return local;
	}
}

interface LocalProctoringProviderProps {
	enabled?: boolean;
	proactiveResponse?: boolean;
	idVerification?: boolean;
	faceVerification?: boolean;
	bodyVerification?: boolean;
	config?: ProctoringConfigOverrides;
	onIdCapture?: (result: IdCaptureResult) => Promise<unknown> | unknown;
	onFaceCapture?: (result: FaceCaptureResult) => Promise<unknown> | unknown;
	onBodyCapture?: (result: BodyCaptureResult) => Promise<unknown> | unknown;
	children: ReactNode;
}

/**
 * Proctoring / capture without a LiveKit session: opens the camera via
 * getUserMedia and runs MediaPipe + playground Gemini accessory checks locally.
 */
export function LocalProctoringProvider({
	enabled = false,
	proactiveResponse = true,
	idVerification = false,
	faceVerification = false,
	bodyVerification = false,
	config,
	onIdCapture,
	onFaceCapture,
	onBodyCapture,
	children,
}: LocalProctoringProviderProps) {
	const [videoTrack, setVideoTrack] = useState<LocalVideoTrack | undefined>();
	const [cameraEnabled, setCameraEnabled] = useState(false);
	const videoTrackRef = useRef<LocalVideoTrack | undefined>(undefined);
	const startInFlightRef = useRef<Promise<void> | null>(null);

	const adoptTrack = useCallback((local: LocalVideoTrack) => {
		stopLocalTrack(videoTrackRef.current);
		videoTrackRef.current = local;
		setVideoTrack(local);
		setCameraEnabled(true);
	}, []);

	const startCamera = useCallback(async () => {
		if (videoTrackRef.current?.mediaStreamTrack?.readyState === "live") {
			setCameraEnabled(true);
			setVideoTrack(videoTrackRef.current);
			return;
		}
		if (startInFlightRef.current) {
			await startInFlightRef.current;
			return;
		}

		const pending = (async () => {
			try {
				const local = await openLocalCamera();
				adoptTrack(local);
			} catch (error) {
				setCameraEnabled(false);
				setVideoTrack(undefined);
				toast.error(cameraErrorMessage(error));
				throw error;
			} finally {
				startInFlightRef.current = null;
			}
		})();
		startInFlightRef.current = pending;
		await pending;
	}, [adoptTrack]);

	// Do not auto-request getUserMedia on mount. Face Matching and other
	// upload-only sections share this provider; camera starts only when the
	// user clicks Enable camera on a capture section.
	useEffect(() => {
		return () => {
			stopLocalTrack(videoTrackRef.current);
			videoTrackRef.current = undefined;
		};
	}, []);

	const mergedConfig = useMemo<ProctoringConfigOverrides | undefined>(() => {
		if (proactiveResponse) {
			return config;
		}
		const silent = silentCheckOverrides();
		if (!config) {
			return silent;
		}
		return {
			...config,
			...silent,
			checks: {
				...config.checks,
				...silent.checks,
				multiplePeople: {
					...config.checks?.multiplePeople,
					...silent.checks?.multiplePeople,
				},
				additionalDevice: {
					...config.checks?.additionalDevice,
					...silent.checks?.additionalDevice,
				},
				facePresent: {
					...config.checks?.facePresent,
					...silent.checks?.facePresent,
				},
				gaze: {
					...config.checks?.gaze,
					...silent.checks?.gaze,
				},
			},
		};
	}, [config, proactiveResponse]);

	const proctoring = useProctoringEngine({
		proctoringEnabled: enabled && cameraEnabled,
		idVerification,
		faceVerification,
		bodyVerification,
		config: mergedConfig,
		playgroundAccessoryCheck: true,
		videoTrack,
		isCameraEnabled: cameraEnabled,
		room: null,
		agentState: "listening",
		enableCamera: startCamera,
		onIdCapture,
		onFaceCapture,
		onBodyCapture,
	});

	return (
		<ProctoringContext.Provider value={proctoring}>
			{children}
			<IdCaptureOverlay />
			<FaceCaptureOverlay />
			<BodyCaptureOverlay />
		</ProctoringContext.Provider>
	);
}
