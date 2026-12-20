"use client";

import { Button } from "@repo/ui/button";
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
import { Textarea } from "@repo/ui/textarea";
import type { OutputFeatureKey } from "@repo/utils";
import {
	BellOffIcon,
	ClockIcon,
	GlobeIcon,
	TriangleAlertIcon,
} from "lucide-react";
import * as React from "react";
import { ConfigureRadioCard } from "@/components/saas/agents/configure/ConfigureRadioCard";
import { FeatureOutputHint } from "@/components/saas/agents/configure/FeatureOutputHint";
import { LocaleCombobox } from "@/components/saas/agents/configure/LocaleCombobox";
import type { AgentConfigDocument } from "@/lib/agent-config";
import {
	ANAM_AVATAR_MAX_DURATION_SECONDS,
	isAnamAvatarDurationLimited,
} from "@/lib/agent-pipeline";
import {
	useAvatarProvidersQuery,
	useTimezonesQuery,
} from "@/services/api/hooks";

const NONE_VALUE = "none";

const DURATION_OPTIONS = [
	{ value: NONE_VALUE, label: "None" },
	{ value: "240", label: "4 minutes" },
	{ value: "300", label: "5 minutes" },
	{ value: "480", label: "8 minutes" },
	{ value: "600", label: "10 minutes" },
];

const INACTIVITY_OPTIONS = [
	{ value: NONE_VALUE, label: "None" },
	{ value: "5", label: "5 seconds" },
	{ value: "10", label: "10 seconds" },
	{ value: "20", label: "20 seconds" },
	{ value: "30", label: "30 seconds" },
];

function secondsSelectValue(value: number | null | undefined): string {
	return value == null ? NONE_VALUE : String(value);
}

function parseSecondsSelectValue(value: string): number | null {
	return value === NONE_VALUE ? null : Number(value);
}

type CallSessionSectionProps = {
	config: AgentConfigDocument;
	onConfigChange: (patch: Partial<AgentConfigDocument>) => void;
};

function SectionHeader({
	title,
	description,
}: {
	title: string;
	description: string;
}) {
	return (
		<div>
			<h3 className="text-sm font-semibold">{title}</h3>
			<p className="mt-0.5 text-xs text-muted-foreground">
				{description}
			</p>
		</div>
	);
}

function ToggleField({
	label,
	description,
	checked,
	onCheckedChange,
	output,
	children,
}: {
	label: string;
	description?: string;
	/** Shows what this feature saves for post-processing to reference. */
	output?: OutputFeatureKey;
	checked: boolean;
	onCheckedChange: (checked: boolean) => void;
	children?: React.ReactNode;
}) {
	return (
		<div className="space-y-3 border-b py-3 last:border-b-0">
			<div className="flex items-start justify-between gap-4">
				<div className="min-w-0 flex-1">
					<div className="flex items-center gap-1.5">
						<p className="text-sm font-medium">{label}</p>
						{output ? (
							<FeatureOutputHint label={label} feature={output} />
						) : null}
					</div>
					{description ? (
						<p className="mt-0.5 text-xs text-muted-foreground">
							{description}
						</p>
					) : null}
				</div>
				<Switch
					checked={checked}
					onCheckedChange={onCheckedChange}
					aria-label={label}
				/>
			</div>
			{checked && children ? children : null}
		</div>
	);
}

