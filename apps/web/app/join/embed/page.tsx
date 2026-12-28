"use client";

import { LiveKitRoom } from "@livekit/components-react";
import { Spinner } from "@repo/ui/spinner";
import { orpc } from "@shared/lib/orpc-query-utils";
import { orpcClient } from "@shared/lib/orpc-client";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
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
import { parseJoinRoomLink } from "@/lib/parse-join-room-link";
import {
	DISABLED_PREVIEW_AVATAR,
	resolvePreviewAvatar,
} from "@/lib/preview-avatar";
import { uploadBodyCaptureFiles } from "@/lib/proctoring/upload-body-capture";
import { uploadFaceCaptureFiles } from "@/lib/proctoring/upload-face-capture";
import { uploadIdCaptureFiles } from "@/lib/proctoring/upload-id-capture";
import { withLocationMetadata } from "@/lib/session-location";
import {
	DEFAULT_SESSION_MODALITIES,
	hasCameraSessionFeatures,
	isTrackMandatory,
	normalizeSessionModalities,
} from "@/lib/session-modalities";

type EmbedConfigMessage = {
	type: "voiceai-embed-config";
	metadata?: Record<string, unknown>;
	name?: string;
	externalId?: string;
	sessionId?: string;
	participantName?: string;
	ui?: { theme?: "light" | "dark" };
};

