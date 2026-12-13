"use client";

import { useEffect, useState } from "react";
import { useGsplatAvatarWarmup } from "@/hooks/useGsplatAvatarWarmup";
import { waitForOptiModelWarmupIdle } from "@/lib/gsplat-preload";

/**
 * Prefetch OptiModel on the prejoin lobby and expose whether Join is allowed.
 */
export function useOptiModelPrejoinGate(options: {
	enabled: boolean;
	avatarId: string | null | undefined;
}) {
	const { enabled, avatarId } = options;
	const needsWarmup = enabled && Boolean(avatarId);
	const [state, setState] = useState<"loading" | "ready" | "error">(
		needsWarmup ? "loading" : "ready",
	);

	useGsplatAvatarWarmup({
		enabled: needsWarmup,
		avatarId,
	});

	useEffect(() => {
		if (!needsWarmup || !avatarId) {
			setState("ready");
			return;
		}
		let cancelled = false;
		setState("loading");
		void waitForOptiModelWarmupIdle()
			.then(() => {
				if (!cancelled) {
					setState("ready");
				}
			})
			.catch(() => {
				if (!cancelled) {
					setState("error");
				}
			});
		return () => {
			cancelled = true;
		};
	}, [avatarId, needsWarmup]);

	const notice =
		state === "loading"
			? "Downloading avatar packages…"
			: state === "error"
				? "Could not download avatar packages. Refresh and try again."
				: null;

	return {
		canJoin: state === "ready",
		loading: state === "loading",
		error: state === "error",
		preloadNotice: notice,
	};
}
