"use client";

import { useConnectionState } from "@livekit/components-react";
import { ConnectionState } from "livekit-client";
import { createContext, type ReactNode, useContext } from "react";
import { AadhaarOtpInputPopover } from "@/components/saas/agents/session/aadhaar-otp-input-popover";
import { ConfirmationPopover } from "@/components/saas/agents/session/confirmation-popover";
import { DrawingTestOverlay } from "@/components/saas/agents/session/drawing-test-overlay";
import { MemoryTestOverlay } from "@/components/saas/agents/session/memory-test-overlay";
import { OtpInputPopover } from "@/components/saas/agents/session/otp-input-popover";
import {
	type AadhaarOtpInputState,
	useAadhaarOtpInput,
} from "@/hooks/useAadhaarOtpInput";
import {
	type ConfirmationInputState,
	useConfirmationInput,
} from "@/hooks/useConfirmationInput";
import { type DrawingTestState, useDrawingTest } from "@/hooks/useDrawingTest";
import { type MemoryTestState, useMemoryTest } from "@/hooks/useMemoryTest";
import { type OtpInputState, useOtpInput } from "@/hooks/useOtpInput";

export type SessionInteractionContextValue = {
	otp: OtpInputState;
	aadhaarOtp: AadhaarOtpInputState;
	confirmation: ConfirmationInputState;
	memoryTest: MemoryTestState;
	drawingTest: DrawingTestState;
};

const SessionInteractionContext =
	createContext<SessionInteractionContextValue | null>(null);

/** `null` outside a `SessionInteractionProvider`. */
export function useSessionInteractionContext() {
	return useContext(SessionInteractionContext);
}

interface SessionInteractionProviderProps {
	otpInputEnabled?: boolean;
	aadhaarOtpInputEnabled?: boolean;
	confirmationInputEnabled?: boolean;
	memoryTestEnabled?: boolean;
	drawingTestEnabled?: boolean;
	sessionId?: string | null;
	participantToken?: string | null;
	children: ReactNode;
}

/**
 * Hosts session UI overlays that are opened by agent RPCs but are not part of
 * proctoring (OTP input, Aadhaar OKYC OTP, answer confirmation, cognition tests).
 */
export function SessionInteractionProvider({
	otpInputEnabled = false,
	aadhaarOtpInputEnabled = false,
	confirmationInputEnabled = false,
	memoryTestEnabled = false,
	drawingTestEnabled = false,
	sessionId = null,
	participantToken = null,
	children,
}: SessionInteractionProviderProps) {
	const connectionState = useConnectionState();
	const isConnected = connectionState === ConnectionState.Connected;
	const otpEnabled = otpInputEnabled && isConnected;
	const aadhaarEnabled = aadhaarOtpInputEnabled && isConnected;
	const confirmationEnabled = confirmationInputEnabled && isConnected;
	const memoryEnabled = memoryTestEnabled && isConnected;
	const drawingEnabled = drawingTestEnabled && isConnected;
	const otp = useOtpInput({ enabled: otpEnabled });
	const aadhaarOtp = useAadhaarOtpInput({
		enabled: aadhaarEnabled,
		sessionId,
		participantToken,
	});
	const confirmation = useConfirmationInput({
		enabled: confirmationEnabled,
	});
	const memoryTest = useMemoryTest({
		enabled: memoryEnabled,
		sessionId,
		participantToken,
	});
	const drawingTest = useDrawingTest({
		enabled: drawingEnabled,
		sessionId,
		participantToken,
	});

	return (
		<SessionInteractionContext.Provider
			value={{ otp, aadhaarOtp, confirmation, memoryTest, drawingTest }}
		>
			{children}
			<OtpInputPopover />
			<AadhaarOtpInputPopover />
			<ConfirmationPopover />
			<MemoryTestOverlay />
			<DrawingTestOverlay />
		</SessionInteractionContext.Provider>
	);
}
