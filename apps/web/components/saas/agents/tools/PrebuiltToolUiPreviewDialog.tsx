"use client";

import {
	getPrebuiltCatalogItem,
	type PrebuiltToolKey,
} from "@repo/api/modules/tools/lib/prebuilt-tools";
import { Button } from "@repo/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@repo/ui/dialog";
import {
	InputOTP,
	InputOTPGroup,
	InputOTPSeparator,
	InputOTPSlot,
} from "@repo/ui/input-otp";
import { cn } from "@repo/ui/utils";
import { XIcon } from "lucide-react";
import * as React from "react";
import {
	BodyGuideMask,
	FaceGuideMask,
} from "@/components/saas/agents/proctoring/capture-guide-mask";
import { ConfirmationDialog } from "@/components/saas/agents/session/confirmation-popover";
import { DrawingTestDialog } from "@/components/saas/agents/session/drawing-test-overlay";
import { MemoryTestDialog } from "@/components/saas/agents/session/memory-test-overlay";
import { DEFAULT_DRAWING_PROMPT } from "@/hooks/useDrawingTest";
import {
	DEFAULT_MEMORY_DURATION_SECONDS,
	DEFAULT_MEMORY_TEST_TITLE,
	resolveMemoryStimulusImages,
} from "@/lib/cognition/memory-catalog";
import { bodyGuideRect } from "@/lib/proctoring/bodyCapture";
import { DEFAULT_PROCTORING_CONFIG } from "@/lib/proctoring/config";
import { faceGuideRect } from "@/lib/proctoring/faceCapture";
import { guideRect } from "@/lib/proctoring/idCard";

const DEMO_CONFIRMATION_PROMPT = `Please review your answers below and confirm they are correct:

1. Q: Annual income, premium, and payment term. A: Customer confirmed annual income of seven lakh, premium of fifty thousand, payment term of seven years.
2. Q: Maturity period for the policy. A: Customer confirmed a maturity period of fifteen years.
3. Q: Mode of premium payment. A: Customer confirmed annual mode of premium payment.
4. Q: Nominee name and relationship. A: Customer confirmed nominee as spouse, named Priya Sharma.

I confirm that these answers are true and complete.`;

const DEMO_CONFIRMATION_ACCEPT_LABEL = "I confirm these answers are correct.";

type PrebuiltToolUiPreviewDialogProps = {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	toolKey: PrebuiltToolKey | null;
};

function OtpSlots({ length }: { length: number }) {
	const slots = Array.from({ length }, (_, index) => index);
	const midpoint = Math.ceil(length / 2);

	if (length === 6) {
		return (
			<>
				<InputOTPGroup>
					{slots.slice(0, 3).map((index) => (
						<InputOTPSlot
							key={index}
							className="size-10 text-lg"
							index={index}
						/>
					))}
				</InputOTPGroup>
				<InputOTPSeparator className="opacity-40" />
				<InputOTPGroup>
					{slots.slice(3).map((index) => (
						<InputOTPSlot
							key={index}
							className="size-10 text-lg"
							index={index}
						/>
					))}
				</InputOTPGroup>
			</>
		);
	}

	return (
		<>
			<InputOTPGroup>
				{slots.slice(0, midpoint).map((index) => (
					<InputOTPSlot
						key={index}
						className="size-10 text-lg"
						index={index}
					/>
				))}
			</InputOTPGroup>
			{length > 4 && <InputOTPSeparator className="opacity-40" />}
			{length > 4 && (
				<InputOTPGroup>
					{slots.slice(midpoint).map((index) => (
						<InputOTPSlot
							key={index}
							className="size-10 text-lg"
							index={index}
						/>
					))}
				</InputOTPGroup>
			)}
		</>
	);
}

function CaptureShellPreview({
	title,
	description,
	hint,
	aspectRatio,
	guide,
}: {
	title: string;
	description: string;
	hint: string;
	aspectRatio: string;
	guide: React.ReactNode;
}) {
	return (
		<div className="bg-background border-input/50 relative flex w-full flex-col gap-4 rounded-lg border p-4">
			<div className="pr-2">
				<h3 className="text-lg font-semibold">{title}</h3>
				<p className="text-muted-foreground text-sm">{description}</p>
			</div>
			<div
				className="relative mx-auto w-full max-h-[min(52dvh,420px)] overflow-hidden rounded-md bg-black"
				style={{ aspectRatio }}
			>
				<div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white/80">
					<p className="text-sm">Camera preview</p>
					<p className="text-xs text-white/50">
						Shown live during the session
					</p>
				</div>
				{guide}
			</div>
			<p className="text-muted-foreground text-sm">{hint}</p>
		</div>
	);
}

