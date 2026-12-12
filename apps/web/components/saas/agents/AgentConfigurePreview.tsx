"use client";

import { LiveKitRoom } from "@livekit/components-react";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@repo/ui/accordion";
import { Button } from "@repo/ui/button";
import {
	Drawer,
	DrawerClose,
	DrawerContent,
	DrawerFooter,
	DrawerTrigger,
} from "@repo/ui/drawer";
import { Input } from "@repo/ui/input";
import { Label } from "@repo/ui/label";
import { Switch } from "@repo/ui/switch";
import { cn } from "@repo/ui/utils";
import { ChevronRightIcon, PhoneIcon, UploadIcon } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { useOptionalAppHeader } from "@/components/shared/app-header-provider";
import { useApiClient } from "@/components/shared/components/ApiClientProvider";
import { useActiveOrganization } from "@/context/ActiveOrganizationProvider";
import { ProctoringProvider } from "@/context/proctoring-provider";
import { SessionInteractionProvider } from "@/context/session-interaction-provider";
import { useGsplatAvatarWarmup } from "@/hooks/useGsplatAvatarWarmup";
import { useSpatialRealAvatarWarmup } from "@/hooks/useSpatialRealAvatarWarmup";
import { useSpatiusHostRoom } from "@/hooks/useSpatiusHostRoom";
import type {
	AgentVariableDefinition,
	SessionModalitiesConfig,
} from "@/lib/agent-config";
import { normalizePhoneNumber } from "@/lib/phone";
import {
	DISABLED_PREVIEW_AVATAR,
	type PreviewAvatar,
} from "@/lib/preview-avatar";
import { uploadBodyCaptureFiles } from "@/lib/proctoring/upload-body-capture";
import { uploadFaceCaptureFiles } from "@/lib/proctoring/upload-face-capture";
import { uploadIdCaptureFiles } from "@/lib/proctoring/upload-id-capture";
import { withLocationMetadata } from "@/lib/session-location";
import {
	DEFAULT_SESSION_MODALITIES,
	hasCameraSessionFeatures,
	isTrackMandatory,
	resolvePreviewMedia,
} from "@/lib/session-modalities";
import { fetchSessionCredentials } from "@/services/api/livekit";
import { uploadPreviewAsset } from "@/services/api/preview-assets";
import { fetchConfigureSpatialRealWarmup } from "@/services/api/spatialreal-warmup";
import type { Agent } from "@/services/api/types";
import {
	releasePrefetchedCameraTrack,
	resolveLiveKitAudioOption,
	resolveLiveKitVideoOption,
} from "./preview/livekit-prejoin-media";
import { PreviewSessionControls } from "./preview/PreviewSessionControls";
import { PublishPrefetchedCamera } from "./preview/PublishPrefetchedCamera";
import {
	SessionPrejoinLobby,
	type SessionPrejoinMediaSelection,
} from "./preview/SessionPrejoinLobby";
import { VariableValueInput } from "./VariableValueInput";

type PreviewMedia = "web" | "phone";

type AgentConfigurePreviewProps = {
	agent: Agent;
	savedVariables: AgentVariableDefinition[];
	hasUnsavedVariables?: boolean;
	draftVersionId?: string;
	avatar?: PreviewAvatar;
	sessionModalities?: SessionModalitiesConfig;
	maxDurationSeconds?: number | null;
	onCancel?: () => void;
	className?: string;
};

function isValidUrl(value: string) {
	try {
		const url = new URL(value);
		return url.protocol === "http:" || url.protocol === "https:";
	} catch {
		return false;
	}
}

function validateVariableValues(
	variables: AgentVariableDefinition[],
	values: Record<string, string>,
): string | null {
	for (const variable of variables) {
		const value = values[variable.name]?.trim() ?? "";
		if (variable.required && !value) {
			return `${variable.name} is required`;
		}
		if (!value) {
			continue;
		}
		if (
			variable.variable_type === "number" &&
			Number.isNaN(Number(value))
		) {
			return `${variable.name} must be a number`;
		}
		if (
			(variable.variable_type === "link" ||
				variable.variable_type === "file") &&
			!isValidUrl(value)
		) {
			return `${variable.name} must be a valid URL`;
		}
	}
	return null;
}

