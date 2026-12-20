"use client";

import {
	setPrebuiltToolEnabled,
	syncSessionModalitiesFromPrebuiltTools,
} from "@repo/api/modules/tools/lib/prebuilt-tools";
import type { PostProcessingConfig } from "@repo/utils";
import { ConfigureSectionToggle } from "@/components/saas/agents/configure/ConfigureSectionToggle";
import { PostProcessingSectionsEditor } from "@/components/saas/agents/configure/PostProcessingSectionsEditor";
import type { AgentConfigDocument } from "@/lib/agent-config";

type PostProcessingSectionProps = {
	config: AgentConfigDocument;
	onConfigChange: (patch: Partial<AgentConfigDocument>) => void;
};

/**
 * Turning on Liveness / Vitals / background assistance needs matching
 * captures and/or video. Enable those prerequisites when requested.
 */
function applyIdentityCheckPrerequisites(
	config: AgentConfigDocument,
	next: PostProcessingConfig,
	options: {
		enableLivenessDeps: boolean;
		enableVitalsDeps: boolean;
		enableBackgroundAssistanceDeps: boolean;
		enableAuditRecording: boolean;
		enableAuditVideo: boolean;
	},
): Partial<AgentConfigDocument> {
	const {
		enableLivenessDeps,
		enableVitalsDeps,
		enableBackgroundAssistanceDeps,
		enableAuditRecording,
		enableAuditVideo,
	} = options;

	let prebuilt = config.prebuilt_tools ?? {};
	if (enableLivenessDeps) {
		prebuilt = setPrebuiltToolEnabled(prebuilt, "face_capture", true);
	}
	if (enableVitalsDeps) {
		prebuilt = setPrebuiltToolEnabled(prebuilt, "body_capture", true);
	}

	const needsVideo =
		enableLivenessDeps ||
		enableVitalsDeps ||
		enableBackgroundAssistanceDeps ||
		enableAuditVideo;
	const needsRecording = needsVideo || enableAuditRecording;
	const session_modalities = syncSessionModalitiesFromPrebuiltTools(
		{
			...config.session_modalities,
			...(needsVideo ? { video_track: "mandatory" as const } : {}),
			post_processing: next,
		} as unknown as Record<string, unknown>,
		prebuilt,
	) as AgentConfigDocument["session_modalities"];

	return {
		...(enableLivenessDeps || enableVitalsDeps
			? { prebuilt_tools: prebuilt }
			: {}),
		...(needsRecording ? { recording_enabled: true } : {}),
		session_modalities: {
			...session_modalities,
			post_processing: next,
		},
	};
}

export function PostProcessingSection({
	config,
	onConfigChange,
}: PostProcessingSectionProps) {
	const postProcessing = config.session_modalities.post_processing;

	return (
		<div className="rounded-xl border bg-card px-4 py-4 md:px-5">
			<ConfigureSectionToggle
				title="Post Processing"
				description="After a call ends, analyse the session's outputs (transcript, recordings, captures) in sections you define. Each section becomes part of the session report."
				checked={postProcessing.enabled === true}
				onCheckedChange={(enabled) => {
					const next = {
						...postProcessing,
						enabled,
					};
					onConfigChange(
						applyIdentityCheckPrerequisites(config, next, {
							// When Post Processing is turned on, wire captures
							// for Identity checks that are already enabled.
							enableLivenessDeps:
								enabled && next.liveness.enabled,
							enableVitalsDeps: enabled && next.vitals.enabled,
							enableBackgroundAssistanceDeps:
								enabled && next.background_assistance_flag,
							enableAuditRecording: enabled && next.audit.enabled,
							enableAuditVideo:
								enabled &&
								next.audit.enabled &&
								next.audit.mode === "full",
						}),
					);
				}}
			>
				<div className="space-y-4">
					<PostProcessingSectionsEditor
						value={postProcessing}
						onChange={(next) =>
							onConfigChange(
								applyIdentityCheckPrerequisites(config, next, {
									enableLivenessDeps:
										next.liveness.enabled &&
										!postProcessing.liveness.enabled,
									enableVitalsDeps:
										next.vitals.enabled &&
										!postProcessing.vitals.enabled,
									enableBackgroundAssistanceDeps:
										next.background_assistance_flag &&
										!postProcessing.background_assistance_flag,
									enableAuditRecording:
										next.audit.enabled &&
										(!postProcessing.audit.enabled ||
											next.audit.mode !==
												postProcessing.audit.mode),
									enableAuditVideo:
										next.audit.enabled &&
										next.audit.mode === "full" &&
										(!postProcessing.audit.enabled ||
											postProcessing.audit.mode !==
												"full"),
								}),
							)
						}
						agentConfig={config}
					/>
				</div>
			</ConfigureSectionToggle>
		</div>
	);
}
