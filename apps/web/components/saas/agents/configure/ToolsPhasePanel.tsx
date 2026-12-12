"use client";

import {
	getPrebuiltCatalogItem,
	isPrebuiltToolEnabled,
	PREBUILT_TOOL_CATALOG,
	type PrebuiltToolKey,
	setPrebuiltToolEnabled,
	setPrebuiltToolOverride,
	syncSessionModalitiesFromPrebuiltTools,
} from "@repo/api/modules/tools/lib/prebuilt-tools";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@repo/ui/tabs";
import { cn } from "@repo/ui/utils";
import type { OutputFeatureKey } from "@repo/utils";
import {
	CodeIcon,
	EyeIcon,
	FunctionSquareIcon,
	PencilIcon,
	PlusIcon,
	Trash2Icon,
	WrenchIcon,
} from "lucide-react";
import * as React from "react";
import { toast } from "sonner";
import { FeatureOutputHint } from "@/components/saas/agents/configure/FeatureOutputHint";
import { CreateApiToolDialog } from "@/components/saas/agents/tools/CreateApiToolDialog";
import { CreatePythonToolDialog } from "@/components/saas/agents/tools/CreatePythonToolDialog";
import { OverridePrebuiltToolDialog } from "@/components/saas/agents/tools/OverridePrebuiltToolDialog";
import { PrebuiltToolsPickerDialog } from "@/components/saas/agents/tools/PrebuiltToolsPickerDialog";
import { PrebuiltToolUiPreviewDialog } from "@/components/saas/agents/tools/PrebuiltToolUiPreviewDialog";
import { useConfirmationAlert } from "@/components/saas/shared/ConfirmationAlertProvider";
import type {
	AgentConfigDocument,
	ToolsByPhaseConfig,
} from "@/lib/agent-config";
import { syncToolsFromPhases } from "@/lib/agent-config";
import {
	useCreateToolMutation,
	useDeleteToolMutation,
	useUpdateToolMutation,
} from "@/services/api/hooks";
import type { ToolCreateInput, ToolDefinition } from "@/services/api/types";

type ToolPhase = keyof ToolsByPhaseConfig;

const PHASES: { value: ToolPhase; label: string }[] = [
	{ value: "pre_call", label: "Pre-call" },
	{ value: "on_call", label: "On-call" },
	{ value: "post_call", label: "Post-call" },
];

const TOOL_CATEGORIES = [
	{ id: "api" as const, label: "API", icon: CodeIcon },
	{ id: "function" as const, label: "Function", icon: FunctionSquareIcon },
	{ id: "pre-built" as const, label: "Pre-built", icon: WrenchIcon },
];

const BUILTIN_TOOLS = [
	["end_call", "End Call"],
	["reschedule", "ReScheduled"],
	["transfer_call", "Transfer Call"],
	["knowledge_search", "Knowledge Search"],
	["web_search", "Web Search"],
] as const;

type BuiltinToolKey = (typeof BUILTIN_TOOLS)[number][0];

type ToolsPhasePanelProps = {
	config: AgentConfigDocument;
	orgTools: ToolDefinition[];
	organizationId: string;
	agentId: string;
	webSearchSupported: boolean;
	onConfigChange: (patch: Partial<AgentConfigDocument>) => void;
};

function toggleToolInPhase(
	toolsByPhase: ToolsByPhaseConfig,
	phase: ToolPhase,
	toolId: string,
	enabled: boolean,
): ToolsByPhaseConfig {
	const current = toolsByPhase[phase];
	const next = enabled
		? current.includes(toolId)
			? current
			: [...current, toolId]
		: current.filter((id) => id !== toolId);
	return { ...toolsByPhase, [phase]: next };
}

