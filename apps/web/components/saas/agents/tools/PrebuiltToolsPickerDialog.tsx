"use client";

import {
	PREBUILT_TOOL_CATALOG,
	type PrebuiltToolKey,
	type PrebuiltToolsConfig,
} from "@repo/api/modules/tools/lib/prebuilt-tools";
import { Button } from "@repo/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@repo/ui/dialog";
import { cn } from "@repo/ui/utils";
import type { OutputFeatureKey } from "@repo/utils";
import * as React from "react";
import { FeatureOutputHint } from "@/components/saas/agents/configure/FeatureOutputHint";

type PrebuiltToolsPickerDialogProps = {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	prebuiltTools: PrebuiltToolsConfig;
	onToggle: (key: PrebuiltToolKey, enabled: boolean) => void;
};

export function PrebuiltToolsPickerDialog({
	open,
	onOpenChange,
	prebuiltTools,
	onToggle,
}: PrebuiltToolsPickerDialogProps) {
	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="max-w-lg">
				<DialogHeader>
					<DialogTitle>Add prebuilt tools</DialogTitle>
					<DialogDescription>
						Each tool includes the agent trigger script and
						auto-enables the matching session UI overlay.
					</DialogDescription>
				</DialogHeader>
				<div className="max-h-[60vh] space-y-2 overflow-y-auto py-2">
					{PREBUILT_TOOL_CATALOG.map((item) => {
						const enabled =
							prebuiltTools[item.key]?.enabled === true;
						return (
							<div
								key={item.key}
								className={cn(
									"flex w-full items-start justify-between gap-3 rounded-lg border px-3 py-2.5 transition-colors",
									enabled
										? "border-primary bg-primary/5"
										: "border-border/80 bg-background hover:bg-muted/40",
								)}
							>
								<div className="flex min-w-0 flex-1 items-start gap-1.5">
									<button
										type="button"
										onClick={() =>
											onToggle(item.key, !enabled)
										}
										className="min-w-0 flex-1 text-left"
									>
										<p className="text-sm font-medium">
											{item.label}
										</p>
										<p className="text-xs text-muted-foreground">
											{item.summary}
										</p>
									</button>
									<div className="pt-0.5">
										<FeatureOutputHint
											label={item.label}
											description={item.summary}
											feature={
												item.featureOutput as
													| OutputFeatureKey
													| undefined
											}
										/>
									</div>
								</div>
								<button
									type="button"
									onClick={() => onToggle(item.key, !enabled)}
									className={cn(
										"shrink-0 rounded-full px-2.5 py-1 text-xs font-medium",
										enabled
											? "bg-primary text-primary-foreground"
											: "bg-muted text-muted-foreground",
									)}
								>
									{enabled ? "Enabled" : "Add"}
								</button>
							</div>
						);
					})}
				</div>
				<DialogFooter>
					<Button
						type="button"
						variant="outline"
						onClick={() => onOpenChange(false)}
					>
						Done
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
