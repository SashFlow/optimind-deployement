"use client";

import { cn } from "@repo/ui/utils";
import type { LocalVideoTrack } from "livekit-client";
import { useEffect, useRef } from "react";

/** Attaches a LiveKit `LocalVideoTrack` to a plain `<video>` (no room required). */
export function ProctoringVideoPreview({
	track,
	className,
	mirrored = false,
}: {
	track: LocalVideoTrack;
	className?: string;
	mirrored?: boolean;
}) {
	const videoRef = useRef<HTMLVideoElement>(null);

	useEffect(() => {
		const video = videoRef.current;
		if (!video) {
			return;
		}
		track.attach(video);
		void video.play().catch(() => {
			// Autoplay can fail until a user gesture; muted + playsInline usually ok.
		});
		return () => {
			track.detach(video);
		};
	}, [track]);

	return (
		<video
			ref={videoRef}
			muted
			playsInline
			autoPlay
			className={cn(mirrored && "scale-x-[-1]", className)}
		/>
	);
}
