"use client";

import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "@repo/ui/tooltip";
import {
	getFeatureOutputs,
	OUTPUT_KIND_LABELS,
	type OutputFeatureKey,
} from "@repo/utils";
import { HelpCircleIcon } from "lucide-react";
import { VariableTokenBadge } from "@/components/saas/agents/configure/VariableTokenBadge";

/**
 * Hover ? next to a feature label: optional helper copy and/or output variables.
 */
export function FeatureOutputHint({
	feature,
	description,
	label,
}: {
	feature?: OutputFeatureKey;
	description?: string;
	/** Used for the trigger aria-label. */
	label: string;
}) {
	if (!feature && !description) {
		return null;
	}

	const outputs = feature ? getFeatureOutputs(feature) : null;

	return (
		<TooltipProvider>
			<Tooltip>
				<TooltipTrigger
					type="button"
					className="inline-flex shrink-0 text-muted-foreground/70 hover:text-muted-foreground"
					aria-label={`${label} help`}
				>
					<HelpCircleIcon className="size-2" />
				</TooltipTrigger>
				<TooltipContent
					side="top"
					align="start"
					className="max-w-xs space-y-1 border bg-popover px-3 py-2 text-popover-foreground shadow-md"
				>
					{description ? (
						<p className="text-xs leading-relaxed text-muted-foreground">
							{description}
						</p>
					) : null}
					{outputs ? (
						<div className="space-y-1">
							<div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[11px] text-muted-foreground">
								<span className="font-medium text-foreground">
									Output:
								</span>
								{outputs.variables.length === 0 ? (
									<span>None</span>
								) : (
									outputs.variables.map((variable) => (
										<span
											key={variable.name}
											className="inline-flex items-center gap-1"
											title={variable.description}
										>
											<VariableTokenBadge
												name={variable.name}
												kind="output"
											/>
											<span>
												{
													OUTPUT_KIND_LABELS[
														variable.kind
													]
												}
											</span>
										</span>
									))
								)}
							</div>
							{outputs.note ? (
								<p className="text-[11px] leading-relaxed text-muted-foreground">
									{outputs.note}
								</p>
							) : null}
						</div>
					) : null}
				</TooltipContent>
			</Tooltip>
		</TooltipProvider>
	);
}
