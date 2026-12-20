"use client";

import { Button } from "@repo/ui/button";
import { Input } from "@repo/ui/input";
import { Label } from "@repo/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@repo/ui/popover";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@repo/ui/select";
import { Switch } from "@repo/ui/switch";
import { cn } from "@repo/ui/utils";
import {
	BLOCK_TYPE_DOCS,
	extractVariableNames,
	getOutputVariable,
	isOutputFeatureEnabled,
	isManagedPostProcessingSectionId,
	LIVENESS_PROVIDERS,
	MAX_POST_PROCESSING_SECTIONS,
	OUTPUT_FEATURE_LABELS,
	OUTPUT_KIND_LABELS,
	OUTPUT_VARIABLES,
	POST_PROCESSING_PRESETS,
	type LivenessProvider,
	type PostProcessingConfig,
	type PostProcessingSection,
	type VitalsProvider,
	sectionFromPreset,
	stripManagedPostProcessingSections,
	uniqueSectionId,
	VITALS_PROVIDERS,
} from "@repo/utils";
import {
	ArrowDownIcon,
	ArrowUpIcon,
	HelpCircleIcon,
	PlusIcon,
	Trash2Icon,
	TriangleAlertIcon,
} from "lucide-react";
import { useMemo } from "react";
import { ConfigureMarkdownEditor } from "@/components/saas/agents/configure/ConfigureMarkdownEditor";
import { ConfigureToggleRow } from "@/components/saas/agents/configure/ConfigureToggleRow";
import type { TemplateToken } from "@/components/saas/agents/configure/TemplateTokenMenu";
import { VariableTokenBadge } from "@/components/saas/agents/configure/VariableTokenBadge";
import type { AgentConfigDocument } from "@/lib/agent-config";

type PostProcessingSectionsEditorProps = {
	value: PostProcessingConfig;
	onChange: (value: PostProcessingConfig) => void;
	/** Used to tell which outputs this agent actually produces. */
	agentConfig: AgentConfigDocument;
};

const APPENDIX_OPTIONS: {
	key: keyof PostProcessingConfig["appendices"];
	label: string;
	description: string;
}[] = [
	{
		key: "recordings",
		label: "Recordings list",
		description: "Append the session’s recordings list to the PDF report.",
	},
	{
		key: "transcript",
		label: "Full transcript",
		description:
			"Append the full conversation transcript to the PDF report.",
	},
	{
		key: "user_responses",
		label: "User responses",
		description: "Append collected user responses to the PDF report.",
	},
	{
		key: "proctor_notes",
		label: "Proctor notes",
		description: "Append proctoring warnings and events to the PDF report.",
	},
];