function VariableInput({
	variable,
	value,
	onChange,
	onUpload,
	uploading,
	idPrefix = "preview-var",
}: {
	variable: AgentVariableDefinition;
	value: string;
	onChange: (value: string) => void;
	onUpload: (file: File) => void;
	uploading: boolean;
	idPrefix?: string;
}) {
	const id = `${idPrefix}-${variable.name}`;

	const fileUploadAddon =
		variable.variable_type === "file" ? (
			<div className="flex items-center gap-2">
				<Label
					htmlFor={`${id}-upload`}
					className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-muted-foreground"
				>
					<Button
						type="button"
						variant="outline"
						size="sm"
						disabled={uploading}
						onClick={() =>
							document.getElementById(`${id}-upload`)?.click()
						}
					>
						<UploadIcon className="size-3.5" />
						{uploading ? "Uploading..." : "Upload file"}
					</Button>
				</Label>
				<input
					id={`${id}-upload`}
					type="file"
					className="hidden"
					onChange={(e) => {
						const file = e.target.files?.[0];
						if (file) {
							onUpload(file);
						}
						e.target.value = "";
					}}
				/>
			</div>
		) : null;

	return (
		<VariableValueInput
			id={id}
			variable={variable}
			value={value}
			onChange={onChange}
			className="bg-background text-sm"
			freeformAddon={fileUploadAddon}
		/>
	);
}

