"use client";

import { Button } from "@repo/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@repo/ui/dialog";
import { Input } from "@repo/ui/input";
import { Label } from "@repo/ui/label";
import { Textarea } from "@repo/ui/textarea";
import { cn } from "@repo/ui/utils";
import { PlusIcon, UploadIcon, XIcon } from "lucide-react";
import * as React from "react";

type ResourceCreateDialogProps<TImport = unknown> = {
	title: string;
	description: string;
	nameLabel?: string;
	namePlaceholder: string;
	descriptionLabel?: string;
	descriptionPlaceholder: string;
	submitLabel: string;
	loading?: boolean;
	triggerClassName?: string;
	/** Custom trigger element (e.g. FolderTabsActions button). Defaults to primary Button. */
	trigger?: React.ReactElement;
	onCreate: (
		name: string,
		description: string,
		imported?: TImport,
	) => void | Promise<void>;
	/** Optional JSON/file import used to prefill and recreate a resource. */
	importFile?: {
		label?: string;
		buttonLabel?: string;
		accept?: string;
		hint?: string;
		submitLabel?: string;
		parse: (file: File) => Promise<{
			name?: string;
			description?: string;
			data: TImport;
		}>;
	};
};

export function ResourceCreateDialog<TImport = unknown>({
	title,
	description,
	nameLabel = "Name",
	namePlaceholder,
	descriptionLabel = "Description (optional)",
	descriptionPlaceholder,
	submitLabel,
	loading = false,
	triggerClassName,
	trigger,
	onCreate,
	importFile,
}: ResourceCreateDialogProps<TImport>) {
	const [open, setOpen] = React.useState(false);
	const [name, setName] = React.useState("");
	const [details, setDetails] = React.useState("");
	const [imported, setImported] = React.useState<TImport | undefined>();
	const [importName, setImportName] = React.useState<string | null>(null);
	const [importError, setImportError] = React.useState<string | null>(null);
	const [importing, setImporting] = React.useState(false);
	const fileInputRef = React.useRef<HTMLInputElement>(null);

	function resetForm() {
		setName("");
		setDetails("");
		setImported(undefined);
		setImportName(null);
		setImportError(null);
		setImporting(false);
		if (fileInputRef.current) {
			fileInputRef.current.value = "";
		}
	}

	function handleOpenChange(nextOpen: boolean) {
		setOpen(nextOpen);
		if (!nextOpen) {
			resetForm();
		}
	}

	async function handleImportChange(
		event: React.ChangeEvent<HTMLInputElement>,
	) {
		const file = event.target.files?.[0];
		if (!file || !importFile) {
			return;
		}

		setImporting(true);
		setImportError(null);
		try {
			const parsed = await importFile.parse(file);
			setImported(parsed.data);
			setImportName(file.name);
			if (parsed.name?.trim()) {
				setName(parsed.name.trim());
			}
			if (typeof parsed.description === "string") {
				setDetails(parsed.description);
			}
		} catch (error) {
			setImported(undefined);
			setImportName(null);
			setImportError(
				error instanceof Error
					? error.message
					: "Failed to read import file",
			);
		} finally {
			setImporting(false);
		}
	}

	function clearImport() {
		setImported(undefined);
		setImportName(null);
		setImportError(null);
		if (fileInputRef.current) {
			fileInputRef.current.value = "";
		}
	}

	async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const trimmedName = name.trim();

		if (!trimmedName || loading || importing) {
			return;
		}

		try {
			await onCreate(trimmedName, details.trim(), imported);
			handleOpenChange(false);
		} catch {
			// Parent handlers surface errors; keep the dialog open for retry.
		}
	}

	return (
		<Dialog open={open} onOpenChange={handleOpenChange}>
			<DialogTrigger asChild>
				{trigger ?? (
					<Button
						className={cn("gap-2", triggerClassName)}
						loading={loading}
					>
						<PlusIcon className="size-4" />
						{submitLabel}
					</Button>
				)}
			</DialogTrigger>
			<DialogContent className="max-w-md">
				<DialogHeader>
					<DialogTitle>{title}</DialogTitle>
					<DialogDescription>{description}</DialogDescription>
				</DialogHeader>
				<form className="space-y-4" onSubmit={handleSubmit}>
					{importFile ? (
						<div className="space-y-2">
							<Label htmlFor="resource-import">
								{importFile.label ?? "Import file (optional)"}
							</Label>
							<input
								ref={fileInputRef}
								id="resource-import"
								type="file"
								accept={
									importFile.accept ??
									".json,application/json"
								}
								className="hidden"
								disabled={loading || importing}
								onChange={handleImportChange}
							/>
							{importName ? (
								<div className="flex items-center gap-2 rounded-md border border-border bg-muted/40 px-3 py-2 text-sm">
									<span className="min-w-0 flex-1 truncate">
										{importName}
									</span>
									<Button
										type="button"
										variant="ghost"
										size="icon"
										className="size-7 shrink-0"
										disabled={loading || importing}
										onClick={clearImport}
										aria-label="Clear import file"
									>
										<XIcon className="size-4" />
									</Button>
								</div>
							) : (
								<Button
									type="button"
									variant="outline"
									className="w-full justify-start gap-2"
									disabled={loading || importing}
									onClick={() =>
										fileInputRef.current?.click()
									}
								>
									<UploadIcon className="size-4" />
									{importing
										? "Reading file…"
										: (importFile.buttonLabel ??
											"Upload file")}
								</Button>
							)}
							{importFile.hint ? (
								<p className="text-xs text-muted-foreground">
									{importFile.hint}
								</p>
							) : null}
							{importError ? (
								<p className="text-xs text-destructive">
									{importError}
								</p>
							) : null}
						</div>
					) : null}
					<div className="space-y-2">
						<Label htmlFor="resource-name">{nameLabel}</Label>
						<Input
							id="resource-name"
							value={name}
							onChange={(event) => setName(event.target.value)}
							placeholder={namePlaceholder}
							autoFocus
							required
							disabled={loading || importing}
						/>
					</div>
					<div className="space-y-2">
						<Label htmlFor="resource-description">
							{descriptionLabel}
						</Label>
						<Textarea
							id="resource-description"
							value={details}
							onChange={(event) => setDetails(event.target.value)}
							placeholder={descriptionPlaceholder}
							rows={3}
							disabled={loading || importing}
						/>
					</div>
					<DialogFooter>
						<Button
							type="button"
							variant="outline"
							onClick={() => handleOpenChange(false)}
							disabled={loading || importing}
						>
							Cancel
						</Button>
						<Button
							type="submit"
							loading={loading}
							disabled={importing}
						>
							{imported
								? (importFile?.submitLabel ?? submitLabel)
								: submitLabel}
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
}