export function PostProcessingSectionsEditor({
	value,
	onChange,
	agentConfig,
}: PostProcessingSectionsEditorProps) {
	const sections = useMemo(
		() => stripManagedPostProcessingSections(value.sections),
		[value.sections],
	);
	const atLimit = sections.length >= MAX_POST_PROCESSING_SECTIONS;

	const outputs = useMemo(
		() =>
			OUTPUT_VARIABLES.map((variable) => ({
				variable,
				enabled: isOutputFeatureEnabled(variable.feature, agentConfig),
			})),
		[agentConfig],
	);

	const outputTokens = useMemo<TemplateToken[]>(
		() =>
			outputs.map(({ variable, enabled }) => ({
				name: variable.name,
				kind: "output",
				detail: OUTPUT_KIND_LABELS[variable.kind],
				unavailable: !enabled,
			})),
		[outputs],
	);

	function setSections(next: PostProcessingSection[]) {
		onChange({
			...value,
			sections: stripManagedPostProcessingSections(next),
		});
	}

	function updateSection(
		index: number,
		patch: Partial<PostProcessingSection>,
	) {
		setSections(
			sections.map((section, i) =>
				i === index ? { ...section, ...patch } : section,
			),
		);
	}

	function addSection(template?: PostProcessingSection) {
		if (atLimit) {
			return;
		}
		const taken = new Set(sections.map((section) => section.id));
		const base = template ?? {
			id: "section",
			title: "",
			instructions: "",
			enabled: true,
		};
		setSections([
			...sections,
			{ ...base, id: uniqueSectionId(base.id, taken) },
		]);
	}

	function moveSection(index: number, delta: -1 | 1) {
		const target = index + delta;
		if (target < 0 || target >= sections.length) {
			return;
		}
		const next = [...sections];
		const [moved] = next.splice(index, 1);
		if (moved) {
			next.splice(target, 0, moved);
			setSections(next);
		}
	}

	return (
		<div className="space-y-4">
			{sections.length === 0 ? (
				<div className="flex flex-col items-center justify-center rounded-lg border border-dashed bg-background px-4 py-6 text-center">
					<p className="text-sm font-medium">No sections yet</p>
					<p className="mt-1 text-xs text-muted-foreground">
						Add a section and describe what to analyse. Each section
						becomes a part of the report.
					</p>
				</div>
			) : (
				<div className="space-y-3">
					{sections.map((section, index) => {
						const referenced = extractVariableNames(
							section.instructions,
						)
							.map((name) => getOutputVariable(name))
							.filter((variable) => variable !== undefined);
						const disabledFeatures = Array.from(
							new Set(
								referenced
									.filter(
										(variable) =>
											!isOutputFeatureEnabled(
												variable.feature,
												agentConfig,
											),
									)
									.map(
										(variable) =>
											OUTPUT_FEATURE_LABELS[
												variable.feature
											],
									),
							),
						);
						return (
							<div
								key={section.id}
								className={cn(
									"space-y-2 rounded-lg border bg-background p-3",
									!section.enabled && "opacity-70",
								)}
							>
								<div className="flex items-center gap-2">
									<span className="w-5 shrink-0 text-center text-xs tabular-nums text-muted-foreground">
										{index + 1}
									</span>
									<Input
										value={section.title}
										onChange={(event) =>
											updateSection(index, {
												title: event.target.value,
											})
										}
										placeholder="Section title"
										className="h-8 flex-1 bg-background text-sm font-medium"
										aria-label="Section title"
									/>
									<Switch
										checked={section.enabled}
										onCheckedChange={(enabled) =>
											updateSection(index, { enabled })
										}
										aria-label="Include section"
									/>
									<Button
										type="button"
										variant="ghost"
										size="icon"
										disabled={index === 0}
										onClick={() => moveSection(index, -1)}
										aria-label="Move section up"
										className="text-muted-foreground"
									>
										<ArrowUpIcon />
									</Button>
									<Button
										type="button"
										variant="ghost"
										size="icon"
										disabled={index === sections.length - 1}
										onClick={() => moveSection(index, 1)}
										aria-label="Move section down"
										className="text-muted-foreground"
									>
										<ArrowDownIcon />
									</Button>
									<Button
										type="button"
										variant="ghost"
										size="icon"
										onClick={() =>
											setSections(
												sections.filter(
													(_, i) => i !== index,
												),
											)
										}
										aria-label="Remove section"
										className="text-muted-foreground"
									>
										<Trash2Icon />
									</Button>
									<Popover>
										<PopoverTrigger asChild>
											<Button
												type="button"
												variant="ghost"
												size="icon"
												aria-label="Report components help"
												className="text-muted-foreground"
											>
												<HelpCircleIcon />
											</Button>
										</PopoverTrigger>
										<PopoverContent
											align="end"
											className="w-80 space-y-2 p-3"
										>
											<p className="text-xs font-medium">
												Report components
											</p>
											<p className="text-[11px] text-muted-foreground">
												Name these in your instructions
												to control the section layout on
												the session page and in the PDF.
											</p>
											<ul className="grid gap-1">
												{BLOCK_TYPE_DOCS.map((doc) => (
													<li
														key={doc.type}
														className="text-[11px] text-muted-foreground"
													>
														<code className="rounded bg-muted px-1 py-0.5 text-foreground">
															{doc.type}
														</code>{" "}
														{doc.summary}
													</li>
												))}
											</ul>
										</PopoverContent>
									</Popover>
								</div>
								<ConfigureMarkdownEditor
									value={section.instructions}
									onChange={(instructions) =>
										updateSection(index, { instructions })
									}
									placeholder="What should this section analyse, and what should it show? Type / to insert a session output."
									minHeight="96px"
									extraTokens={outputTokens}
								/>
								{referenced.length > 0 ? (
									<div className="flex flex-wrap items-center gap-1.5">
										<span className="text-[11px] text-muted-foreground">
											Reads:
										</span>
										{referenced.map((variable) => (
											<VariableTokenBadge
												key={variable.name}
												name={variable.name}
												kind="output"
											/>
										))}
									</div>
								) : (
									<p className="text-[11px] text-muted-foreground">
										This section does not read any session
										output yet.
									</p>
								)}
								{disabledFeatures.length > 0 ? (
									<p className="flex items-start gap-1.5 text-[11px] text-amber-700 dark:text-amber-300">
										<TriangleAlertIcon className="mt-0.5 size-3 shrink-0" />
										<span>
											{disabledFeatures.join(", ")}{" "}
											{disabledFeatures.length === 1
												? "is"
												: "are"}{" "}
											not enabled for this agent, so{" "}
											{disabledFeatures.length === 1
												? "its output"
												: "their outputs"}{" "}
											will be unavailable.
										</span>
									</p>
								) : null}
							</div>
						);
					})}
				</div>
			)}

			<div className="flex flex-wrap items-center gap-2">
				<Button
					type="button"
					variant="outline"
					size="sm"
					disabled={atLimit}
					onClick={() => addSection()}
				>
					<PlusIcon />
					Add section
				</Button>
				<span className="text-xs text-muted-foreground">
					or start from a preset:
				</span>
				{POST_PROCESSING_PRESETS.filter(
					(preset) => !isManagedPostProcessingSectionId(preset.id),
				).map((preset) => (
					<Button
						key={preset.id}
						type="button"
						variant="ghost"
						size="sm"
						disabled={atLimit}
						className="h-7 px-2 text-xs"
						onClick={() => addSection(sectionFromPreset(preset))}
					>
						{preset.title}
					</Button>
				))}
			</div>

			{/* <div className="space-y-2 rounded-lg border bg-muted/20 p-3">
				<p className="text-xs font-medium">Session outputs</p>
				<p className="text-[11px] text-muted-foreground">
					Reference these in a section's instructions. Images, video
					and audio are attached to the analysis; text and JSON are
					inserted in place.
				</p>
				<ul className="grid gap-x-4 gap-y-1.5 sm:grid-cols-2">
					{outputs.map(({ variable, enabled }) => (
						<li
							key={variable.name}
							className={cn(
								"flex min-w-0 flex-col gap-0.5",
								!enabled && "opacity-60",
							)}
						>
							<span className="flex flex-wrap items-center gap-1.5">
								<VariableTokenBadge
									name={variable.name}
									kind="output"
								/>
								<span className="text-[11px] text-muted-foreground">
									{OUTPUT_KIND_LABELS[variable.kind]}
									{enabled
										? ""
										: ` · ${OUTPUT_FEATURE_LABELS[variable.feature]} is off`}
								</span>
							</span>
							<span className="text-[11px] text-muted-foreground">
								{variable.description}
							</span>
						</li>
					))}
				</ul>
			</div> */}

			{/* <div className="space-y-2 rounded-lg border bg-muted/20 p-3">
				<p className="text-xs font-medium">Report components</p>
				<p className="text-[11px] text-muted-foreground">
					Each section's result is built from these components, on the
					session page and in the PDF. Name them in your instructions
					to control the layout.
				</p>
				<ul className="grid gap-x-4 gap-y-1 sm:grid-cols-2">
					{BLOCK_TYPE_DOCS.map((doc) => (
						<li
							key={doc.type}
							className="text-[11px] text-muted-foreground"
						>
							<code className="rounded bg-muted px-1 py-0.5 text-foreground">
								{doc.type}
							</code>{" "}
							{doc.summary}
						</li>
					))}
				</ul>
			</div> */}

			<div className="space-y-2">
				<p className="text-xs font-medium">Identity checks</p>
				<div className="rounded-lg border bg-background/60 px-3">
					<ConfigureToggleRow
						label="Face matching"
						description="Compare the ID photo against the face capture for this session."
						checked={value.face_matching}
						onCheckedChange={(checked) =>
							onChange({
								...value,
								face_matching: checked,
							})
						}
					/>
					<div className="border-b py-3 last:border-b-0">
						<ConfigureToggleRow
							label="Liveness"
							description="Detect face spoofing. Enables Face Capture, video, and session recording."
							checked={value.liveness.enabled}
							onCheckedChange={(enabled) =>
								onChange({
									...value,
									liveness: {
										...value.liveness,
										enabled,
									},
								})
							}
							className="border-b-0 py-0"
						/>
						{value.liveness.enabled ? (
							<div className="mt-3 space-y-1.5 pl-0">
								<Label
									htmlFor="liveness-provider"
									className="text-xs text-muted-foreground"
								>
									Provider
								</Label>
								<Select
									value={value.liveness.provider}
									onValueChange={(provider) => {
										if (!provider) {
											return;
										}
										onChange({
											...value,
											liveness: {
												...value.liveness,
												provider:
													provider as LivenessProvider,
											},
										});
									}}
								>
									<SelectTrigger
										id="liveness-provider"
										className="h-9 w-full bg-background sm:max-w-sm"
									>
										<SelectValue />
									</SelectTrigger>
									<SelectContent>
										{LIVENESS_PROVIDERS.map((option) => (
											<SelectItem
												key={option.id}
												value={option.id}
												disabled={option.disabled}
											>
												{option.label}
												<span className="text-muted-foreground">
													{" "}
													· {option.description}
												</span>
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>
						) : null}
					</div>
					<div className="border-b py-3 last:border-b-0">
						<ConfigureToggleRow
							label="Vitals"
							description="Estimate heart rate and BMI. Enables Body Capture, video, and session recording."
							checked={value.vitals.enabled}
							onCheckedChange={(enabled) =>
								onChange({
									...value,
									vitals: {
										...value.vitals,
										enabled,
									},
								})
							}
							className="border-b-0 py-0"
						/>
						{value.vitals.enabled ? (
							<div className="mt-3 space-y-1.5 pl-0">
								<Label
									htmlFor="vitals-provider"
									className="text-xs text-muted-foreground"
								>
									Provider
								</Label>
								<Select
									value={value.vitals.provider}
									onValueChange={(provider) => {
										if (!provider) {
											return;
										}
										onChange({
											...value,
											vitals: {
												...value.vitals,
												provider:
													provider as VitalsProvider,
											},
										});
									}}
								>
									<SelectTrigger
										id="vitals-provider"
										className="h-9 w-full bg-background sm:max-w-sm"
									>
										<SelectValue />
									</SelectTrigger>
									<SelectContent>
										{VITALS_PROVIDERS.map((option) => (
											<SelectItem
												key={option.id}
												value={option.id}
												disabled={option.disabled}
											>
												{option.label}
												<span className="text-muted-foreground">
													{" "}
													· {option.description}
												</span>
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>
						) : null}
					</div>
				</div>
			</div>

			<div className="space-y-2">
				<p className="text-xs font-medium">Session signals</p>
				<div className="rounded-lg border bg-background/60 px-3">
					<ConfigureToggleRow
						label="User response time"
						description="Compute average, fastest, and slowest user reply times from transcript turn gaps."
						checked={value.user_response_time}
						onCheckedChange={(checked) =>
							onChange({
								...value,
								user_response_time: checked,
							})
						}
					/>
					<div className="border-b py-3 last:border-b-0">
						<ConfigureToggleRow
							label="Multiple users flag"
							description="Flag sessions with multiple_people proctoring warnings."
							checked={value.multiple_users_flag}
							onCheckedChange={(checked) =>
								onChange({
									...value,
									multiple_users_flag: checked,
								})
							}
							className="border-b-0 py-0"
						/>
						{value.multiple_users_flag &&
						!agentConfig.session_modalities.proctoring.enabled ? (
							<p className="mt-2 flex items-start gap-1.5 text-[11px] text-amber-700 dark:text-amber-300">
								<TriangleAlertIcon className="mt-0.5 size-3 shrink-0" />
								<span>
									Proctoring is off for this agent, so
									multiple-people warnings may be unavailable.
								</span>
							</p>
						) : null}
					</div>
					<ConfigureToggleRow
						label="Background assistance"
						description="Analyse session video for off-camera coaching or proxy assistance. Enables video and session recording."
						checked={value.background_assistance_flag}
						onCheckedChange={(checked) =>
							onChange({
								...value,
								background_assistance_flag: checked,
							})
						}
					/>
					<div className="border-b py-3 last:border-b-0">
						<ConfigureToggleRow
							label="Audit"
							description="Run the session audit after the call. Choose Audio or Full on this screen; the worker uses that saved mode."
							checked={value.audit.enabled}
							onCheckedChange={(enabled) =>
								onChange({
									...value,
									audit: {
										...value.audit,
										enabled,
									},
								})
							}
							className="border-b-0 py-0"
						/>
						{value.audit.enabled ? (
							<div className="mt-3 space-y-1.5">
								<Label
									htmlFor="audit-mode"
									className="text-xs text-muted-foreground"
								>
									Audit type
								</Label>
								<Select
									value={value.audit.mode}
									onValueChange={(mode) => {
										if (
											mode !== "audio" &&
											mode !== "full"
										) {
											return;
										}
										onChange({
											...value,
											audit: {
												...value.audit,
												mode,
											},
										});
									}}
								>
									<SelectTrigger
										id="audit-mode"
										className="h-9 w-full bg-background sm:max-w-sm"
									>
										<SelectValue />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="audio">
											Audio
											<span className="text-muted-foreground">
												{" "}
												· transcript, speakers,
												background speech
											</span>
										</SelectItem>
										<SelectItem value="full">
											Full
											<span className="text-muted-foreground">
												{" "}
												· audio plus people, lipsync,
												gaze
											</span>
										</SelectItem>
									</SelectContent>
								</Select>
							</div>
						) : null}
					</div>
				</div>
			</div>

			<div className="space-y-2">
				<p className="text-xs font-medium">Also include in the PDF</p>
				<div className="rounded-lg border bg-background/60 px-3">
					{APPENDIX_OPTIONS.map((option) => (
						<ConfigureToggleRow
							key={option.key}
							label={option.label}
							description={option.description}
							checked={value.appendices[option.key]}
							onCheckedChange={(checked) =>
								onChange({
									...value,
									appendices: {
										...value.appendices,
										[option.key]: checked,
									},
								})
							}
						/>
					))}
				</div>
			</div>
		</div>
	);
}
