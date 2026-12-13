"use client";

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
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@repo/ui/select";
import { Switch } from "@repo/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@repo/ui/tabs";
import { cn } from "@repo/ui/utils";
import { orpc } from "@shared/lib/orpc-query-utils";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ColumnDef } from "@tanstack/react-table";
import { CopyIcon, PencilIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { AgentEmbedPanel } from "@/components/saas/agents/AgentEmbedPanel";
import { AgentServiceApiPanel } from "@/components/saas/agents/AgentServiceApiPanel";
import {
	DataTableBulkBar,
	IdentityCell,
	StatusBadge,
} from "@/components/saas/shared/DataTable";
import { PAGE_SIZE } from "@/components/saas/shared/Pagination";
import { DataTable } from "@/components/saas/shared/StandardDataTable";
import { TableBodySkeleton } from "@/components/saas/shared/skeletons";
import { useActiveOrganization } from "@/context/ActiveOrganizationProvider";
import { isTrialOrganizationMetadata } from "@/types/admin";

type TrialLink = {
	id: string;
	label: string;
	token: string;
	sessions: number;
	expiresAt: string | null;
	used: number;
	enabled: boolean;
};

type TrialFormState = {
	label: string;
	sessions: string;
	expiresAt: string;
};

type AccessTab = "links" | "embed" | "api";

const ACCESS_TABS: { value: AccessTab; label: string }[] = [
	{ value: "links", label: "Links" },
	{ value: "embed", label: "Embed" },
	{ value: "api", label: "API" },
];

const EMPTY_FORM: TrialFormState = {
	label: "",
	sessions: "1",
	expiresAt: "",
};

function formatExpiry(value: string | null) {
	if (!value) {
		return "Never";
	}
	const date = new Date(`${value}T00:00:00`);
	if (Number.isNaN(date.getTime())) {
		return value;
	}
	return date.toLocaleDateString(undefined, {
		year: "numeric",
		month: "short",
		day: "numeric",
	});
}

function absoluteShareUrl(path: string) {
	if (typeof window === "undefined") {
		return path;
	}
	try {
		return new URL(path, window.location.origin).toString();
	} catch {
		return path;
	}
}

function trialStatus(trial: TrialLink) {
	const remaining = Math.max(0, trial.sessions - trial.used);
	if (!trial.enabled) {
		return { label: "Disabled", remaining };
	}
	if (trial.expiresAt) {
		const expiresAt = new Date(`${trial.expiresAt}T00:00:00`);
		if (
			!Number.isNaN(expiresAt.getTime()) &&
			expiresAt.getTime() < Date.now()
		) {
			return { label: "Expired", remaining };
		}
	}
	if (remaining <= 0) {
		return { label: "Exhausted", remaining };
	}
	return { label: "Active", remaining };
}

async function copyTrialUrl(path: string) {
	try {
		await navigator.clipboard.writeText(absoluteShareUrl(path));
		toast.success("Link copied");
	} catch {
		toast.error("Could not copy link");
	}
}

export function AgentAccessControlForm({ agentId }: { agentId: string }) {
	const queryClient = useQueryClient();
	const { activeOrganization, activeOrganizationUserRole } =
		useActiveOrganization();
	const canManageApiKeys = activeOrganizationUserRole !== "member";
	const isTrialOrg = isTrialOrganizationMetadata(
		activeOrganization?.metadata as
			| string
			| Record<string, unknown>
			| null
			| undefined,
	);
	const [tab, setTab] = useState<AccessTab>("links");
	const agentQuery = useQuery(
		orpc.agents.get.queryOptions({
			input: { id: agentId },
		}),
	);
	const trialLinksQuery = useQuery(
		orpc.agents.listTrialLinks.queryOptions({
			input: { id: agentId },
		}),
	);
	const [dialogOpen, setDialogOpen] = useState(false);
	const [editingTrial, setEditingTrial] = useState<TrialLink | null>(null);
	const [form, setForm] = useState<TrialFormState>(EMPTY_FORM);
	const [usageLimitInput, setUsageLimitInput] = useState("");
	const [bulkBusy, setBulkBusy] = useState(false);
	const selectedTrialsRef = useRef<TrialLink[]>([]);
	const clearSelectionRef = useRef<() => void>(() => {});
	const trials: TrialLink[] = (trialLinksQuery.data?.trials ?? []).map(
		(trial) => ({
			id: trial.id,
			label: trial.label || "Untitled",
			token: trial.token ?? "",
			sessions: trial.usageLimit,
			expiresAt: trial.expiresAt
				? new Date(trial.expiresAt).toISOString().slice(0, 10)
				: null,
			used: trial.usageCount,
			enabled: trial.enabled,
		}),
	);
	const listKey = orpc.agents.listTrialLinks.key({ input: { id: agentId } });
	const agentKey = orpc.agents.get.key({ input: { id: agentId } });
	const agentUsageLimit = agentQuery.data?.agent.usageLimit ?? null;
	const agentUsageCount = agentQuery.data?.agent.usageCount ?? 0;

	useEffect(() => {
		if (!agentQuery.data) {
			return;
		}
		setUsageLimitInput(
			agentUsageLimit == null ? "" : String(agentUsageLimit),
		);
	}, [agentQuery.data, agentUsageLimit]);

	const createMutation = useMutation(
		orpc.agents.createTrialLink.mutationOptions({
			onSuccess: async () => {
				await queryClient.invalidateQueries({ queryKey: listKey });
				toast.success("Trial link created");
			},
			onError: (error) =>
				toast.error(error.message || "Failed to create link"),
		}),
	);

	const updateMutation = useMutation(
		orpc.agents.updateTrialLink.mutationOptions({
			onSuccess: async () => {
				await queryClient.invalidateQueries({ queryKey: listKey });
				toast.success("Trial link updated");
			},
			onError: (error) =>
				toast.error(error.message || "Failed to update link"),
		}),
	);

	const deleteMutation = useMutation(
		orpc.agents.deleteTrialLink.mutationOptions({
			onSuccess: async () => {
				await queryClient.invalidateQueries({ queryKey: listKey });
				toast.success("Trial link removed");
			},
			onError: (error) =>
				toast.error(error.message || "Failed to remove link"),
		}),
	);

	const updateAgentMutation = useMutation(
		orpc.agents.update.mutationOptions({
			onSuccess: async () => {
				await queryClient.invalidateQueries({ queryKey: agentKey });
				toast.success("Agent usage limit updated");
			},
			onError: (error) =>
				toast.error(error.message || "Failed to update usage limit"),
		}),
	);

	async function saveUsageLimit() {
		const trimmed = usageLimitInput.trim();
		if (trimmed === "") {
			await updateAgentMutation.mutateAsync({
				id: agentId,
				usageLimit: null,
			});
			return;
		}
		const next = Number.parseInt(trimmed, 10);
		if (!Number.isFinite(next) || next < 0) {
			toast.error("Enter a valid non-negative number of uses");
			return;
		}
		await updateAgentMutation.mutateAsync({
			id: agentId,
			usageLimit: next,
		});
	}

	async function resetUsageCount() {
		await updateAgentMutation.mutateAsync({
			id: agentId,
			resetUsageCount: true,
		});
	}

	const isEditing = Boolean(editingTrial);
	const sessionsValue = Number.parseInt(form.sessions, 10);
	const canSubmit =
		form.label.trim().length > 0 &&
		Number.isFinite(sessionsValue) &&
		sessionsValue > 0;

	useEffect(() => {
		if (!dialogOpen) {
			return;
		}
		if (editingTrial) {
			setForm({
				label: editingTrial.label,
				sessions: String(editingTrial.sessions),
				expiresAt: editingTrial.expiresAt ?? "",
			});
			return;
		}
		setForm(EMPTY_FORM);
	}, [dialogOpen, editingTrial]);

	function openCreateDialog() {
		setEditingTrial(null);
		setForm(EMPTY_FORM);
		setDialogOpen(true);
	}

	function openEditDialog(trial: TrialLink) {
		setEditingTrial(trial);
		setDialogOpen(true);
	}

	function handleDialogOpenChange(open: boolean) {
		setDialogOpen(open);
		if (!open) {
			setEditingTrial(null);
			setForm(EMPTY_FORM);
		}
	}

	async function handleSubmit(event: React.FormEvent) {
		event.preventDefault();
		if (!canSubmit) {
			return;
		}

		const nextSessions = sessionsValue;
		const nextExpiry = form.expiresAt.trim();
		const nextLabel = form.label.trim();

		if (editingTrial) {
			await updateMutation.mutateAsync({
				id: agentId,
				trialId: editingTrial.id,
				label: nextLabel,
				sessions: nextSessions,
				expiresAt: nextExpiry
					? new Date(`${nextExpiry}T00:00:00.000Z`).toISOString()
					: null,
			});
		} else {
			await createMutation.mutateAsync({
				id: agentId,
				label: nextLabel,
				sessions: nextSessions,
				expiresAt: nextExpiry
					? new Date(`${nextExpiry}T00:00:00.000Z`).toISOString()
					: null,
			});
		}

		handleDialogOpenChange(false);
	}

	async function removeTrial(trialId: string) {
		await deleteMutation.mutateAsync({
			id: agentId,
			trialId,
		});
	}

	async function bulkDelete() {
		const selected = selectedTrialsRef.current;
		if (selected.length === 0) {
			return;
		}
		setBulkBusy(true);
		try {
			for (const trial of selected) {
				await deleteMutation.mutateAsync({
					id: agentId,
					trialId: trial.id,
				});
			}
			clearSelectionRef.current();
		} finally {
			setBulkBusy(false);
		}
	}

	async function toggleTrialEnabled(trial: TrialLink, enabled: boolean) {
		await updateMutation.mutateAsync({
			id: agentId,
			trialId: trial.id,
			enabled,
		});
	}

	const columns = useMemo<ColumnDef<TrialLink>[]>(
		() => [
			{
				accessorKey: "label",
				header: "Label",
				cell: ({ row }) => (
					<IdentityCell
						name={row.original.label}
						showAvatar={false}
					/>
				),
			},
			{
				id: "url",
				header: "URL",
				cell: ({ row }) => {
					const trial = row.original;
					const sharePath = `/share/${trial.token}`;
					const shareUrl = absoluteShareUrl(sharePath);
					return (
						<div className="flex min-w-0 max-w-[16rem] items-center gap-1">
							<span
								className="truncate font-mono text-xs text-muted-foreground"
								title={shareUrl}
							>
								{shareUrl}
							</span>
							<Button
								type="button"
								size="icon"
								variant="ghost"
								aria-label={`Copy ${trial.label} link`}
								className="size-7 shrink-0 text-muted-foreground"
								onClick={() => void copyTrialUrl(sharePath)}
							>
								<CopyIcon className="size-3.5" />
							</Button>
						</div>
					);
				},
			},
			{
				id: "status",
				header: "Status",
				cell: ({ row }) => {
					const status = trialStatus(row.original);
					return (
						<StatusBadge
							label={status.label}
							tone={status.label.toLowerCase()}
						/>
					);
				},
			},
			{
				id: "remaining",
				header: "Remaining",
				cell: ({ row }) => {
					const status = trialStatus(row.original);
					return (
						<span className="tabular-nums">
							{status.remaining}/{row.original.sessions}
						</span>
					);
				},
			},
			{
				id: "expiry",
				header: "Expiry",
				cell: ({ row }) => formatExpiry(row.original.expiresAt),
			},
			{
				id: "enabled",
				header: "Enabled",
				cell: ({ row }) => {
					const trial = row.original;
					return (
						<Switch
							checked={trial.enabled}
							aria-label={`Toggle ${trial.label}`}
							disabled={updateMutation.isPending}
							onCheckedChange={(enabled) =>
								void toggleTrialEnabled(trial, enabled)
							}
						/>
					);
				},
			},
			{
				id: "actions",
				header: () => <span className="sr-only">Actions</span>,
				size: 96,
				cell: ({ row }) => {
					const trial = row.original;
					return (
						<div className="flex justify-end gap-1">
							<Button
								type="button"
								size="icon"
								variant="ghost"
								aria-label={`Edit ${trial.label}`}
								className="size-8 text-muted-foreground"
								onClick={() => openEditDialog(trial)}
							>
								<PencilIcon className="size-4" />
							</Button>
							<Button
								type="button"
								size="icon"
								variant="ghost"
								aria-label={`Remove ${trial.label}`}
								className="size-8 text-muted-foreground hover:text-destructive"
								onClick={() => void removeTrial(trial.id)}
							>
								<Trash2Icon className="size-4" />
							</Button>
						</div>
					);
				},
			},
		],
		[updateMutation.isPending],
	);

	const linksContent = trialLinksQuery.isLoading ? (
		<div className="flex min-h-0 flex-1 flex-col overflow-hidden">
			<div className="min-h-0 flex-1 overflow-x-auto">
				<TableBodySkeleton
					headers={[
						"",
						"Label",
						"URL",
						"Status",
						"Remaining",
						"Expiry",
						"Enabled",
						"Actions",
					]}
					columns={[
						{ type: "action" },
						{ type: "text", width: "w-24" },
						{ type: "text", width: "w-40" },
						{ type: "pill" },
						{ type: "text", width: "w-14" },
						{ type: "text", width: "w-20" },
						{ type: "action" },
						{ type: "action" },
					]}
				/>
			</div>
		</div>
	) : (
		<DataTable
			columns={columns}
			data={trials}
			framed={false}
			enableRowSelection
			pageSize={PAGE_SIZE}
			getRowId={(row) => row.id}
			emptyMessage="No trial links yet."
			onSelectionChange={({ selectedRows, clearSelection }) => {
				selectedTrialsRef.current = selectedRows;
				clearSelectionRef.current = clearSelection;
			}}
			bulkBar={({ selectedCount, clearSelection }) => (
				<DataTableBulkBar
					count={selectedCount}
					onClear={clearSelection}
				>
					<Button
						type="button"
						size="sm"
						variant="outline"
						disabled={bulkBusy || deleteMutation.isPending}
						className="text-destructive"
						onClick={() => {
							void bulkDelete();
						}}
					>
						{bulkBusy ? "Deleting…" : "Delete"}
					</Button>
				</DataTableBulkBar>
			)}
		/>
	);

	const usageRemaining =
		agentUsageLimit == null
			? null
			: Math.max(0, agentUsageLimit - agentUsageCount);

	return (
		<div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden">
			{isTrialOrg ? (
				<div className="shrink-0 rounded-2xl border bg-card p-4 shadow-sm ring-1 ring-black/5">
					<div className="flex flex-col gap-3 sm:flex-row sm:items-end">
						<div className="min-w-0 flex-1 space-y-2">
							<Label htmlFor="agent-usage-limit">
								Agent uses (trial)
							</Label>
							<p className="text-xs text-muted-foreground">
								Limit how many sessions this agent can start.
								Global admins do not consume uses. Leave empty
								for unlimited.
							</p>
							<div className="flex flex-wrap items-center gap-2">
								<Input
									id="agent-usage-limit"
									type="number"
									min={0}
									step={1}
									className="h-9 w-32"
									value={usageLimitInput}
									onChange={(event) =>
										setUsageLimitInput(event.target.value)
									}
									placeholder="Unlimited"
									disabled={
										agentQuery.isPending ||
										updateAgentMutation.isPending
									}
								/>
								<span className="text-sm text-muted-foreground">
									{agentUsageLimit == null
										? `${agentUsageCount} used · unlimited`
										: `${agentUsageCount} / ${agentUsageLimit} used · ${usageRemaining} left`}
								</span>
							</div>
						</div>
						<div className="flex shrink-0 gap-2">
							<Button
								type="button"
								variant="outline"
								className="h-9"
								disabled={
									updateAgentMutation.isPending ||
									agentUsageCount === 0
								}
								onClick={() => {
									void resetUsageCount();
								}}
							>
								Reset count
							</Button>
							<Button
								type="button"
								className="h-9"
								loading={updateAgentMutation.isPending}
								disabled={
									agentQuery.isPending ||
									updateAgentMutation.isPending
								}
								onClick={() => {
									void saveUsageLimit();
								}}
							>
								Save limit
							</Button>
						</div>
					</div>
				</div>
			) : null}

			<Tabs
				value={tab}
				onValueChange={(value) => value && setTab(value as AccessTab)}
				className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden"
			>
				<div className="flex shrink-0 items-center gap-3">
					<div className="min-w-0 flex-1">
						<Select
							value={tab}
							onValueChange={(value) =>
								value && setTab(value as AccessTab)
							}
						>
							<SelectTrigger
								aria-label="Access control section"
								className="h-9 w-full rounded-full bg-sidebar shadow-sm ring-1 ring-black/5 min-[1250px]:hidden"
							>
								<SelectValue placeholder="Select section" />
							</SelectTrigger>
							<SelectContent>
								{ACCESS_TABS.map((section) => (
									<SelectItem
										key={section.value}
										value={section.value}
									>
										{section.label}
									</SelectItem>
								))}
							</SelectContent>
						</Select>

						<div className="scrollbar-none hidden min-w-0 overflow-x-auto min-[1250px]:block">
							<TabsList className="h-9 w-max gap-0.5 rounded-full bg-sidebar p-1 text-muted-foreground">
								{ACCESS_TABS.map((section) => {
									const isActive = tab === section.value;
									return (
										<TabsTrigger
											key={section.value}
											value={section.value}
											className={cn(
												"h-7 flex-none gap-2 rounded-full px-4 py-0 shadow-none transition-colors",
												isActive
													? "bg-secondary text-secondary-foreground hover:bg-secondary hover:text-secondary-foreground"
													: "text-muted-foreground hover:text-foreground",
											)}
										>
											{section.label}
										</TabsTrigger>
									);
								})}
							</TabsList>
						</div>
					</div>
					{tab === "links" ? (
						<Button
							type="button"
							className="h-9 shrink-0"
							onClick={openCreateDialog}
						>
							<PlusIcon className="size-4" />
							Create
						</Button>
					) : null}
				</div>

				<TabsContent
					value="links"
					className="mt-0 flex min-h-0 flex-1 flex-col overflow-hidden data-[state=inactive]:hidden"
				>
					{linksContent}
				</TabsContent>

				<TabsContent
					value="embed"
					className="mt-0 min-h-0 flex-1 overflow-y-auto data-[state=inactive]:hidden"
				>
					<AgentEmbedPanel agentId={agentId} />
				</TabsContent>
				<TabsContent
					value="api"
					className="mt-0 min-h-0 flex-1 overflow-y-auto data-[state=inactive]:hidden"
				>
					<AgentServiceApiPanel
						agentId={agentId}
						canManage={canManageApiKeys}
					/>
				</TabsContent>

				<Dialog open={dialogOpen} onOpenChange={handleDialogOpenChange}>
					<DialogContent className="max-w-md">
						<form onSubmit={handleSubmit}>
							<DialogHeader>
								<DialogTitle>
									{isEditing
										? "Edit trial link"
										: "Create trial link"}
								</DialogTitle>
								<DialogDescription>
									{isEditing
										? "Update sessions or expiry for this demo link."
										: "Set a label, session limit, and optional expiry."}
								</DialogDescription>
							</DialogHeader>

							<div className="mt-4 space-y-4">
								<div className="space-y-2">
									<Label htmlFor="trial-label">Label</Label>
									<Input
										id="trial-label"
										value={form.label}
										onChange={(event) =>
											setForm((current) => ({
												...current,
												label: event.target.value,
											}))
										}
										placeholder="Sales demo"
										autoFocus
									/>
								</div>

								<div className="space-y-2">
									<Label htmlFor="trial-sessions">
										Sessions
									</Label>
									<Input
										id="trial-sessions"
										type="number"
										min={1}
										step={1}
										value={form.sessions}
										onChange={(event) =>
											setForm((current) => ({
												...current,
												sessions: event.target.value,
											}))
										}
										placeholder="1"
									/>
								</div>

								<div className="space-y-2">
									<Label htmlFor="trial-expiry">
										Expiry date{" "}
										<span className="font-normal text-muted-foreground">
											(optional)
										</span>
									</Label>
									<Input
										id="trial-expiry"
										type="date"
										value={form.expiresAt}
										onChange={(event) =>
											setForm((current) => ({
												...current,
												expiresAt: event.target.value,
											}))
										}
									/>
								</div>
							</div>

							<DialogFooter className="mt-6">
								<Button
									type="button"
									variant="outline"
									disabled={
										createMutation.isPending ||
										updateMutation.isPending
									}
									onClick={() =>
										handleDialogOpenChange(false)
									}
								>
									Cancel
								</Button>
								<Button
									type="submit"
									loading={
										createMutation.isPending ||
										updateMutation.isPending
									}
									disabled={
										!canSubmit ||
										createMutation.isPending ||
										updateMutation.isPending
									}
								>
									{isEditing ? "Save changes" : "Create link"}
								</Button>
							</DialogFooter>
						</form>
					</DialogContent>
				</Dialog>
			</Tabs>
		</div>
	);
}