type JoinCredentials = {
	sessionId: string;
	participantToken: string;
	serverUrl: string;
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

export default function JoinEmbedLobbyPage() {
	return (
		<Suspense fallback={<JoinLoading />}>
			<JoinEmbedLobbyPageContent />
		</Suspense>
	);
}

function JoinEmbedLobbyPageContent() {
	const searchParams = useSearchParams();
	const embedToken = searchParams.get("token")?.trim() || "";
	const agentId = searchParams.get("agentId")?.trim() || "";
	const theme = searchParams.get("theme")?.trim() || "";

	const [embedConfig, setEmbedConfig] = useState<EmbedConfigMessage | null>(
		null,
	);
	const [parentOrigin, setParentOrigin] = useState<string | undefined>();
	const [hostGate, setHostGate] = useState<
		"idle" | "checking" | "allowed" | "denied" | "error"
	>("checking");
	const [credentials, setCredentials] = useState<JoinCredentials | null>(
		null,
	);
	const [joinUi, setJoinUi] = useState<Awaited<
		ReturnType<typeof orpcClient.sessions.getJoinSessionUi>
	> | null>(null);
	const [joinMedia, setJoinMedia] =
		useState<SessionPrejoinMediaSelection | null>(null);
	const [connected, setConnected] = useState(false);
	const [joinStarting, setJoinStarting] = useState(false);

	const embedAgentQuery = useQuery(
		orpc.sessions.getEmbedAgent.queryOptions({
			input: { token: embedToken },
			enabled: Boolean(embedToken),
		}),
	);

	useEffect(() => {
		const root = document.documentElement;
		const { body } = document;
		root.style.height = "100%";
		root.style.overflow = "hidden";
		body.style.height = "100%";
		body.style.minHeight = "0";
		body.style.overflow = "hidden";
		body.style.margin = "0";
		return () => {
			root.style.removeProperty("height");
			root.style.removeProperty("overflow");
			body.style.removeProperty("height");
			body.style.removeProperty("min-height");
			body.style.removeProperty("overflow");
			body.style.removeProperty("margin");
		};
	}, []);

	useEffect(() => {
		function onMessage(event: MessageEvent) {
			if (event.source !== window.parent) {
				return;
			}
			const data = event.data as { type?: string } | null;
			if (data?.type === "voiceai-embed-parent") {
				if (event.origin && event.origin !== "null") {
					setParentOrigin(event.origin);
				}
				return;
			}
			if (data?.type === "voiceai-embed-config") {
				setEmbedConfig(data as EmbedConfigMessage);
				if (event.origin && event.origin !== "null") {
					setParentOrigin(event.origin);
				}
			}
		}
		window.addEventListener("message", onMessage);
		// Ask for the config in case this page loaded after the parent stopped sending it.
		window.parent.postMessage({ type: "voiceai-embed-ready" }, "*");
		return () => window.removeEventListener("message", onMessage);
	}, []);

	useEffect(() => {
		if (!embedToken) {
			setHostGate("error");
			return;
		}
		let cancelled = false;
		const timer = window.setTimeout(() => {
			if (!cancelled) {
				void verifyHost(parentOrigin);
			}
		}, 2000);
		if (parentOrigin) {
			window.clearTimeout(timer);
			void verifyHost(parentOrigin);
		}
		async function verifyHost(origin: string | undefined) {
			setHostGate("checking");
			try {
				const result = await orpcClient.sessions.checkEmbedHost({
					token: embedToken,
					parentOrigin: origin,
				});
				if (!cancelled) {
					setHostGate(result.allowed ? "allowed" : "denied");
				}
			} catch {
				if (!cancelled) {
					setHostGate("error");
				}
			}
		}
		return () => {
			cancelled = true;
			window.clearTimeout(timer);
		};
	}, [embedToken, parentOrigin]);

	const agentMatches = embedAgentQuery.data?.agent.id === agentId;
	const previewAvatar = useMemo(
		() =>
			embedAgentQuery.data && agentMatches
				? resolvePreviewAvatar({
						enabled: embedAgentQuery.data.agent.avatarEnabled,
						provider_id: embedAgentQuery.data.agent.avatarProvider,
						external_avatar_id: embedAgentQuery.data.agent.avatarId,
					})
				: DISABLED_PREVIEW_AVATAR,
		[agentMatches, embedAgentQuery.data],
	);
	const sessionModalities = useMemo(
		() =>
			normalizeSessionModalities(
				joinUi?.sessionModalities ??
					embedAgentQuery.data?.agent.sessionModalities ??
					DEFAULT_SESSION_MODALITIES,
			),
		[
			embedAgentQuery.data?.agent.sessionModalities,
			joinUi?.sessionModalities,
		],
	);
	const needsOptiModel =
		previewAvatar.enabled && previewAvatar.provider === "arkit";
	const agentReady =
		embedAgentQuery.isSuccess && agentMatches && hostGate === "allowed";
	const optiModelGate = useOptiModelPrejoinGate({
		enabled: agentReady && needsOptiModel,
		avatarId: previewAvatar.avatarId,
	});
	const audioMandatory = isTrackMandatory(sessionModalities.audio_track);
	const proctoringEnabled = sessionModalities.proctoring.enabled;
	const cameraFeaturesEnabled = hasCameraSessionFeatures(
		sessionModalities.proctoring,
	);
	const videoMandatory =
		isTrackMandatory(sessionModalities.video_track) ||
		cameraFeaturesEnabled;
	const chatMandatory = isTrackMandatory(sessionModalities.chat);
	const themeClass =
		theme === "light"
			? "bg-white text-neutral-900"
			: theme === "dark"
				? "bg-black text-neutral-100"
				: "bg-background";

	if (!embedToken || !agentId) {
		return (
			<JoinMessage
				title="Invalid embed link"
				detail="Missing embed token or agent id."
			/>
		);
	}

	if (embedAgentQuery.isLoading || hostGate === "checking") {
		return <JoinLoading />;
	}

	if (embedAgentQuery.isError || !embedAgentQuery.data) {
		return (
			<JoinMessage
				title="Invalid embed configuration"
				detail="This embed token is not valid."
			/>
		);
	}

	if (!agentMatches) {
		return (
			<JoinMessage
				title="Invalid embed configuration"
				detail="Agent id does not match this embed token."
			/>
		);
	}

	if (!embedAgentQuery.data.embed.available) {
		return (
			<JoinMessage
				title="Agent unavailable"
				detail="This agent is not published yet."
			/>
		);
	}

	if (hostGate === "denied") {
		return (
			<JoinMessage
				title="Domain not allowed"
				detail="This domain is not allowed to embed this agent."
			/>
		);
	}

	if (hostGate === "error") {
		return (
			<JoinMessage
				title="Unable to verify embed"
				detail="We could not verify this embed host. Refresh and try again."
			/>
		);
	}

	if (!connected || !credentials || !joinUi) {
		return (
			<div
				className={`flex h-dvh max-h-dvh w-full flex-col overflow-hidden ${themeClass}`}
			>
				<SessionPrejoinLobby
					title="Join session"
					subtitle="Ready when you are"
					audioMandatory={audioMandatory}
					videoMandatory={videoMandatory}
					locationTracking={
						sessionModalities.location_tracking ?? "disabled"
					}
					showWebMedia
					startLabel="Join session"
					startingLabel="Joining…"
					starting={joinStarting}
					canStart={optiModelGate.canJoin}
					preloadNotice={optiModelGate.preloadNotice}
					stickyMobileCta={false}
					className="min-h-0 flex-1"
					onStart={async (media) => {
						setJoinStarting(true);
						try {
							const init = await orpcClient.sessions.initEmbedV1({
								token: embedToken,
								agentId,
								metadata: withLocationMetadata(
									embedConfig?.metadata ?? {},
									media.location,
								),
								name: embedConfig?.name,
								externalId: embedConfig?.externalId,
								sessionId: embedConfig?.sessionId,
								participantName: embedConfig?.participantName,
								embedParentOrigin: parentOrigin,
								ui: embedConfig?.ui,
							});
							const joinLink =
								"join_room_link" in init &&
								typeof init.join_room_link === "string"
									? init.join_room_link
									: "joinRoomLink" in init &&
											typeof init.joinRoomLink ===
												"string"
										? init.joinRoomLink
										: "";
							if (!joinLink) {
								throw new Error(
									"Server did not return a join link",
								);
							}
							const creds = parseJoinRoomLink(joinLink);
							window.parent.postMessage(
								{
									type: "voiceai-embed-session-started",
									sessionId: creds.sessionId,
								},
								parentOrigin ?? "*",
							);
							const full =
								await orpcClient.sessions.getJoinSessionUi({
									id: creds.sessionId,
									participantToken: creds.participantToken,
									mintAvatarCredentials: true,
								});
							setCredentials(creds);
							setJoinUi(full);
							setJoinMedia(media);
							setConnected(true);
						} catch (error) {
							toast.error(
								error instanceof Error
									? error.message
									: "Could not start session",
							);
							throw error;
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
				id: joinUi.agent.id,
				name: joinUi.agent.name,
			}}
			avatar={previewAvatar}
			serverUrl={credentials.serverUrl}
			sessionId={credentials.sessionId}
			participantToken={credentials.participantToken}
			onParticipantTokenRefresh={() => undefined}
			maxDurationSeconds={joinUi.maxDurationSeconds}
			chatMandatory={chatMandatory}
			proctoringEnabled={proctoringEnabled}
			prefetchedCamera={Boolean(joinMedia?.cameraTrack)}
			embedded
			onEnd={() => {
				releasePrefetchedCameraTrack(joinMedia);
				setConnected(false);
				setJoinMedia(null);
				setCredentials(null);
				setJoinUi(null);
			}}
		/>
	);
	const audio = resolveLiveKitAudioOption(joinMedia);
	const video = resolveLiveKitVideoOption(joinMedia);
	const prefetchedCamera = joinMedia?.cameraTrack;

	return (
		<div
			className={`flex h-dvh max-h-dvh flex-col overflow-hidden ${
				theme === "dark"
					? "bg-black"
					: theme === "light"
						? "bg-white"
						: "bg-background"
			}`}
		>
			<LiveKitRoom
				token={credentials.participantToken}
				serverUrl={credentials.serverUrl}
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
					sessionId={credentials.sessionId}
					participantToken={credentials.participantToken}
				>
					{cameraFeaturesEnabled ? (
						<ProctoringProvider
							enabled={proctoringEnabled}
							proactiveResponse={
								sessionModalities.proctoring.proactive_response
							}
							idVerification={
								sessionModalities.proctoring.id_verification
							}
							faceVerification={
								sessionModalities.proctoring.face_verification
							}
							bodyVerification={
								sessionModalities.proctoring.body_verification
							}
							sessionId={credentials.sessionId}
							participantToken={credentials.participantToken}
							config={{
								bodyCapture: {
									contextIntervalMs:
										(sessionModalities.proctoring
											.body_capture_interval_seconds ??
											5) * 1000,
								},
							}}
							onIdCapture={(result) =>
								uploadIdCaptureFiles({
									sessionId: credentials.sessionId,
									participantToken:
										credentials.participantToken,
									result,
								})
							}
							onFaceCapture={(result) =>
								uploadFaceCaptureFiles({
									sessionId: credentials.sessionId,
									participantToken:
										credentials.participantToken,
									result,
								})
							}
							onBodyCapture={(result) =>
								uploadBodyCaptureFiles({
									sessionId: credentials.sessionId,
									participantToken:
										credentials.participantToken,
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