function ToolToggleRow({
	label,
	description,
	enabled,
	onToggle,
	actions,
	disabled,
	disabledHint,
	hintDescription,
	hintFeature,
}: {
	label: string;
	description?: string;
	enabled: boolean;
	onToggle: () => void;
	actions?: React.ReactNode;
	disabled?: boolean;
	disabledHint?: string;
	hintDescription?: string;
	hintFeature?: OutputFeatureKey;
}) {
	return (
		<div
			className={cn(
				"flex items-center justify-between gap-3 rounded-lg border px-3 py-2.5 transition-colors",
				disabled
					? "border-border/60 bg-muted/30 opacity-70"
					: enabled
						? "border-primary bg-primary/5"
						: "border-border/80 bg-background",
			)}
		>
			<div className="min-w-0 flex-1">
				<div className="flex items-center gap-1">
					<button
						type="button"
						onClick={onToggle}
						disabled={disabled}
						className="min-w-0 truncate text-left text-sm font-medium disabled:cursor-not-allowed"
					>
						{label}
					</button>
					{(hintDescription || hintFeature) && (
						<FeatureOutputHint
							label={label}
							description={hintDescription}
							feature={hintFeature}
						/>
					)}
				</div>
				{description || (disabled && disabledHint) ? (
					<button
						type="button"
						onClick={onToggle}
						disabled={disabled}
						className="mt-0 block w-full text-left disabled:cursor-not-allowed"
					>
						{description ? (
							<p className="text-xs text-muted-foreground capitalize">
								{description}
							</p>
						) : null}
						{disabled && disabledHint ? (
							<p className="mt-0.5 text-xs text-muted-foreground normal-case">
								{disabledHint}
							</p>
						) : null}
					</button>
				) : null}
			</div>
			<div className="flex shrink-0 items-center gap-2">
				{actions}
				<button
					type="button"
					onClick={onToggle}
					disabled={disabled}
					className={cn(
						"rounded-full px-2.5 py-1 text-xs font-medium transition-colors disabled:cursor-not-allowed",
						enabled
							? "bg-primary text-primary-foreground"
							: "bg-muted text-muted-foreground hover:text-foreground",
					)}
				>
					{enabled ? "Enabled" : "Disabled"}
				</button>
			</div>
		</div>
	);
}

