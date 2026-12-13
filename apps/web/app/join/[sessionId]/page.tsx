"use client";

import { LiveKitRoom } from "@livekit/components-react";
import { Spinner } from "@repo/ui/spinner";
import { useParams, useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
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

	const [joinMedia, setJoinMedia] =
		useState<SessionPrejoinMediaSelection | null>(null);
	const [connected, setConnected] = useState(false);

	const sessionModalities = useMemo(
		() => normalizeSessionModalities(DEFAULT_SESSION_MODALITIES),
		[],
	);
	const audioMandatory = isTrackMandatory(sessionModalities.audio_track);
	const chatMandatory = isTrackMandatory(sessionModalities.chat);
	const spatiusHost = useSpatiusHostRoom(false);

	const missingCredentials = !sessionId || !participantToken || !serverUrl;

	if (missingCredentials) {
		return (
			<div className="mx-auto flex min-h-screen w-full max-w-xl flex-col items-center justify-center gap-2 px-6 text-center">
				<p className="font-medium text-foreground">Invalid join link</p>
				<p className="text-sm text-muted-foreground">
					This link is missing a session token or LiveKit URL. Start a
					new web session from the Service API.
				</p>
			</div>
		);
	}

	if (!connected) {
		return (
			<div className="flex min-h-screen w-full flex-col bg-background">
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
		<div className="flex h-dvh flex-col overflow-hidden bg-black sm:h-auto sm:min-h-dvh sm:bg-background">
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
