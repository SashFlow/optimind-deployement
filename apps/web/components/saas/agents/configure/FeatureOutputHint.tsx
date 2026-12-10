"use client";

import {
	getFeatureOutputs,
	OUTPUT_KIND_LABELS,
	type OutputFeatureKey,
} from "@repo/utils";
import { VariableTokenBadge } from "@/components/saas/agents/configure/VariableTokenBadge";

/**
 * One-line note under a feature toggle: what the feature saves to the session
 * and the variable post-processing sections use to reference it.
 */
export function FeatureOutputHint({ feature }: { feature: OutputFeatureKey }) {
	const { variables, note } = getFeatureOutputs(feature);
	return (
		<div className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[11px] text-muted-foreground">
			<span className="font-medium">Output:</span>
			{variables.length === 0 ? (
				<span>None</span>
			) : (
				variables.map((variable) => (
					<span
						key={variable.name}
						className="inline-flex items-center gap-1"
						title={variable.description}
					>
						<VariableTokenBadge
							name={variable.name}
							kind="output"
						/>
						<span>{OUTPUT_KIND_LABELS[variable.kind]}</span>
					</span>
				))
			)}
			{note ? <span className="basis-full">{note}</span> : null}
		</div>
	);
}
