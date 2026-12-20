import { z } from "zod";
import { AVATARS_PROVIDERS } from "../../catalog/data";
import {
	collectDispatchToolIds,
	resolveOrgToolsByIds,
} from "../../tools/lib/org-tools";
import {
	migrateModalitiesToPrebuiltTools,
	normalizePrebuiltTools,
	resolvePrebuiltToolDefinitions,
	syncSessionModalitiesFromPrebuiltTools,
} from "../../tools/lib/prebuilt-tools";
import { type DispatchEndUser, prepareConfigForDispatch } from "./merge-prompt";

export const dispatchSourceSchema = z.enum([
	"web",
	"campaign",
	"reschedule",
	"inbound",
	"phone",
]);

export const dispatchMetadataSchema = z.object({
	organization_id: z.string().min(1),
	agent_id: z.string().min(1),
	agent_version_id: z.string().min(1),
	session_id: z.string().min(1),
	config: z.record(z.string(), z.unknown()).default({}),
	source: dispatchSourceSchema.default("web"),
	campaign_id: z.string().nullable().optional(),
	campaign_contact_id: z.string().nullable().optional(),
	phone_number: z.string().nullable().optional(),
	from_number: z.string().nullable().optional(),
	sip_trunk_id: z.string().nullable().optional(),
	livekit_sip_trunk_id: z.string().nullable().optional(),
	direction: z.enum(["NONE", "INBOUND", "OUTBOUND", "WEB"]).default("NONE"),
	channel: z.enum(["WEB", "SIP", "PHONE"]).default("WEB"),
	contact_metadata: z.record(z.string(), z.unknown()).default({}),
	end_user: z
		.object({ id: z.string().min(1), name: z.string() })
		.nullable()
		.optional(),
	recording_enabled: z.boolean().default(false),
	egress_mode: z
		.enum(["track", "room_composite", "composite_participant"])
		.default("track"),
});

export type DispatchMetadata = z.infer<typeof dispatchMetadataSchema>;

/**
 * Resolve which avatar plugin (anam / arkit) an avatar id belongs to.
 * Catalog avatars resolve from the catalog; older configs may have saved the
 * avatar id without a provider id, so fall back to whatever was stored.
 */
export function resolveAvatarProviderId(
	externalAvatarId: unknown,
	savedProviderId: unknown,
): string | null {
	if (typeof externalAvatarId !== "string" || !externalAvatarId) {
		return typeof savedProviderId === "string" ? savedProviderId : null;
	}

	const catalogProviderId = AVATARS_PROVIDERS.find((provider) =>
		provider.avatars.some((item) => item.id === externalAvatarId),
	)?.id;

	return (
		catalogProviderId ??
		(typeof savedProviderId === "string" ? savedProviderId : null)
	);
}

/**
 * Ensure `config.avatar.provider_id` is set so the worker knows which avatar
 * plugin to start.
 */
function resolveAvatarProvider(
	config: Record<string, unknown>,
): Record<string, unknown> {
	const avatar = config.avatar;
	if (!avatar || typeof avatar !== "object" || Array.isArray(avatar)) {
		return config;
	}

	const avatarRecord = avatar as Record<string, unknown>;
	const externalAvatarId = avatarRecord.external_avatar_id;
	if (typeof externalAvatarId !== "string" || !externalAvatarId) {
		return config;
	}

	return {
		...config,
		avatar: {
			...avatarRecord,
			provider_id: resolveAvatarProviderId(
				externalAvatarId,
				avatarRecord.provider_id,
			),
		},
	};
}

/**
 * Align session_modalities UI flags with `prebuilt_tools` so the join/embed
 * client registers the same OTP / capture / cognition overlays the worker has.
 */
export function resolvePrebuiltSessionConfig(config: Record<string, unknown>): {
	prebuilt: ReturnType<typeof normalizePrebuiltTools>;
	session_modalities: unknown;
} {
	const modalitiesRaw =
		config.session_modalities &&
		typeof config.session_modalities === "object" &&
		!Array.isArray(config.session_modalities)
			? (config.session_modalities as Record<string, unknown>)
			: null;
	const prebuilt = migrateModalitiesToPrebuiltTools(
		normalizePrebuiltTools(config.prebuilt_tools),
		modalitiesRaw,
	);
	return {
		prebuilt,
		session_modalities: modalitiesRaw
			? syncSessionModalitiesFromPrebuiltTools(modalitiesRaw, prebuilt)
			: config.session_modalities,
	};
}

/**
 * Build dispatch metadata with:
 * - mega prompt in config.instructions (variables substituted)
 * - full tool definitions in config.tool_definitions (resolved from org tools by ID)
 */
export async function buildDispatchMetadata(
	input: Omit<z.input<typeof dispatchMetadataSchema>, "end_user"> & {
		end_user?: DispatchEndUser | null;
	},
): Promise<DispatchMetadata> {
	const contactMetadata = input.contact_metadata ?? {};
	const rawConfig = resolveAvatarProvider(
		input.config && typeof input.config === "object"
			? (input.config as Record<string, unknown>)
			: {},
	);

	const toolIds = collectDispatchToolIds(rawConfig);
	const orgToolDefinitions = await resolveOrgToolsByIds(
		input.organization_id,
		toolIds,
	);
	const { prebuilt, session_modalities: syncedModalities } =
		resolvePrebuiltSessionConfig(rawConfig);
	const prebuiltToolDefinitions = resolvePrebuiltToolDefinitions(
		prebuilt,
		typeof input.agent_id === "string" ? input.agent_id : "",
	);
	const configWithPrebuilt = {
		...rawConfig,
		prebuilt_tools: prebuilt,
		session_modalities: syncedModalities,
	};
	const toolDefinitions = [...orgToolDefinitions, ...prebuiltToolDefinitions];

	return dispatchMetadataSchema.parse({
		...input,
		config: prepareConfigForDispatch(configWithPrebuilt, contactMetadata, {
			toolDefinitions,
			endUser: input.end_user ?? undefined,
		}),
		contact_metadata: contactMetadata,
		end_user: input.end_user
			? { id: input.end_user.id, name: input.end_user.name }
			: null,
	});
}

export function serializeDispatchMetadata(metadata: DispatchMetadata): string {
	return JSON.stringify(metadata);
}

export { prepareConfigForDispatch } from "./merge-prompt";
