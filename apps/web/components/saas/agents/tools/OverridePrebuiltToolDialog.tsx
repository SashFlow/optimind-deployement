"use client";

import {
	getPrebuiltCatalogItem,
	type PrebuiltToolEntry,
	type PrebuiltToolKey,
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
import { Input } from "@repo/ui/input";
import { Label } from "@repo/ui/label";
import { Textarea } from "@repo/ui/textarea";
import * as React from "react";

type OverridePrebuiltToolDialogProps = {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	toolKey: PrebuiltToolKey | null;
	entry: PrebuiltToolEntry | null;
	onSave: (override: {
		name: string;
		description: string;
		script: string;
	}) => void;
};

export function OverridePrebuiltToolDialog({
	open,
	onOpenChange,
	toolKey,
	entry,
	onSave,
}: OverridePrebuiltToolDialogProps) {
	const catalog = toolKey ? getPrebuiltCatalogItem(toolKey) : null;
	const [name, setName] = React.useState("");
	const [description, setDescription] = React.useState("");
	const [script, setScript] = React.useState("");

	React.useEffect(() => {
		if (!open || !catalog) {
			return;
		}
		setName(entry?.name?.trim() || catalog.defaultName);
		setDescription(
			entry?.description?.trim() || catalog.defaultDescription,
		);
		setScript(entry?.script?.trim() || catalog.defaultScript);
	}, [open, catalog, entry]);

	function handleReset() {
		if (!catalog) {
			return;
		}
		setName(catalog.defaultName);
		setDescription(catalog.defaultDescription);
		setScript(catalog.defaultScript);
	}

	function handleSubmit(event: React.FormEvent) {
		event.preventDefault();
		if (!catalog || !name.trim() || !script.trim()) {
			return;
		}
		onSave({
			name: name.trim(),
			description: description.trim(),
			script,
		});
		onOpenChange(false);
	}

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="max-w-3xl">
				<form onSubmit={(e) => void handleSubmit(e)}>
					<DialogHeader>
						<DialogTitle>
							Override {catalog?.label ?? "prebuilt tool"}
						</DialogTitle>
						<DialogDescription>
							Customize the LLM-facing name, description, and
							Python trigger script. Session UI still enables
							automatically when the tool is on.
						</DialogDescription>
					</DialogHeader>
					<div className="mt-4 space-y-4">
						<div className="space-y-2">
							<Label htmlFor="prebuilt-tool-name">Name</Label>
							<Input
								id="prebuilt-tool-name"
								value={name}
								onChange={(event) =>
									setName(event.target.value)
								}
								required
							/>
						</div>
						<div className="space-y-2">
							<Label htmlFor="prebuilt-tool-description">
								Description
							</Label>
							<Textarea
								id="prebuilt-tool-description"
								value={description}
								onChange={(event) =>
									setDescription(event.target.value)
								}
								rows={3}
							/>
						</div>
						<div className="space-y-2">
							<Label htmlFor="prebuilt-tool-script">
								Python script
							</Label>
							<Textarea
								id="prebuilt-tool-script"
								value={script}
								onChange={(event) =>
									setScript(event.target.value)
								}
								rows={16}
								className="font-mono text-xs"
								required
							/>
						</div>
					</div>
					<DialogFooter className="mt-6 gap-2 sm:gap-0">
						<Button
							type="button"
							variant="ghost"
							onClick={handleReset}
						>
							Reset to default
						</Button>
						<Button
							type="button"
							variant="outline"
							onClick={() => onOpenChange(false)}
						>
							Cancel
						</Button>
						<Button type="submit">Save override</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
}