function FaceCaptureUiPreview() {
	const width = 1280;
	const height = 720;
	const guide = faceGuideRect(
		width,
		height,
		DEFAULT_PROCTORING_CONFIG.faceCapture,
	);

	return (
		<CaptureShellPreview
			title="Verify your face"
			description="Center your face in the oval. Remove glasses and earphones. We capture and submit automatically once you hold still."
			hint="Position your face inside the box"
			aspectRatio={`${width} / ${height}`}
			guide={<FaceGuideMask guide={guide} tone="idle" />}
		/>
	);
}

function IdCaptureUiPreview() {
	const width = 1280;
	const height = 720;
	const guide = guideRect(width, height, DEFAULT_PROCTORING_CONFIG.idCapture);

	return (
		<CaptureShellPreview
			title="Verify your ID"
			description="Hold the front of your government-issued ID up to the camera. It is captured automatically once it is in focus."
			hint="Align your ID inside the frame"
			aspectRatio={`${width} / ${height}`}
			guide={
				<div
					aria-hidden
					className="absolute rounded-[4%] border-2 border-white/80 shadow-[0_0_0_9999px_rgba(0,0,0,0.45)]"
					style={{
						left: `${guide.x * 100}%`,
						top: `${guide.y * 100}%`,
						width: `${guide.width * 100}%`,
						height: `${guide.height * 100}%`,
					}}
				/>
			}
		/>
	);
}

function BodyCaptureUiPreview() {
	const width = 1280;
	const height = 720;
	const guide = bodyGuideRect(
		width,
		height,
		DEFAULT_PROCTORING_CONFIG.bodyCapture,
	);

	return (
		<CaptureShellPreview
			title="Verify your body position"
			description="Stand so your full body lines up with the silhouette. We count down from 3, then capture and submit automatically once you hold still."
			hint="Align your body with the silhouette"
			aspectRatio={`${width} / ${height}`}
			guide={<BodyGuideMask guide={guide} tone="idle" />}
		/>
	);
}

function OtpInputUiPreview({
	title,
	description,
	length = 6,
}: {
	title: string;
	description: string;
	length?: number;
}) {
	const [code, setCode] = React.useState("");

	return (
		<div className="bg-background border-input/50 flex w-full flex-col gap-5 rounded-lg border p-5">
			<div>
				<h3 className="text-lg font-semibold">{title}</h3>
				<p className="text-muted-foreground text-sm">{description}</p>
			</div>
			<div className="flex justify-center">
				<InputOTP
					maxLength={length}
					value={code}
					onChange={setCode}
					autoComplete="one-time-code"
				>
					<OtpSlots length={length} />
				</InputOTP>
			</div>
			<div className="flex items-center gap-2">
				<Button type="button" disabled={code.length !== length}>
					{title.includes("Aadhaar") ? "Verify" : "Submit"}
				</Button>
				{title.includes("Aadhaar") ? (
					<Button type="button" variant="outline">
						Resend
					</Button>
				) : null}
			</div>
		</div>
	);
}

function ConfirmationUiPreview({ onClose }: { onClose: () => void }) {
	const [checked, setChecked] = React.useState(false);

	return (
		<div className="mx-auto w-full max-w-lg">
			<ConfirmationDialog
				embedded
				prompt={DEMO_CONFIRMATION_PROMPT}
				acceptLabel={DEMO_CONFIRMATION_ACCEPT_LABEL}
				checked={checked}
				onCheckedChange={setChecked}
				onAccept={onClose}
				onDecline={onClose}
			/>
		</div>
	);
}

function EmbeddedUiPreview({
	toolKey,
	onClose,
}: {
	toolKey: PrebuiltToolKey;
	onClose: () => void;
}) {
	switch (toolKey) {
		case "face_capture":
			return <FaceCaptureUiPreview />;
		case "id_capture":
			return <IdCaptureUiPreview />;
		case "body_capture":
			return <BodyCaptureUiPreview />;
		case "otp_input":
			return (
				<OtpInputUiPreview
					title="Enter OTP"
					description="Enter the 6-digit code you received via SMS. Check Spam folder if you don't see it."
				/>
			);
		case "aadhaar_otp_input":
			return (
				<OtpInputUiPreview
					title="Verify Aadhaar OTP"
					description="Enter the 6-digit OTP sent to the mobile number linked with Aadhaar ending in 1234."
				/>
			);
		case "record_response":
			return <ConfirmationUiPreview onClose={onClose} />;
		default:
			return null;
	}
}

