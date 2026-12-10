"use client";

import { useConnectionState } from "@livekit/components-react";
import { ConnectionState } from "livekit-client";
import { createContext, type ReactNode, useContext, useMemo } from "react";
import { BodyCaptureOverlay } from "@/components/saas/agents/proctoring/body-capture-overlay";
import { FaceCaptureOverlay } from "@/components/saas/agents/proctoring/face-capture-overlay";
import { IdCaptureOverlay } from "@/components/saas/agents/proctoring/id-capture-overlay";
import { type ProctoringState, useProctoring } from "@/hooks/useProctoring";
import type { BodyCaptureResult } from "@/lib/proctoring/bodyCapture";
import type { ProctoringConfigOverrides } from "@/lib/proctoring/config";
import type { FaceCaptureResult } from "@/lib/proctoring/faceCapture";
import type { IdCaptureResult } from "@/lib/proctoring/idCard";

export const ProctoringContext = createContext<ProctoringState | null>(null);

/** `null` outside a `ProctoringProvider`, so shared components can render without proctoring. */
export function useProctoringContext() {
	return useContext(ProctoringContext);
}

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

interface ProctoringProviderProps {
	/**
	 * Continuous proctoring / violation detection. Independent of ID and face capture.
	 */
	enabled?: boolean;
	proactiveResponse?: boolean;
	/**
	 * Registers ID capture RPC. Works with or without proctoring enabled.
	 */
	idVerification?: boolean;
	/**
	 * Registers face capture RPC. Works with or without proctoring enabled.
	 */
	faceVerification?: boolean;
	/**
	 * Registers body capture RPC. Works with or without proctoring enabled.
	 */
	bodyVerification?: boolean;
	config?: ProctoringConfigOverrides;
	/** Live session id for mid-capture Gemini accessory checks. */
	sessionId?: string | null;
	/** LiveKit participant JWT for mid-capture Gemini accessory checks. */
	participantToken?: string | null;
	/** Demo playground password for Gemini accessory checks without a session. */
	demoCapturePassword?: string | null;
	onIdCapture?: (result: IdCaptureResult) => Promise<unknown> | unknown;
	onFaceCapture?: (result: FaceCaptureResult) => Promise<unknown> | unknown;
	onBodyCapture?: (result: BodyCaptureResult) => Promise<unknown> | unknown;
	children: ReactNode;
}

export function ProctoringProvider({
	enabled = false,
	proactiveResponse = true,
	idVerification = false,
	faceVerification = false,
	bodyVerification = false,
	config,
	sessionId = null,
	participantToken = null,
	demoCapturePassword = null,
	onIdCapture,
	onFaceCapture,
	onBodyCapture,
	children,
}: ProctoringProviderProps) {
	const connectionState = useConnectionState();
	const isConnected = connectionState === ConnectionState.Connected;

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

	const proctoring = useProctoring({
		proctoringEnabled: enabled && isConnected,
		idVerification: idVerification && isConnected,
		faceVerification: faceVerification && isConnected,
		bodyVerification: bodyVerification && isConnected,
		config: mergedConfig,
		sessionId,
		participantToken,
		demoCapturePassword,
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
