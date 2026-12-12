"use client";

import { ConfigureSectionToggle } from "@/components/saas/agents/configure/ConfigureSectionToggle";
import { PostProcessingSectionsEditor } from "@/components/saas/agents/configure/PostProcessingSectionsEditor";
import type { AgentConfigDocument } from "@/lib/agent-config";

type PostProcessingSectionProps = {
	config: AgentConfigDocument;
	onConfigChange: (patch: Partial<AgentConfigDocument>) => void;
};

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
				onCheckedChange={(enabled) =>
					onConfigChange({
						session_modalities: {
							...config.session_modalities,
							post_processing: {
								...postProcessing,
								enabled,
							},
						},
					})
				}
			>
				<div className="space-y-4">
					<PostProcessingSectionsEditor
						value={postProcessing}
						onChange={(post_processing) =>
							onConfigChange({
								session_modalities: {
									...config.session_modalities,
									post_processing,
								},
							})
						}
						agentConfig={config}
					/>
				</div>
			</ConfigureSectionToggle>
		</div>
	);
}