function usesLiveOverlay(toolKey: PrebuiltToolKey): boolean {
	return toolKey === "memory_test" || toolKey === "drawing_test";
}

function LiveOverlayPreview({
	toolKey,
	onClose,
}: {
	toolKey: PrebuiltToolKey;
	onClose: () => void;
}) {
	const [clearToken, setClearToken] = React.useState(0);
	const [secondsLeft, setSecondsLeft] = React.useState(
		DEFAULT_MEMORY_DURATION_SECONDS,
	);
	const [images] = React.useState(() => resolveMemoryStimulusImages({}));
	const timerRef = React.useRef<ReturnType<typeof setInterval> | null>(null);

	const clearTimer = React.useCallback(() => {
		if (timerRef.current) {
			clearInterval(timerRef.current);
			timerRef.current = null;
		}
	}, []);

	React.useEffect(() => {
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				onClose();
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [onClose]);

	React.useEffect(() => {
		if (toolKey !== "memory_test") {
			return;
		}
		setSecondsLeft(DEFAULT_MEMORY_DURATION_SECONDS);
		clearTimer();
		timerRef.current = setInterval(() => {
			setSecondsLeft((prev) => {
				if (prev <= 1) {
					clearTimer();
					onClose();
					return 0;
				}
				return prev - 1;
			});
		}, 1000);
		return clearTimer;
	}, [clearTimer, onClose, toolKey]);

	if (toolKey === "memory_test") {
		return (
			<MemoryTestDialog
				title={DEFAULT_MEMORY_TEST_TITLE}
				secondsLeft={secondsLeft}
				images={images}
				onReady={onClose}
			/>
		);
	}

	if (toolKey === "drawing_test") {
		return (
			<>
				<DrawingTestDialog
					prompt={DEFAULT_DRAWING_PROMPT}
					clearToken={clearToken}
					onClear={() => setClearToken((value) => value + 1)}
					onSubmit={() => onClose()}
				/>
				<Button
					type="button"
					variant="secondary"
					size="sm"
					className="fixed top-4 right-4 z-[60]"
					onClick={onClose}
				>
					<XIcon className="mr-1.5 size-3.5" />
					Close preview
				</Button>
			</>
		);
	}

	return null;
}

export function PrebuiltToolUiPreviewDialog({
	open,
	onOpenChange,
	toolKey,
}: PrebuiltToolUiPreviewDialogProps) {
	const catalog = toolKey ? getPrebuiltCatalogItem(toolKey) : null;
	const liveOverlay = toolKey != null && usesLiveOverlay(toolKey);

	if (!open || !toolKey || !catalog) {
		return null;
	}

	if (liveOverlay) {
		return (
			<LiveOverlayPreview
				toolKey={toolKey}
				onClose={() => onOpenChange(false)}
			/>
		);
	}

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent
				className={cn(
					"max-h-[min(90dvh,52rem)] max-w-2xl overflow-y-auto p-0 sm:rounded-lg",
					(toolKey === "face_capture" ||
						toolKey === "id_capture" ||
						toolKey === "body_capture") &&
						"max-w-3xl",
					toolKey === "record_response" && "max-w-xl",
				)}
			>
				<DialogHeader className="border-b px-6 pt-6 pb-4 pr-12">
					<DialogTitle>UI preview — {catalog.label}</DialogTitle>
					<DialogDescription>
						{toolKey === "face_capture" ||
						toolKey === "id_capture" ||
						toolKey === "body_capture"
							? "Session popup candidates see when this tool runs. Camera feeds stay inactive in this preview."
							: toolKey === "record_response"
								? "Confirmation popup for declarations or reviewing saved answers before upload."
								: "Session popup candidates see when this tool runs."}
					</DialogDescription>
				</DialogHeader>
				<div className="px-6 py-5">
					<EmbeddedUiPreview
						toolKey={toolKey}
						onClose={() => onOpenChange(false)}
					/>
				</div>
			</DialogContent>
		</Dialog>
	);
}
