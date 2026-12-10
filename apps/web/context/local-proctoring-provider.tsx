"use client";

import { LocalVideoTrack, Track } from "livekit-client";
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

async function openLocalCamera(): Promise<LocalVideoTrack> {
	if (
		typeof navigator === "undefined" ||
		!navigator.mediaDevices?.getUserMedia
	) {
		throw new Error("Camera is not available in this browser");
	}
	const stream = await navigator.mediaDevices.getUserMedia({
		video: {
			facingMode: "user",
			width: { ideal: 1280 },
			height: { ideal: 720 },
		},
		audio: false,
	});
	const mediaTrack = stream.getVideoTracks()[0];
	if (!mediaTrack) {
		for (const track of stream.getTracks()) {
			track.stop();
		}
		throw new Error("No video track from camera");
	}
	const deviceId = mediaTrack.getSettings().deviceId;
	const local = new LocalVideoTrack(
		mediaTrack,
		deviceId ? { deviceId } : mediaTrack.getConstraints(),
		false,
	);
	local.source = Track.Source.Camera;
	return local;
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

	const adoptTrack = useCallback((local: LocalVideoTrack) => {
		stopLocalTrack(videoTrackRef.current);
		videoTrackRef.current = local;
		setVideoTrack(local);
		setCameraEnabled(true);
	}, []);

	const startCamera = useCallback(async () => {
		try {
			const local = await openLocalCamera();
			adoptTrack(local);
		} catch (error) {
			setCameraEnabled(false);
			toast.error(
				error instanceof Error
					? error.message
					: "Could not enable camera",
			);
		}
	}, [adoptTrack]);

	useEffect(() => {
		let cancelled = false;
		void (async () => {
			try {
				const local = await openLocalCamera();
				if (cancelled) {
					stopLocalTrack(local);
					return;
				}
				adoptTrack(local);
			} catch (error) {
				if (!cancelled) {
					setCameraEnabled(false);
					toast.error(
						error instanceof Error
							? error.message
							: "Could not enable camera",
					);
				}
			}
		})();
		return () => {
			cancelled = true;
			stopLocalTrack(videoTrackRef.current);
			videoTrackRef.current = undefined;
		};
	}, [adoptTrack]);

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