export function CallSessionSection({
	config,
	onConfigChange,
}: CallSessionSectionProps) {
	const [keywordInput, setKeywordInput] = React.useState("");
	const timezonesQuery = useTimezonesQuery();
	const avatarProvidersQuery = useAvatarProvidersQuery();
	const anamDurationLimited = isAnamAvatarDurationLimited(
		config.avatar,
		avatarProvidersQuery.data ?? [],
	);
	const durationOptions = anamDurationLimited
		? DURATION_OPTIONS.filter(
				(opt) =>
					opt.value !== NONE_VALUE &&
					Number(opt.value) <= ANAM_AVATAR_MAX_DURATION_SECONDS,
			)
		: DURATION_OPTIONS;

	const maxDuration = anamDurationLimited
		? String(
				Math.min(
					config.call_ending.max_duration_seconds ??
						ANAM_AVATAR_MAX_DURATION_SECONDS,
					ANAM_AVATAR_MAX_DURATION_SECONDS,
				),
			)
		: secondsSelectValue(config.call_ending.max_duration_seconds);

	React.useEffect(() => {
		if (!anamDurationLimited) {
			return;
		}
		const current = config.call_ending.max_duration_seconds;
		if (current == null || current > ANAM_AVATAR_MAX_DURATION_SECONDS) {
			onConfigChange({
				call_ending: {
					...config.call_ending,
					max_duration_seconds: ANAM_AVATAR_MAX_DURATION_SECONDS,
				},
			});
		}
	}, [anamDurationLimited, config.call_ending.max_duration_seconds]);
	const inactivityWarning = secondsSelectValue(
		config.call_ending.inactivity_warning_seconds,
	);
	const inactivityEnd = secondsSelectValue(
		config.call_ending.inactivity_end_seconds,
	);

	function addKeywords() {
		const newKeywords = keywordInput
			.split(",")
			.map((k) => k.trim())
			.filter(Boolean);
		if (newKeywords.length === 0) {
			return;
		}
		onConfigChange({
			keyword_boosting: {
				keywords: [
					...new Set([
						...config.keyword_boosting.keywords,
						...newKeywords,
					]),
				],
			},
		});
		setKeywordInput("");
	}

	return (
		<div className="rounded-xl border bg-card divide-y">
			<div className="space-y-4 px-4 py-4 md:px-5">
				<SectionHeader
					title="Call modalities"
					description="Channel, media track, memory, and proctoring requirements for sessions."
				/>
				<div className="grid gap-4 sm:grid-cols-2">
					<div className="space-y-2">
						<Label className="text-sm font-medium">Call type</Label>
						<Select
							value={config.session_modalities.call_type}
							onValueChange={(value) =>
								value &&
								onConfigChange({
									session_modalities: {
										...config.session_modalities,
										call_type: value as
											| "phone"
											| "web"
											| "both",
									},
								})
							}
						>
							<SelectTrigger className="w-full bg-background">
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="phone">Phone</SelectItem>
								<SelectItem value="web">Web</SelectItem>
								<SelectItem value="both">Both</SelectItem>
							</SelectContent>
						</Select>
					</div>
					<div className="space-y-2">
						<Label className="text-sm font-medium">
							Audio track
						</Label>
						<Select
							value={config.session_modalities.audio_track}
							onValueChange={(value) =>
								value &&
								onConfigChange({
									session_modalities: {
										...config.session_modalities,
										audio_track: value as
											| "mandatory"
											| "optional",
									},
								})
							}
						>
							<SelectTrigger className="w-full bg-background">
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="mandatory">
									Mandatory
								</SelectItem>
								<SelectItem value="optional">
									Optional
								</SelectItem>
							</SelectContent>
						</Select>
					</div>
					<div className="space-y-2">
						<Label className="text-sm font-medium">
							Video track
						</Label>
						<Select
							value={config.session_modalities.video_track}
							onValueChange={(value) =>
								value &&
								onConfigChange({
									session_modalities: {
										...config.session_modalities,
										video_track: value as
											| "mandatory"
											| "optional",
									},
								})
							}
						>
							<SelectTrigger className="w-full bg-background">
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="mandatory">
									Mandatory
								</SelectItem>
								<SelectItem value="optional">
									Optional
								</SelectItem>
							</SelectContent>
						</Select>
					</div>
					<div className="space-y-2">
						<Label className="text-sm font-medium">Chat</Label>
						<Select
							value={config.session_modalities.chat}
							onValueChange={(value) =>
								value &&
								onConfigChange({
									session_modalities: {
										...config.session_modalities,
										chat: value as "mandatory" | "optional",
									},
								})
							}
						>
							<SelectTrigger className="w-full bg-background">
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="mandatory">
									Mandatory
								</SelectItem>
								<SelectItem value="optional">
									Optional
								</SelectItem>
							</SelectContent>
						</Select>
					</div>
				</div>
				<div className="rounded-lg border bg-background/60 px-3">
					<ToggleField
						label="Memory"
						output="memory"
						description="Remember facts about each end user across sessions and inject them into the agent prompt."
						checked={config.session_modalities.memory !== false}
						onCheckedChange={(memory) =>
							onConfigChange({
								session_modalities: {
									...config.session_modalities,
									memory,
								},
							})
						}
					/>
					<ToggleField
						label="Proctoring"
						output="proctoring"
						description="Enable continuous camera proctoring for this agent’s sessions. Requires the camera on web sessions."
						checked={config.session_modalities.proctoring.enabled}
						onCheckedChange={(enabled) =>
							onConfigChange({
								session_modalities: {
									...config.session_modalities,
									proctoring: {
										...config.session_modalities.proctoring,
										enabled,
										...(enabled
											? {}
											: {
													proactive_response: false,
												}),
									},
								},
							})
						}
					>
						<div className="space-y-0">
							<ToggleField
								label="Proactive response"
								output="proactive_response"
								description="Allow proactive interventions during proctored sessions."
								checked={
									config.session_modalities.proctoring
										.proactive_response
								}
								onCheckedChange={(proactive_response) =>
									onConfigChange({
										session_modalities: {
											...config.session_modalities,
											proctoring: {
												...config.session_modalities
													.proctoring,
												proactive_response,
											},
										},
									})
								}
							/>
						</div>
					</ToggleField>
					{/* {config.session_modalities.proctoring.body_verification ? (
						<div className="space-y-2 border-b py-3">
							<div className="flex items-center gap-1.5">
								<Label className="text-sm font-medium">
									Body framing context interval (seconds)
								</Label>
								<FeatureOutputHint
									label="Body framing context interval"
									feature="body_verification"
								/>
							</div>
							<Input
								type="number"
								min={2}
								max={30}
								step={1}
								className="bg-background"
								value={
									config.session_modalities.proctoring
										.body_capture_interval_seconds ?? 5
								}
								onChange={(event) => {
									const parsed = Number(event.target.value);
									onConfigChange({
										session_modalities: {
											...config.session_modalities,
											proctoring: {
												...config.session_modalities
													.proctoring,
												body_capture_interval_seconds:
													Number.isFinite(parsed)
														? Math.min(
																30,
																Math.max(
																	2,
																	Math.round(
																		parsed,
																	),
																),
															)
														: 5,
											},
										},
									});
								}}
							/>
							<p className="text-xs text-muted-foreground">
								How often to send body framing guidance while
								Body Capture is active (2–30 seconds).
							</p>
						</div>
					) : null} */}
					<ToggleField
						label="Location tracking"
						output="location_tracking"
						description="Require browser location permission in the prejoin lobby before the call starts. Coordinates are sent once with session metadata."
						checked={
							config.session_modalities.location_tracking ===
							"mandatory"
						}
						onCheckedChange={(enabled) =>
							onConfigChange({
								session_modalities: {
									...config.session_modalities,
									location_tracking: enabled
										? "mandatory"
										: "disabled",
								},
							})
						}
					/>
				</div>
			</div>

			<div className="space-y-4 px-4 py-4 md:px-5">
				<SectionHeader
					title="Call duration"
					description="Limits and inactivity timeouts for active calls."
				/>
				<div className="grid gap-4 sm:grid-cols-2">
					<div className="space-y-2">
						<Label className="text-sm font-medium">
							Maximum call duration
						</Label>
						<Select
							value={maxDuration}
							onValueChange={(value) =>
								value &&
								onConfigChange({
									call_ending: {
										...config.call_ending,
										max_duration_seconds:
											parseSecondsSelectValue(value),
									},
								})
							}
						>
							<SelectTrigger className="w-full bg-background">
								<ClockIcon className="size-4 text-muted-foreground" />
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								{durationOptions.map((opt) => (
									<SelectItem
										key={opt.value}
										value={opt.value}
									>
										{opt.label}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
						{anamDurationLimited ? (
							<p className="text-xs text-muted-foreground">
								Limited to 5 minutes while Anam avatar is
								enabled.
							</p>
						) : null}
					</div>
					<div className="space-y-2">
						<Label className="text-sm font-medium">Timezone</Label>
						<LocaleCombobox
							options={timezonesQuery.data ?? []}
							value={config.call_ending.timezone}
							onChange={(timezone) =>
								timezone &&
								onConfigChange({
									call_ending: {
										...config.call_ending,
										timezone,
									},
								})
							}
							placeholder="Select timezone"
							isLoading={timezonesQuery.isLoading}
							icon={
								<GlobeIcon className="size-4 shrink-0 text-muted-foreground" />
							}
						/>
					</div>
					<div className="space-y-2">
						<Label className="text-sm font-medium">
							Inactivity warning
						</Label>
						<Select
							value={inactivityWarning}
							onValueChange={(value) =>
								value &&
								onConfigChange({
									call_ending: {
										...config.call_ending,
										inactivity_warning_seconds:
											parseSecondsSelectValue(value),
									},
								})
							}
						>
							<SelectTrigger className="w-full bg-background">
								<TriangleAlertIcon className="size-4 text-muted-foreground" />
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								{INACTIVITY_OPTIONS.map((opt) => (
									<SelectItem
										key={opt.value}
										value={opt.value}
									>
										{opt.label}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>
					<div className="space-y-2">
						<Label className="text-sm font-medium">
							Inactivity duration
						</Label>
						<Select
							value={inactivityEnd}
							onValueChange={(value) =>
								value &&
								onConfigChange({
									call_ending: {
										...config.call_ending,
										inactivity_end_seconds:
											parseSecondsSelectValue(value),
									},
								})
							}
						>
							<SelectTrigger className="w-full bg-background">
								<BellOffIcon className="size-4 text-muted-foreground" />
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								{INACTIVITY_OPTIONS.map((opt) => (
									<SelectItem
										key={opt.value}
										value={opt.value}
									>
										{opt.label}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>
				</div>
			</div>

			<div className="space-y-4 px-4 py-4 md:px-5">
				<SectionHeader
					title="Session recording"
					description="Record audio and video from sessions for playback in logs."
				/>
				<div className="rounded-lg border bg-background/60 px-3">
					<ToggleField
						label="Enable recording"
						output="recording"
						description="Starts LiveKit egress when the session runs. Requires recordings storage to be configured."
						checked={config.recording_enabled}
						onCheckedChange={(recording_enabled) =>
							onConfigChange({ recording_enabled })
						}
					>
						{config.recording_enabled ? (
							<div className="space-y-1.5">
								<Label className="text-xs">
									Recording mode
								</Label>
								<Select
									value={config.egress_mode}
									onValueChange={(egress_mode) =>
										onConfigChange({
											egress_mode:
												egress_mode as AgentConfigDocument["egress_mode"],
										})
									}
								>
									<SelectTrigger className="w-full bg-background">
										<SelectValue />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="track">
											Track (separate user/agent files)
										</SelectItem>
										<SelectItem value="room_composite">
											Room composite (single mixed file)
										</SelectItem>
										<SelectItem value="composite_participant">
											Composite + Participant (mixed file
											and separate tracks)
										</SelectItem>
									</SelectContent>
								</Select>
								<p className="text-xs text-muted-foreground">
									Track keeps per-role files for later merge.
									Room composite records one LiveKit layout
									mix. Composite + Participant records both
									the mixed room file and participant audio
									and video tracks.
								</p>
							</div>
						) : null}
					</ToggleField>
				</div>
			</div>

			<div className="space-y-4 px-4 py-4 md:px-5">
				<SectionHeader
					title="Voicemail"
					description="How the assistant handles calls that reach voicemail."
				/>
				<div className="rounded-lg border bg-background/60 px-3">
					<ToggleField
						label="Voicemail detection"
						description="Detects when a call reaches voicemail."
						checked={config.voicemail.detection_enabled}
						onCheckedChange={(detection_enabled) =>
							onConfigChange({
								voicemail: {
									...config.voicemail,
									detection_enabled,
								},
							})
						}
					/>
					<ToggleField
						label="Leave voicemail message"
						description="When enabled, provide the message the assistant should leave."
						checked={config.voicemail.leave_message_enabled}
						onCheckedChange={(leave_message_enabled) =>
							onConfigChange({
								voicemail: {
									...config.voicemail,
									leave_message_enabled,
								},
							})
						}
					>
						<div className="space-y-1.5">
							<Label className="text-xs">Voicemail message</Label>
							<Textarea
								className="min-h-20 bg-background text-sm"
								value={config.voicemail.message}
								onChange={(e) =>
									onConfigChange({
										voicemail: {
											...config.voicemail,
											message: e.target.value,
										},
									})
								}
								placeholder="Message to leave on voicemail"
								rows={3}
								required
							/>
							{!config.voicemail.message.trim() ? (
								<p className="text-xs text-destructive">
									A message is required when this is enabled.
								</p>
							) : null}
						</div>
					</ToggleField>
					<ToggleField
						label="Retry call"
						description="Retries call if voicemail is detected."
						checked={config.voicemail.retry_call_enabled}
						onCheckedChange={(retry_call_enabled) =>
							onConfigChange({
								voicemail: {
									...config.voicemail,
									retry_call_enabled,
								},
							})
						}
					>
						<div className="space-y-1.5">
							<Label className="text-xs">
								Retry after (hours)
							</Label>
							<Input
								type="number"
								min={1}
								step={1}
								className="bg-background sm:max-w-xs"
								value={config.voicemail.retry_after_hours ?? ""}
								onChange={(e) => {
									const raw = e.target.value;
									const parsed =
										raw === "" ? null : Number(raw);
									onConfigChange({
										voicemail: {
											...config.voicemail,
											retry_after_hours:
												parsed != null &&
												Number.isFinite(parsed)
													? parsed
													: null,
										},
									});
								}}
								placeholder="e.g. 24"
								required
							/>
							{config.voicemail.retry_after_hours == null ||
							!Number.isFinite(
								config.voicemail.retry_after_hours,
							) ||
							config.voicemail.retry_after_hours <= 0 ? (
								<p className="text-xs text-destructive">
									retry_after_hours is required when this is
									enabled.
								</p>
							) : null}
						</div>
					</ToggleField>
				</div>
			</div>

			<div className="space-y-4 px-4 py-4 md:px-5">
				<SectionHeader
					title="Interruption sensitivity"
					description="Controls how easily a caller can cut the assistant off while it is speaking."
				/>
				<ConfigureRadioCard
					value={config.interruption_sensitivity.mode}
					onChange={(mode) =>
						onConfigChange({
							interruption_sensitivity: {
								...config.interruption_sensitivity,
								mode,
							},
						})
					}
					options={[
						{
							value: "sensitive",
							label: "Sensitive",
							description:
								"Easiest to interrupt. The assistant yields as soon as the caller starts speaking.",
						},
						{
							value: "default",
							label: "Default",
							description:
								"Balanced. Short acknowledgements like 'hello' or 'hmm' don't cut the assistant off.",
						},
						{
							value: "strict",
							label: "Strict",
							description:
								"Hardest to interrupt. The caller has to keep speaking before the assistant stops.",
						},
					]}
				/>
			</div>

			<div className="space-y-4 px-4 py-4 md:px-5">
				<SectionHeader
					title="Keyword boosting"
					description="Add targeted words to improve recognition and communication."
				/>
				<div className="flex gap-2">
					<Input
						className="bg-background"
						value={keywordInput}
						onChange={(e) => setKeywordInput(e.target.value)}
						placeholder="Add keywords, comma-separated..."
						onKeyDown={(e) => {
							if (e.key === "Enter") {
								e.preventDefault();
								addKeywords();
							}
						}}
					/>
					<Button type="button" onClick={addKeywords}>
						Add
					</Button>
				</div>
				{config.keyword_boosting.keywords.length > 0 ? (
					<div className="flex flex-wrap gap-2">
						{config.keyword_boosting.keywords.map((keyword) => (
							<span
								key={keyword}
								className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-xs"
							>
								{keyword}
								<button
									type="button"
									className="text-muted-foreground hover:text-foreground"
									onClick={() =>
										onConfigChange({
											keyword_boosting: {
												keywords:
													config.keyword_boosting.keywords.filter(
														(k) => k !== keyword,
													),
											},
										})
									}
								>
									×
								</button>
							</span>
						))}
					</div>
				) : null}
			</div>
		</div>
	);
}