export function ToolsPhasePanel({
	config,
	orgTools,
	organizationId,
	agentId,
	webSearchSupported,
	onConfigChange,
}: ToolsPhasePanelProps) {
	const [activePhase, setActivePhase] = React.useState<ToolPhase>("on_call");
	const [apiDialogOpen, setApiDialogOpen] = React.useState(false);
	const [pythonDialogOpen, setPythonDialogOpen] = React.useState(false);
	const [prebuiltPickerOpen, setPrebuiltPickerOpen] = React.useState(false);
	const [overrideKey, setOverrideKey] =
		React.useState<PrebuiltToolKey | null>(null);
	const [previewKey, setPreviewKey] = React.useState<PrebuiltToolKey | null>(
		null,
	);
	const [editingTool, setEditingTool] = React.useState<ToolDefinition | null>(
		null,
	);

	const { confirm } = useConfirmationAlert();
	const createTool = useCreateToolMutation(organizationId, agentId);
	const updateTool = useUpdateToolMutation(organizationId, agentId);
	const deleteTool = useDeleteToolMutation(organizationId, agentId);
	const isToolMutationPending =
		createTool.isPending || updateTool.isPending || deleteTool.isPending;

	const prebuiltTools = config.prebuilt_tools ?? {};
	const enabledPrebuiltKeys = PREBUILT_TOOL_CATALOG.filter((item) =>
		isPrebuiltToolEnabled(prebuiltTools, item.key),
	).map((item) => item.key);

	function updatePhaseTools(
		phase: ToolPhase,
		toolId: string,
		enabled: boolean,
	) {
		const tools_by_phase = toggleToolInPhase(
			config.tools_by_phase,
			phase,
			toolId,
			enabled,
		);
		onConfigChange({
			tools_by_phase,
			tools: syncToolsFromPhases(tools_by_phase),
		});
	}

	function updateBuiltinTool(key: BuiltinToolKey, enabled: boolean) {
		if (key === "web_search" && enabled && !webSearchSupported) {
			return;
		}
		onConfigChange({
			tools_config: { ...config.tools_config, [key]: enabled },
		});
	}

	function updatePrebuiltTool(key: PrebuiltToolKey, enabled: boolean) {
		const nextPrebuilt = setPrebuiltToolEnabled(
			prebuiltTools,
			key,
			enabled,
		);
		const session_modalities = syncSessionModalitiesFromPrebuiltTools(
			config.session_modalities as unknown as Record<string, unknown>,
			nextPrebuilt,
		) as AgentConfigDocument["session_modalities"];
		onConfigChange({
			prebuilt_tools: nextPrebuilt,
			session_modalities,
		});
	}

	function savePrebuiltOverride(override: {
		name: string;
		description: string;
		script: string;
	}) {
		if (!overrideKey) {
			return;
		}
		const nextPrebuilt = setPrebuiltToolOverride(
			prebuiltTools,
			overrideKey,
			override,
		);
		onConfigChange({ prebuilt_tools: nextPrebuilt });
	}

	async function handleSubmitTool(input: ToolCreateInput) {
		if (editingTool) {
			return updateTool.mutateAsync({
				id: editingTool.id,
				...input,
			});
		}
		const tool = await createTool.mutateAsync(input);
		updatePhaseTools(activePhase, tool.id, true);
		return tool;
	}

	function openCreateDialog(
		categoryId: (typeof TOOL_CATEGORIES)[number]["id"],
	) {
		setEditingTool(null);
		if (categoryId === "api") {
			setApiDialogOpen(true);
		}
		if (categoryId === "function") {
			setPythonDialogOpen(true);
		}
		if (categoryId === "pre-built") {
			setActivePhase("on_call");
			setPrebuiltPickerOpen(true);
		}
	}

	function openEditDialog(tool: ToolDefinition) {
		setEditingTool(tool);
		if (tool.tool_type === "http") {
			setApiDialogOpen(true);
			return;
		}
		setPythonDialogOpen(true);
	}

	function removeToolFromAllPhases(toolId: string) {
		const tools_by_phase: ToolsByPhaseConfig = {
			pre_call: config.tools_by_phase.pre_call.filter(
				(id) => id !== toolId,
			),
			on_call: config.tools_by_phase.on_call.filter(
				(id) => id !== toolId,
			),
			post_call: config.tools_by_phase.post_call.filter(
				(id) => id !== toolId,
			),
		};
		onConfigChange({
			tools_by_phase,
			tools: syncToolsFromPhases(tools_by_phase),
		});
	}

	function handleDeleteTool(tool: ToolDefinition) {
		if (tool.tool_type !== "python") {
			return;
		}
		confirm({
			title: `Delete “${tool.name}”?`,
			message:
				"This removes the function tool from the organization. This action cannot be undone.",
			confirmLabel: "Delete",
			destructive: true,
			onConfirm: async () => {
				try {
					await deleteTool.mutateAsync({ id: tool.id });
					removeToolFromAllPhases(tool.id);
					if (editingTool?.id === tool.id) {
						setEditingTool(null);
						setPythonDialogOpen(false);
					}
					toast.success(`Deleted “${tool.name}”`);
				} catch (error) {
					toast.error(
						error instanceof Error
							? error.message
							: "Failed to delete tool",
					);
				}
			},
		});
	}

	function handleApiDialogOpenChange(open: boolean) {
		setApiDialogOpen(open);
		if (!open) {
			setEditingTool(null);
		}
	}

	function handlePythonDialogOpenChange(open: boolean) {
		setPythonDialogOpen(open);
		if (!open) {
			setEditingTool(null);
		}
	}

	return (
		<div className="rounded-xl border bg-card">
			<div className="border-b px-4 py-4 md:px-5">
				<h3 className="text-sm font-semibold">Agent tools</h3>
				<p className="mt-0.5 text-xs text-muted-foreground">
					Enable tools for this agent and add API, Python, or prebuilt
					session tools per call phase.
				</p>
			</div>

			<div className="px-4 py-4 md:px-5">
				<Tabs
					value={activePhase}
					onValueChange={(value) =>
						value && setActivePhase(value as ToolPhase)
					}
					className="w-full gap-4"
				>
					<TabsList className="h-9 w-full justify-start rounded-none border-b bg-transparent p-0">
						{PHASES.map((phase) => (
							<TabsTrigger
								key={phase.value}
								value={phase.value}
								className="rounded-none px-4 data-[state=active]:bg-secondary data-[state=active]:text-secondary-foreground"
							>
								{phase.label}
							</TabsTrigger>
						))}
					</TabsList>

					{PHASES.map((phase) => {
						const enabledCustomIds = new Set(
							config.tools_by_phase[phase.value],
						);
						const hasBuiltinSection = phase.value === "on_call";
						const hasPrebuiltSection = phase.value === "on_call";
						const hasAnyTools =
							hasBuiltinSection ||
							(hasPrebuiltSection &&
								enabledPrebuiltKeys.length > 0) ||
							orgTools.length > 0;

						return (
							<TabsContent
								key={phase.value}
								value={phase.value}
								className="mt-4"
							>
								<div className="grid gap-4 lg:grid-cols-[1fr_220px]">
									<div className="min-h-[180px] rounded-lg border border-dashed bg-muted/20 p-4">
										{!hasAnyTools ? (
											<div className="flex h-full min-h-[148px] flex-col items-center justify-center text-center">
												<div className="mb-3 flex size-10 items-center justify-center rounded-full bg-muted">
													<WrenchIcon className="size-4 text-muted-foreground" />
												</div>
												<p className="text-sm text-muted-foreground">
													No tools yet. Create an API
													or Python tool, or add a
													prebuilt tool from the
													panel.
												</p>
											</div>
										) : (
											<div className="space-y-2">
												{hasBuiltinSection
													? BUILTIN_TOOLS.map(
															([key, label]) => {
																const webSearchLocked =
																	key ===
																		"web_search" &&
																	!webSearchSupported;
																return (
																	<ToolToggleRow
																		key={
																			key
																		}
																		label={
																			label
																		}
																		description="Built-in"
																		enabled={Boolean(
																			config
																				.tools_config[
																				key
																			],
																		)}
																		disabled={
																			webSearchLocked
																		}
																		disabledHint={
																			webSearchLocked
																				? "Requires an OpenAI or Gemini conversation model"
																				: undefined
																		}
																		onToggle={() =>
																			updateBuiltinTool(
																				key,
																				!config
																					.tools_config[
																					key
																				],
																			)
																		}
																	/>
																);
															},
														)
													: null}
												{hasPrebuiltSection
													? enabledPrebuiltKeys.map(
															(key) => {
																const catalog =
																	getPrebuiltCatalogItem(
																		key,
																	);
																const entry =
																	prebuiltTools[
																		key
																	];
																const label =
																	entry?.name?.trim() ||
																	catalog.label;
																const hasOverride =
																	Boolean(
																		entry?.name ||
																			entry?.description ||
																			entry?.script,
																	);
																return (
																	<ToolToggleRow
																		key={
																			key
																		}
																		label={
																			label
																		}
																		description={
																			hasOverride
																				? "Pre-built · overridden"
																				: "Pre-built"
																		}
																		hintDescription={
																			catalog.summary
																		}
																		hintFeature={
																			catalog.featureOutput as
																				| OutputFeatureKey
																				| undefined
																		}
																		enabled
																		onToggle={() =>
																			updatePrebuiltTool(
																				key,
																				false,
																			)
																		}
																		actions={
																			<>
																				<button
																					type="button"
																					title="Preview UI"
																					aria-label={`Preview ${label} UI`}
																					className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
																					onClick={() =>
																						setPreviewKey(
																							key,
																						)
																					}
																				>
																					<EyeIcon className="size-3.5" />
																				</button>
																				<button
																					type="button"
																					title="Override"
																					aria-label={`Override ${label}`}
																					className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
																					onClick={() =>
																						setOverrideKey(
																							key,
																						)
																					}
																				>
																					<PencilIcon className="size-3.5" />
																				</button>
																			</>
																		}
																	/>
																);
															},
														)
													: null}
												{orgTools.map((tool) => {
													const enabled =
														enabledCustomIds.has(
															tool.id,
														);
													const isFunctionTool =
														tool.tool_type ===
														"python";
													return (
														<ToolToggleRow
															key={tool.id}
															label={tool.name}
															description={
																tool.tool_type
															}
															enabled={enabled}
															onToggle={() =>
																updatePhaseTools(
																	phase.value,
																	tool.id,
																	!enabled,
																)
															}
															actions={
																<>
																	<button
																		type="button"
																		title="Edit"
																		aria-label={`Edit ${tool.name}`}
																		className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
																		onClick={() =>
																			openEditDialog(
																				tool,
																			)
																		}
																	>
																		<PencilIcon className="size-3.5" />
																	</button>
																	{isFunctionTool ? (
																		<button
																			type="button"
																			title="Delete"
																			aria-label={`Delete ${tool.name}`}
																			className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-destructive disabled:opacity-50"
																			disabled={
																				deleteTool.isPending
																			}
																			onClick={() =>
																				void handleDeleteTool(
																					tool,
																				)
																			}
																		>
																			<Trash2Icon className="size-3.5" />
																		</button>
																	) : null}
																</>
															}
														/>
													);
												})}
											</div>
										)}
									</div>

									<div className="rounded-lg border bg-background/60 p-3">
										<p className="mb-2 text-sm font-medium">
											Add tool
										</p>
										<div className="space-y-1">
											{TOOL_CATEGORIES.map((category) => (
												<button
													key={category.id}
													type="button"
													onClick={() =>
														openCreateDialog(
															category.id,
														)
													}
													className="flex w-full items-center justify-between rounded-lg px-2 py-2 text-sm hover:bg-muted/50"
												>
													<div className="flex items-center gap-2">
														<category.icon className="size-4 text-muted-foreground" />
														<span>
															{category.label}
														</span>
													</div>
													<PlusIcon className="size-4 text-muted-foreground" />
												</button>
											))}
										</div>
									</div>
								</div>
							</TabsContent>
						);
					})}
				</Tabs>
			</div>

			<CreateApiToolDialog
				open={apiDialogOpen}
				onOpenChange={handleApiDialogOpenChange}
				tool={editingTool?.tool_type === "http" ? editingTool : null}
				onSubmit={handleSubmitTool}
				isPending={isToolMutationPending}
			/>
			<CreatePythonToolDialog
				open={pythonDialogOpen}
				onOpenChange={handlePythonDialogOpenChange}
				tool={editingTool?.tool_type === "python" ? editingTool : null}
				onSubmit={handleSubmitTool}
				isPending={isToolMutationPending}
			/>
			<PrebuiltToolsPickerDialog
				open={prebuiltPickerOpen}
				onOpenChange={setPrebuiltPickerOpen}
				prebuiltTools={prebuiltTools}
				onToggle={updatePrebuiltTool}
			/>
			<OverridePrebuiltToolDialog
				open={overrideKey != null}
				onOpenChange={(open) => {
					if (!open) {
						setOverrideKey(null);
					}
				}}
				toolKey={overrideKey}
				entry={
					overrideKey ? (prebuiltTools[overrideKey] ?? null) : null
				}
				onSave={savePrebuiltOverride}
			/>
			<PrebuiltToolUiPreviewDialog
				open={previewKey != null}
				onOpenChange={(open) => {
					if (!open) {
						setPreviewKey(null);
					}
				}}
				toolKey={previewKey}
			/>
		</div>
	);
}
