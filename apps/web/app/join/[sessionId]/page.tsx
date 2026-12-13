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
import { SessionInteractionProvider } from "@/context/session-interaction-provider";
import { useSpatiusHostRoom } from "@/hooks/useSpatiusHostRoom";
import { DISABLED_PREVIEW_AVATAR } from "@/lib/preview-avatar";
import {
	DEFAULT_SESSION_MODALITIES,
	isTrackMandatory,
	normalizeSessionModalities,
} from "@/lib/session-modalities";

function JoinLoading() {
	return (
		<div className="mx-auto flex min-h-screen w-full max-w-xl items-center justify-center px-6">
			<div className="flex items-center gap-2 text-sm text-muted-foreground">
				<Spinner className="size-4" />
				Loading session…
			</div>
		</div>
	);
}

function JoinMessage({ title, detail }: { title: string; detail: string }) {
	return (
		<div className="mx-auto flex min-h-screen w-full max-w-xl flex-col items-center justify-center gap-2 px-6 text-center">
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
	const [embedGate, setEmbedGate] = useState<
		"idle" | "checking" | "allowed" | "denied" | "error"
	>(isEmbed ? "checking" : "allowed");

	const sessionModalities = useMemo(
		() => normalizeSessionModalities(DEFAULT_SESSION_MODALITIES),
		[],
	);
	const audioMandatory = isTrackMandatory(sessionModalities.audio_track);
	const chatMandatory = isTrackMandatory(sessionModalities.chat);
	const spatiusHost = useSpatiusHostRoom(false);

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

	if (embedGate === "checking") {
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
			<div className={`flex min-h-screen w-full flex-col ${themeClass}`}>
				<SessionPrejoinLobby
					title="Join session"
					subtitle="Ready when you are"
					audioMandatory={audioMandatory}
					videoMandatory={false}
					showWebMedia
					startLabel="Join session"
					startingLabel="Joining…"
					onStart={(media) => {
						setJoinMedia(media);
						setConnected(true);
					}}
				/>
			</div>
		);
	}

	const controls = (
		<PreviewSessionControls
			agent={{
				id: "service-api",
				name: "Agent",
			}}
			avatar={DISABLED_PREVIEW_AVATAR}
			spatialRealAppId={null}
			spatialRealSessionToken={null}
			spatialRealRendererToken={null}
			spatiusAppId={null}
			serverUrl={serverUrl}
			sessionId={sessionId}
			participantToken={participantToken}
			onParticipantTokenRefresh={() => undefined}
			maxDurationSeconds={null}
			chatMandatory={chatMandatory}
			proctoringEnabled={false}
			prefetchedCamera={Boolean(joinMedia?.cameraTrack)}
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

	return (
		<div
			className={`flex h-dvh flex-col overflow-hidden sm:h-auto sm:min-h-dvh ${theme === "dark" ? "bg-black" : theme === "light" ? "bg-white sm:bg-white" : "bg-black sm:bg-background"}`}
		>
			<LiveKitRoom
				token={participantToken}
				serverUrl={serverUrl}
				room={spatiusHost.room}
				connect={spatiusHost.connect}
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
					otpInputEnabled={false}
					aadhaarOtpInputEnabled={false}
					confirmationInputEnabled={false}
					memoryTestEnabled={false}
					drawingTestEnabled={false}
					sessionId={sessionId}
					participantToken={participantToken}
				>
					{controls}
				</SessionInteractionProvider>
			</LiveKitRoom>
		</div>
	);
}
