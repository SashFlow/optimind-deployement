"use client";

import { LiveKitRoom } from "@livekit/components-react";
import { Spinner } from "@repo/ui/spinner";
import { orpcClient } from "@shared/lib/orpc-client";
import { useParams, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { PreviewSessionControls } from "@/components/saas/agents/preview/PreviewSessionControls";
import { PublishPrefetchedCamera } from "@/components/saas/agents/preview/PublishPrefetchedCamera";
import {
	releasePrefetchedCameraTrack,
	resolveLiveKitAudioOption,
	resolveLiveKitVideoOption,
} from "@/components/saas/agents/preview/livekit-prejoin-media";
import {
	type SessionPrejoinMediaSelection,
	SessionPrejoinLobby,
} from "@/components/saas/agents/preview/SessionPrejoinLobby";
import { ProctoringProvider } from "@/context/proctoring-provider";
import { SessionInteractionProvider } from "@/context/session-interaction-provider";
import { useOptiModelPrejoinGate } from "@/hooks/useOptiModelPrejoinGate";
import {
	DISABLED_PREVIEW_AVATAR,
	resolvePreviewAvatar,
} from "@/lib/preview-avatar";
import { uploadBodyCaptureFiles } from "@/lib/proctoring/upload-body-capture";
import { uploadFaceCaptureFiles } from "@/lib/proctoring/upload-face-capture";
import { uploadIdCaptureFiles } from "@/lib/proctoring/upload-id-capture";
import {
	DEFAULT_SESSION_MODALITIES,
	hasCameraSessionFeatures,
	isTrackMandatory,
	normalizeSessionModalities,
} from "@/lib/session-modalities";

type JoinSessionUi = {
	agent: {
		id: string;
		name: string;
		avatarEnabled: boolean;
		avatarProvider: string | null;
		avatarId: string | null;
	};
	sessionModalities: unknown;
	maxDurationSeconds: number | null;
};

function JoinLoading() {
	return (
		<div className="mx-auto flex h-full min-h-0 w-full max-w-xl items-center justify-center px-6">
			<div className="flex items-center gap-2 text-sm text-muted-foreground">
				<Spinner className="size-4" />
				Loading session…
			</div>
		</div>
	);
}

function JoinMessage({ title, detail }: { title: string; detail: string }) {
	return (
		<div className="mx-auto flex h-full min-h-0 w-full max-w-xl flex-col items-center justify-center gap-2 px-6 text-center">
			<p className="font-medium text-foreground">{title}</p>
			<p className="text-sm text-muted-foreground">{detail}</p>
		</div>
	);
}

export default function JoinSessionPage() {
	return (
		<Suspense fallback={<JoinLoading />}>
			<JoinSessionPageContent />
		</Suspense>
	);
}

function JoinSessionPageContent() {
	const params = useParams<{ sessionId: string }>();
	const searchParams = useSearchParams();
	const sessionId =
		typeof params.sessionId === "string" ? params.sessionId : "";
	const participantToken = searchParams.get("t")?.trim() || "";
	const serverUrl = searchParams.get("u")?.trim() || "";
	const isEmbed = searchParams.get("embed") === "1";
	const theme = searchParams.get("theme")?.trim() || "";

	const [joinMedia, setJoinMedia] =
		useState<SessionPrejoinMediaSelection | null>(null);
	const [connected, setConnected] = useState(false);
	const [joinStarting, setJoinStarting] = useState(false);
	const [joinUi, setJoinUi] = useState<JoinSessionUi | null>(null);
	const [joinUiStatus, setJoinUiStatus] = useState<
		"loading" | "ready" | "error"
	>("loading");
	const [embedGate, setEmbedGate] = useState<
		"idle" | "checking" | "allowed" | "denied" | "error"
	>(isEmbed ? "checking" : "allowed");

	// Lock the iframe document to the viewport so the session UI can fill it.
	useEffect(() => {
		if (!isEmbed) {
			return;
		}
		const root = document.documentElement;
		const { body } = document;
		const prevRoot = root.style.cssText;
		const prevBody = body.style.cssText;
		root.style.height = "100%";
		root.style.overflow = "hidden";
		body.style.height = "100%";
		body.style.minHeight = "0";
		body.style.overflow = "hidden";
		body.style.margin = "0";
		return () => {
			root.style.cssText = prevRoot;
			body.style.cssText = prevBody;
		};
	}, [isEmbed]);

	const sessionModalities = useMemo(
		() =>
			normalizeSessionModalities(
				joinUi?.sessionModalities ?? DEFAULT_SESSION_MODALITIES,
			),
		[joinUi?.sessionModalities],
	);
	const previewAvatar = useMemo(
		() =>
			joinUi
				? resolvePreviewAvatar({
						enabled: joinUi.agent.avatarEnabled,
						provider_id: joinUi.agent.avatarProvider,
						external_avatar_id: joinUi.agent.avatarId,
					})
				: DISABLED_PREVIEW_AVATAR,
		[joinUi],
	);
	const audioMandatory = isTrackMandatory(sessionModalities.audio_track);
	const videoMandatory = isTrackMandatory(sessionModalities.video_track);
	const chatMandatory = isTrackMandatory(sessionModalities.chat);
	const proctoringEnabled = sessionModalities.proctoring.enabled;
	const idVerificationEnabled = sessionModalities.proctoring.id_verification;
	const faceVerificationEnabled =
		sessionModalities.proctoring.face_verification;
	const bodyVerificationEnabled =
		sessionModalities.proctoring.body_verification;
	const bodyCaptureIntervalSeconds =
		sessionModalities.proctoring.body_capture_interval_seconds ?? 5;
	const cameraFeaturesEnabled = hasCameraSessionFeatures(
		sessionModalities.proctoring,
	);
	const needsOptiModel =
		previewAvatar.enabled && previewAvatar.provider === "arkit";
	const optiModelGate = useOptiModelPrejoinGate({
		enabled: joinUiStatus === "ready" && needsOptiModel,
		avatarId: previewAvatar.avatarId,
	});
	useEffect(() => {
		if (!isEmbed) {
			return;
		}
		const html = document.documentElement;
		const body = document.body;
		html.classList.add("h-full", "overflow-hidden");
		body.classList.add("h-full", "min-h-0", "overflow-hidden");
		body.classList.remove("min-h-screen");
		return () => {
			html.classList.remove("h-full", "overflow-hidden");
			body.classList.remove("h-full", "min-h-0", "overflow-hidden");
			body.classList.add("min-h-screen");
		};
	}, [isEmbed]);

	useEffect(() => {
		if (!sessionId || !participantToken) {
			setJoinUiStatus("error");
			return;
		}

		let cancelled = false;
		setJoinUiStatus("loading");

		void (async () => {
			try {
				const result = await orpcClient.sessions.getJoinSessionUi({
					id: sessionId,
					participantToken,
					mintAvatarCredentials: false,
				});
				if (cancelled) {
					return;
				}
				setJoinUi(result);
				setJoinUiStatus("ready");
			} catch {
				if (!cancelled) {
					// Soft-fail: session can still run without avatar / tool UI.
					setJoinUi(null);
					setJoinUiStatus("error");
				}
			}
		})();

		return () => {
			cancelled = true;
		};
	}, [sessionId, participantToken]);

	useEffect(() => {
		if (!isEmbed || !sessionId) {
			return;
		}

		let cancelled = false;
		setEmbedGate("checking");

		function referrerOrigin(): string | undefined {
			try {
				if (!document.referrer) {
					return undefined;
				}
				const origin = new URL(document.referrer).origin;
				// Same-origin referrer is this join page, not the embedding site.
				if (origin === window.location.origin) {
					return undefined;
				}
				return origin;
			} catch {
				return undefined;
			}
		}

		function waitForParentOrigin(): Promise<string | undefined> {
			const fromReferrer = referrerOrigin();
			if (fromReferrer || window.parent === window) {
				return Promise.resolve(fromReferrer);
			}
			return new Promise((resolve) => {
				const timer = window.setTimeout(() => {
					window.removeEventListener("message", onMessage);
					resolve(referrerOrigin());
				}, 2000);
				function onMessage(event: MessageEvent) {
					if (event.source !== window.parent) {
						return;
					}
					const data = event.data as { type?: string } | null;
					if (data?.type !== "voiceai-embed-parent") {
						return;
					}
					if (!event.origin || event.origin === "null") {
						return;
					}
					window.clearTimeout(timer);
					window.removeEventListener("message", onMessage);
					resolve(event.origin);
				}
				window.addEventListener("message", onMessage);
			});
		}

		void (async () => {
			try {
				const parentOrigin = await waitForParentOrigin();
				if (cancelled) {
					return;
				}
				const result = await orpcClient.sessions.checkEmbedFrame({
					sessionId,
					parentOrigin,
				});

				if (cancelled) {
					return;
				}
				setEmbedGate(result.allowed ? "allowed" : "denied");
			} catch {
				if (!cancelled) {
					setEmbedGate("error");
				}
			}
		})();

		return () => {
			cancelled = true;
		};
	}, [isEmbed, sessionId]);

	const themeClass =
		theme === "light"
			? "bg-white text-neutral-900"
			: theme === "dark"
				? "bg-black text-neutral-100"
				: "bg-background";

	const missingCredentials = !sessionId || !participantToken || !serverUrl;

	if (missingCredentials) {
		return (
			<JoinMessage
				title="Invalid join link"
				detail="This link is missing a session token or LiveKit URL. Start a new web session from the Service API or VoiceAI embed."
			/>
		);
	}

	if (embedGate === "checking" || joinUiStatus === "loading") {
		return <JoinLoading />;
	}

	if (embedGate === "denied") {
		return (
			<JoinMessage
				title="Domain not allowed"
				detail="This domain is not allowed to embed this agent."
			/>
		);
	}

	if (embedGate === "error") {
		return (
			<JoinMessage
				title="Unable to verify embed"
				detail="We could not verify whether this site may embed the session. Refresh and try again."
			/>
		);
	}

	if (!connected) {
		return (
			<div
				className={
					isEmbed
						? `flex h-dvh max-h-dvh w-full flex-col overflow-hidden ${themeClass}`
						: `flex min-h-screen w-full flex-col ${themeClass}`
				}
			>
				<SessionPrejoinLobby
					title="Join session"
					subtitle="Ready when you are"
					audioMandatory={audioMandatory}
					videoMandatory={videoMandatory && !isEmbed}
					showWebMedia
					startLabel="Join session"
					startingLabel="Joining…"
					starting={joinStarting}
					canStart={optiModelGate.canJoin}
					preloadNotice={optiModelGate.preloadNotice}
					stickyMobileCta={!isEmbed}
					className={isEmbed ? "min-h-0 flex-1" : undefined}
					onStart={async (media) => {
						setJoinStarting(true);
						try {
							const full =
								await orpcClient.sessions.getJoinSessionUi({
									id: sessionId,
									participantToken,
									mintAvatarCredentials: true,
								});
							setJoinUi(full);
							setJoinMedia(media);
							setConnected(true);
						} finally {
							setJoinStarting(false);
						}
					}}
				/>
			</div>
		);
	}

	const controls = (
		<PreviewSessionControls
			agent={{
				id: joinUi?.agent.id ?? "service-api",
				name: joinUi?.agent.name ?? "Agent",
			}}
			avatar={previewAvatar}
			serverUrl={serverUrl}
			sessionId={sessionId}
			participantToken={participantToken}
			onParticipantTokenRefresh={() => undefined}
			maxDurationSeconds={joinUi?.maxDurationSeconds ?? null}
			chatMandatory={chatMandatory}
			proctoringEnabled={proctoringEnabled}
			prefetchedCamera={Boolean(joinMedia?.cameraTrack)}
			embedded={isEmbed}
			onEnd={() => {
				releasePrefetchedCameraTrack(joinMedia);
				setConnected(false);
				setJoinMedia(null);
			}}
		/>
	);
	const audio = resolveLiveKitAudioOption(joinMedia);
	const video = resolveLiveKitVideoOption(joinMedia);
	const prefetchedCamera = joinMedia?.cameraTrack;

	const shellClass = isEmbed
		? `flex h-dvh max-h-dvh flex-col overflow-hidden ${
				theme === "dark"
					? "bg-black"
					: theme === "light"
						? "bg-white"
						: "bg-background"
			}`
		: `flex h-dvh flex-col overflow-hidden sm:h-auto sm:min-h-dvh ${
				theme === "dark"
					? "bg-black"
					: theme === "light"
						? "bg-white sm:bg-white"
						: "bg-black sm:bg-background"
			}`;

	return (
		<div className={shellClass}>
			<LiveKitRoom
				token={participantToken}
				serverUrl={serverUrl}
				audio={audio}
				video={video}
				className="flex h-full min-h-0 flex-1 flex-col"
			>
				{prefetchedCamera ? (
					<PublishPrefetchedCamera
						track={prefetchedCamera}
						videoDeviceId={joinMedia?.videoDeviceId}
					/>
				) : null}
				<SessionInteractionProvider
					otpInputEnabled={sessionModalities.otp_input.enabled}
					aadhaarOtpInputEnabled={
						sessionModalities.aadhaar_otp_input.enabled
					}
					confirmationInputEnabled={
						sessionModalities.confirmation_input.enabled
					}
					memoryTestEnabled={sessionModalities.memory_test.enabled}
					drawingTestEnabled={sessionModalities.drawing_test.enabled}
					sessionId={sessionId}
					participantToken={participantToken}
				>
					{cameraFeaturesEnabled ? (
						<ProctoringProvider
							enabled={proctoringEnabled}
							proactiveResponse={
								sessionModalities.proctoring.proactive_response
							}
							idVerification={idVerificationEnabled}
							faceVerification={faceVerificationEnabled}
							bodyVerification={bodyVerificationEnabled}
							sessionId={sessionId}
							participantToken={participantToken}
							config={{
								bodyCapture: {
									contextIntervalMs:
										bodyCaptureIntervalSeconds * 1000,
								},
							}}
							onIdCapture={(result) =>
								uploadIdCaptureFiles({
									sessionId,
									participantToken,
									result,
								})
							}
							onFaceCapture={(result) =>
								uploadFaceCaptureFiles({
									sessionId,
									participantToken,
									result,
								})
							}
							onBodyCapture={(result) =>
								uploadBodyCaptureFiles({
									sessionId,
									participantToken,
									result,
								})
							}
						>
							{controls}
						</ProctoringProvider>
					) : (
						controls
					)}
				</SessionInteractionProvider>
			</LiveKitRoom>
		</div>
	);
}