export function AgentConfigurePreview({
	agent,
	savedVariables,
	hasUnsavedVariables = false,
	draftVersionId,
	avatar = DISABLED_PREVIEW_AVATAR,
	sessionModalities = DEFAULT_SESSION_MODALITIES,
	maxDurationSeconds = null,
	onCancel,
	className,
}: AgentConfigurePreviewProps) {
	const api = useApiClient();
	const appHeader = useOptionalAppHeader();
	const { activeOrganization } = useActiveOrganization();
	const activeOrganizationId = activeOrganization?.id ?? null;
	const [variableValues, setVariableValues] = useState<
		Record<string, string>
	>({});
	const [uploadingField, setUploadingField] = useState<string | null>(null);
	const [media, setMedia] = useState<PreviewMedia>(() =>
		resolvePreviewMedia(sessionModalities.call_type, "web"),
	);
	const [phoneNumber, setPhoneNumber] = useState("");
	const [starting, setStarting] = useState(false);
	const [joinMedia, setJoinMedia] =
		useState<SessionPrejoinMediaSelection | null>(null);
	const audioMandatory = isTrackMandatory(sessionModalities.audio_track);
	const proctoringEnabled = sessionModalities.proctoring.enabled;
	const idVerificationEnabled = sessionModalities.proctoring.id_verification;
	const faceVerificationEnabled =
		sessionModalities.proctoring.face_verification;
	const bodyVerificationEnabled =
		sessionModalities.proctoring.body_verification;
	const bodyCaptureIntervalSeconds =
		sessionModalities.proctoring.body_capture_interval_seconds ?? 5;
	const cameraFeaturesEnabled = hasCameraSessionFeatures(
		sessionModalities.proctoring,
	);
	const videoMandatory =
		isTrackMandatory(sessionModalities.video_track) ||
		(proctoringEnabled && media === "web");
	const chatMandatory = isTrackMandatory(sessionModalities.chat);
	const [phoneDispatch, setPhoneDispatch] = useState<{
		roomName: string;
		sessionId?: string;
	} | null>(null);
	const [sessionCredentials, setSessionCredentials] = useState<{
		sessionId: string;
		token: string;
		serverUrl: string;
		spatialRealAppId: string | null;
		spatialRealSessionToken: string | null;
		spatialRealRendererToken: string | null;
		spatiusAppId: string | null;
		contactMetadata: Record<string, unknown>;
	} | null>(null);

	const definedVariables = savedVariables.filter((v) => v.name.trim());
	const allowPhone = sessionModalities.call_type !== "web";
	const allowWeb = sessionModalities.call_type !== "phone";
	const showMediaToggle = sessionModalities.call_type === "both";

	useEffect(() => {
		setMedia((current) =>
			resolvePreviewMedia(sessionModalities.call_type, current),
		);
	}, [sessionModalities.call_type]);

	useSpatialRealAvatarWarmup({
		enabled:
			!sessionCredentials &&
			Boolean(activeOrganizationId) &&
			avatar.enabled &&
			avatar.provider === "spatialreal",
		avatarId: avatar.avatarId,
		fetchCredentials: activeOrganizationId
			? () =>
					fetchConfigureSpatialRealWarmup({
						organizationId: activeOrganizationId,
						agentId: agent.id,
					})
			: undefined,
	});

	useGsplatAvatarWarmup({
		enabled:
			!sessionCredentials &&
			avatar.enabled &&
			avatar.provider === "arkit",
		avatarId: avatar.avatarId,
	});

	const [variablesDrawerOpen, setVariablesDrawerOpen] = useState(false);

	const filledVariableCount = useMemo(
		() =>
			definedVariables.filter(
				(variable) =>
					(variableValues[variable.name] ?? "").trim().length > 0,
			).length,
		[definedVariables, variableValues],
	);
	const missingRequiredCount = useMemo(
		() =>
			definedVariables.filter(
				(variable) =>
					variable.required &&
					!(variableValues[variable.name] ?? "").trim(),
			).length,
		[definedVariables, variableValues],
	);

	function updateVariableValue(name: string, value: string) {
		setVariableValues((current) => ({ ...current, [name]: value }));
	}

	function buildContactMetadata(): Record<string, unknown> | null {
		const validationError = validateVariableValues(
			definedVariables,
			variableValues,
		);
		if (validationError) {
			toast.error(validationError);
			return null;
		}

		const contactMetadata: Record<string, unknown> = {};
		for (const variable of definedVariables) {
			const raw = variableValues[variable.name]?.trim();
			if (!raw) {
				continue;
			}
			contactMetadata[variable.name] =
				variable.variable_type === "number" ? Number(raw) : raw;
		}
		return contactMetadata;
	}

	async function handleUpload(name: string, file: File) {
		if (!activeOrganizationId) {
			return;
		}
		setUploadingField(name);
		try {
			const response = await uploadPreviewAsset(
				api,
				activeOrganizationId,
				file,
			);
			updateVariableValue(name, response.url);
			toast.success("File uploaded");
		} catch (error) {
			toast.error(
				error instanceof Error ? error.message : "Upload failed",
			);
		} finally {
			setUploadingField(null);
		}
	}

	async function handleStartWebSession(
		contactMetadata: Record<string, unknown>,
	) {
		if (!activeOrganizationId || !draftVersionId) {
			toast.error("Save the draft before starting a preview session");
			return;
		}

		const credentials = await fetchSessionCredentials({
			api,
			organizationId: activeOrganizationId,
			agentId: agent.id,
			agentVersionId: draftVersionId,
			contactMetadata,
			metadata: { source: "configure_preview" },
			participantName: agent.name,
		});
		setSessionCredentials({
			sessionId: credentials.sessionId,
			token: credentials.participantToken,
			serverUrl: credentials.serverUrl,
			spatialRealAppId: credentials.spatialRealAppId,
			spatialRealSessionToken: credentials.spatialRealSessionToken,
			spatialRealRendererToken: credentials.spatialRealRendererToken,
			spatiusAppId: credentials.spatiusAppId,
			contactMetadata,
		});
	}

	async function handleStartPhoneSession(
		contactMetadata: Record<string, unknown>,
	) {
		if (!activeOrganizationId) {
			toast.error("Select an organization first");
			return;
		}

		const normalized = normalizePhoneNumber(phoneNumber);
		if (!normalized) {
			toast.error("Enter a valid phone number");
			return;
		}

		const response = await fetch("/api/outbound-call", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				organizationId: activeOrganizationId,
				agentId: agent.id,
				phoneNumber: normalized,
				selectedPersona: agent.name,
				contactMetadata,
			}),
		});
		const payload = (await response.json().catch(() => null)) as {
			error?: string;
			roomName?: string;
			sessionId?: string;
		} | null;

		if (!response.ok || !payload?.roomName) {
			throw new Error(payload?.error || "Failed to place outbound call");
		}

		setPhoneDispatch({
			roomName: payload.roomName,
			sessionId: payload.sessionId,
		});
		toast.success(`Calling ${normalized}`);
	}

	async function handleStartSession(selection: SessionPrejoinMediaSelection) {
		const contactMetadata = buildContactMetadata();
		if (!contactMetadata) {
			// Lobby restores the transferred camera track.
			throw new Error("Invalid session variables");
		}
		const contactMetadataWithLocation = withLocationMetadata(
			contactMetadata,
			selection.location,
		);

		setStarting(true);
		try {
			if (media === "phone") {
				if (!allowPhone) {
					toast.error("Phone sessions are disabled for this agent");
					throw new Error("Phone sessions are disabled");
				}
				releasePrefetchedCameraTrack(selection);
				await handleStartPhoneSession(contactMetadataWithLocation);
			} else {
				if (!allowWeb) {
					toast.error("Web sessions are disabled for this agent");
					throw new Error("Web sessions are disabled");
				}
				setJoinMedia(selection);
				await handleStartWebSession(contactMetadataWithLocation);
			}
		} catch (error) {
			setJoinMedia(null);
			const message =
				error instanceof Error
					? error.message
					: "Failed to start session";
			if (
				message !== "Invalid session variables" &&
				message !== "Phone sessions are disabled" &&
				message !== "Web sessions are disabled"
			) {
				toast.error(message);
			}
			// Rethrow so the lobby can put the camera preview back.
			throw error instanceof Error ? error : new Error(message);
		} finally {
			setStarting(false);
		}
	}

	function handleEndSession() {
		releasePrefetchedCameraTrack(joinMedia);
		setSessionCredentials(null);
		setPhoneDispatch(null);
		setJoinMedia(null);
		onCancel?.();
	}

	const spatiusSessionActive =
		Boolean(sessionCredentials) &&
		avatar.enabled &&
		avatar.provider === "spatius";
	const spatiusHost = useSpatiusHostRoom(spatiusSessionActive);

	// Hide floating mobile nav/top chrome while a live preview call is open.
	useEffect(() => {
		const setHidden = appHeader?.setMobileChromeHidden;
		if (!setHidden) {
			return;
		}
		setHidden(Boolean(sessionCredentials));
		return () => setHidden(false);
	}, [appHeader?.setMobileChromeHidden, sessionCredentials]);

	const roomContent = useMemo(() => {
		if (!sessionCredentials) {
			return null;
		}
		const controls = (
			<PreviewSessionControls
				agent={agent}
				avatar={avatar}
				spatialRealAppId={sessionCredentials.spatialRealAppId}
				spatialRealSessionToken={
					sessionCredentials.spatialRealSessionToken
				}
				spatialRealRendererToken={
					sessionCredentials.spatialRealRendererToken
				}
				spatiusAppId={sessionCredentials.spatiusAppId}
				onSpatiusAttached={spatiusHost.markAttached}
				serverUrl={sessionCredentials.serverUrl}
				sessionId={sessionCredentials.sessionId}
				participantToken={sessionCredentials.token}
				onParticipantTokenRefresh={(token) =>
					setSessionCredentials((prev) =>
						prev ? { ...prev, token } : prev,
					)
				}
				onEnd={handleEndSession}
				maxDurationSeconds={maxDurationSeconds}
				chatMandatory={chatMandatory}
				proctoringEnabled={proctoringEnabled}
				prefetchedCamera={Boolean(joinMedia?.cameraTrack)}
				embedded
			/>
		);
		const audio = resolveLiveKitAudioOption(joinMedia);
		const video = resolveLiveKitVideoOption(joinMedia);
		const prefetchedCamera = joinMedia?.cameraTrack;
		return (
			<LiveKitRoom
				token={sessionCredentials.token}
				serverUrl={sessionCredentials.serverUrl}
				room={spatiusHost.room}
				connect={spatiusHost.connect}
				audio={audio}
				video={video}
				className="flex min-h-0 flex-1 flex-col"
			>
				{prefetchedCamera ? (
					<PublishPrefetchedCamera
						track={prefetchedCamera}
						videoDeviceId={joinMedia?.videoDeviceId}
					/>
				) : null}
				<SessionInteractionProvider
					otpInputEnabled={sessionModalities.otp_input.enabled}
					aadhaarOtpInputEnabled={
						sessionModalities.aadhaar_otp_input.enabled
					}
					confirmationInputEnabled={
						sessionModalities.confirmation_input.enabled
					}
					memoryTestEnabled={sessionModalities.memory_test.enabled}
					drawingTestEnabled={sessionModalities.drawing_test.enabled}
					sessionId={sessionCredentials.sessionId}
					participantToken={sessionCredentials.token}
				>
					{cameraFeaturesEnabled ? (
						<ProctoringProvider
							enabled={proctoringEnabled}
							proactiveResponse={
								sessionModalities.proctoring.proactive_response
							}
							idVerification={idVerificationEnabled}
							faceVerification={faceVerificationEnabled}
							bodyVerification={bodyVerificationEnabled}
							sessionId={sessionCredentials.sessionId}
							participantToken={sessionCredentials.token}
							config={{
								bodyCapture: {
									contextIntervalMs:
										bodyCaptureIntervalSeconds * 1000,
								},
							}}
							onIdCapture={(result) =>
								uploadIdCaptureFiles({
									sessionId: sessionCredentials.sessionId,
									participantToken: sessionCredentials.token,
									result,
								})
							}
							onFaceCapture={(result) =>
								uploadFaceCaptureFiles({
									sessionId: sessionCredentials.sessionId,
									participantToken: sessionCredentials.token,
									result,
								})
							}
							onBodyCapture={(result) =>
								uploadBodyCaptureFiles({
									sessionId: sessionCredentials.sessionId,
									participantToken: sessionCredentials.token,
									result,
								})
							}
						>
							{controls}
						</ProctoringProvider>
					) : (
						controls
					)}
				</SessionInteractionProvider>
			</LiveKitRoom>
		);
		// handleEndSession closes over onCancel; include it explicitly.
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [
		agent,
		avatar,
		bodyCaptureIntervalSeconds,
		bodyVerificationEnabled,
		cameraFeaturesEnabled,
		chatMandatory,
		faceVerificationEnabled,
		idVerificationEnabled,
		joinMedia,
		maxDurationSeconds,
		onCancel,
		proctoringEnabled,
		sessionCredentials,
		sessionModalities.otp_input.enabled,
		sessionModalities.aadhaar_otp_input.enabled,
		sessionModalities.confirmation_input.enabled,
		sessionModalities.memory_test.enabled,
		sessionModalities.drawing_test.enabled,
		sessionModalities.proctoring.proactive_response,
		spatiusHost.connect,
		spatiusHost.markAttached,
		spatiusHost.room,
	]);

	if (sessionCredentials) {
		return (
			<div className={cn("flex min-h-0 flex-1 flex-col", className)}>
				<div className="flex min-h-0 flex-1 flex-col bg-muted/20">
					{roomContent}
				</div>
			</div>
		);
	}

	if (phoneDispatch) {
		return (
			<div className={cn("flex min-h-0 flex-1 flex-col", className)}>
				<div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4 bg-muted/20 p-6 text-center">
					<div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
						<PhoneIcon className="size-6" />
					</div>
					<div className="space-y-1">
						<h3 className="text-sm font-semibold">
							Outbound call dispatched
						</h3>
						<p className="text-xs text-muted-foreground">
							Room {phoneDispatch.roomName}
						</p>
					</div>
					<Button
						type="button"
						variant="outline"
						onClick={handleEndSession}
					>
						Done
					</Button>
				</div>
			</div>
		);
	}

	return (
		<div className={cn("flex min-h-0 flex-1 flex-col", className)}>
			<SessionPrejoinLobby
				title={agent.name}
				subtitle="Preview this agent before publishing"
				audioMandatory={audioMandatory}
				videoMandatory={videoMandatory}
				locationTracking={
					sessionModalities.location_tracking ?? "disabled"
				}
				showWebMedia={media === "web"}
				starting={starting}
				startLabel={media === "phone" ? "Place call" : "Start session"}
				startingLabel={
					media === "phone" ? "Placing call…" : "Starting session…"
				}
				onStart={handleStartSession}
				onCancel={onCancel}
				stickyMobileCta={false}
			>
				{showMediaToggle ? (
					<div className="flex items-center justify-between gap-3">
						<div className="min-w-0">
							<Label
								htmlFor="preview-media-phone"
								className="text-sm font-medium"
							>
								Phone
							</Label>
							<p className="text-xs text-muted-foreground">
								{media === "phone"
									? "Telephony outbound call"
									: "Web browser session"}
							</p>
						</div>
						<Switch
							id="preview-media-phone"
							checked={media === "phone"}
							onCheckedChange={(checked) =>
								setMedia(checked ? "phone" : "web")
							}
							disabled={starting}
							aria-label="Use phone instead of web"
						/>
					</div>
				) : null}

				{media === "phone" ? (
					<div className="space-y-1.5">
						<Label
							htmlFor="preview-phone"
							className="text-xs text-muted-foreground"
						>
							Phone number
						</Label>
						<Input
							id="preview-phone"
							type="tel"
							value={phoneNumber}
							onChange={(e) => setPhoneNumber(e.target.value)}
							placeholder="+91 98765 43210"
							className="bg-background"
							disabled={starting}
						/>
					</div>
				) : null}

				{definedVariables.length > 0 ? (
					<>
						{/* Mobile: drawer instead of inline accordion */}
						<div className="sm:hidden">
							<Drawer
								open={variablesDrawerOpen}
								onOpenChange={setVariablesDrawerOpen}
							>
								<DrawerTrigger
									render={
										<button
											type="button"
											className="flex w-full items-center justify-between gap-3 rounded-xl border border-border/80 bg-background px-3.5 py-3 text-left shadow-sm"
										>
											<span className="min-w-0">
												<span className="block text-sm font-medium">
													Variables
												</span>
												<span className="text-muted-foreground mt-0.5 block truncate text-xs">
													{missingRequiredCount > 0
														? `${missingRequiredCount} required missing`
														: `${filledVariableCount} of ${definedVariables.length} filled`}
												</span>
											</span>
											<ChevronRightIcon className="text-muted-foreground size-4 shrink-0" />
										</button>
									}
								/>
								<DrawerContent className="max-h-[85dvh]">
									{/* <DrawerHeader className="text-left">
										<DrawerTitle>Variables</DrawerTitle>
										<DrawerDescription>
											Values for session variables used in
											this preview.
										</DrawerDescription>
									</DrawerHeader> */}
									<div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 pb-2">
										{hasUnsavedVariables ? (
											<p className="text-xs text-amber-600 dark:text-amber-500">
												Save draft to test new variables
												in preview.
											</p>
										) : null}
										{definedVariables.map((variable) => (
											<div
												key={variable.name}
												className="space-y-1.5"
											>
												<Label
													htmlFor={`preview-var-mobile-${variable.name}`}
													className="text-xs text-muted-foreground"
												>
													{variable.name}
													{variable.required ? (
														<span className="text-destructive">
															{" "}
															*
														</span>
													) : null}
													<span className="ml-1.5 font-normal">
														(
														{variable.variable_type}
														)
													</span>
												</Label>
												<VariableInput
													idPrefix="preview-var-mobile"
													variable={variable}
													value={
														variableValues[
															variable.name
														] ?? ""
													}
													onChange={(value) =>
														updateVariableValue(
															variable.name,
															value,
														)
													}
													onUpload={(file) =>
														void handleUpload(
															variable.name,
															file,
														)
													}
													uploading={
														uploadingField ===
														variable.name
													}
												/>
											</div>
										))}
									</div>
									<DrawerFooter>
										<DrawerClose asChild>
											<Button className="w-full rounded-full">
												Done
											</Button>
										</DrawerClose>
									</DrawerFooter>
								</DrawerContent>
							</Drawer>
						</div>

						{/* Desktop / tablet: accordion */}
						<Accordion
							type="multiple"
							defaultValue={["variables"]}
							className="hidden w-full gap-0 sm:block"
						>
							<AccordionItem
								value="variables"
								className="border-b-0"
							>
								<AccordionTrigger className="py-2.5 text-sm hover:no-underline [&>svg]:ml-2">
									Variables
								</AccordionTrigger>
								<AccordionContent className="pb-3">
									<div className="space-y-3">
										{/* <p className="text-xs text-pretty text-muted-foreground">
											Values for session variables used in
											this preview.
										</p> */}
										{hasUnsavedVariables ? (
											<p className="text-xs text-amber-600 dark:text-amber-500">
												Save draft to test new variables
												in preview.
											</p>
										) : null}
										<div className="space-y-3">
											{definedVariables.map(
												(variable) => (
													<div
														key={variable.name}
														className="space-y-1.5"
													>
														<Label
															htmlFor={`preview-var-${variable.name}`}
															className="text-xs text-muted-foreground"
														>
															{variable.name}
															{variable.required ? (
																<span className="text-destructive">
																	{" "}
																	*
																</span>
															) : null}
															<span className="ml-1.5 font-normal">
																(
																{
																	variable.variable_type
																}
																)
															</span>
														</Label>
														<VariableInput
															variable={variable}
															value={
																variableValues[
																	variable
																		.name
																] ?? ""
															}
															onChange={(value) =>
																updateVariableValue(
																	variable.name,
																	value,
																)
															}
															onUpload={(file) =>
																void handleUpload(
																	variable.name,
																	file,
																)
															}
															uploading={
																uploadingField ===
																variable.name
															}
														/>
													</div>
												),
											)}
										</div>
									</div>
								</AccordionContent>
							</AccordionItem>
						</Accordion>
					</>
				) : hasUnsavedVariables ? (
					<p className="text-xs text-amber-600 dark:text-amber-500">
						Save draft to test new variables in preview.
					</p>
				) : null}
			</SessionPrejoinLobby>
		</div>
	);
}
