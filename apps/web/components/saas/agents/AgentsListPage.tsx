"use client";

import {
	FolderTabs,
	FolderTabsActions,
	FolderTabsBar,
	FolderTabsContent,
	FolderTabsList,
	FolderTabsTrigger,
} from "@repo/ui/folder-tabs";
import { ResourceCreateDialog } from "@saas/app/ResourceCreateDialog";
import { ResourcePage } from "@saas/app/ResourcePage";
import { orpcClient } from "@shared/lib/orpc-client";
import { orpc } from "@shared/lib/orpc-query-utils";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AudioWaveformIcon, PlusIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import * as React from "react";
import { toast } from "sonner";
import { useActiveOrganization } from "@/context/ActiveOrganizationProvider";
import { createDefaultAgentConfig } from "@/lib/agent-config";
import type { AgentExportPayload } from "@/lib/agent-export";
import {
	agentExportFilename,
	buildAgentExportPayload,
	downloadAgentExportFile,
	readAgentExportFile,
	remapAgentExportToolIds,
	sanitizeAgentConfigForImport,
} from "@/lib/agent-export";

export function AgentsListPage() {
	const router = useRouter();
	const queryClient = useQueryClient();
	const { activeOrganization, activeOrganizationUserRole } =
		useActiveOrganization();
	const organizationId = activeOrganization?.id ?? "";
	const canCreateAgents = activeOrganizationUserRole !== "member";
	const [creating, setCreating] = React.useState(false);

	const agentsQuery = useQuery({
		...orpc.agents.list.queryOptions({
			input: { organizationId },
		}),
		enabled: !!organizationId,
	});

	const listQueryKey = orpc.agents.list.key({
		input: { organizationId },
	});

	const createMutation = useMutation(
		orpc.agents.create.mutationOptions({
			onError: (error) => {
				toast.error(error.message || "Failed to create agent");
			},
		}),
	);

	const updateMutation = useMutation(
		orpc.agents.update.mutationOptions({
			onSuccess: async () => {
				await queryClient.invalidateQueries({
					queryKey: listQueryKey,
				});
				toast.success("Agent updated");
			},
			onError: (error) => {
				toast.error(error.message || "Failed to update agent");
			},
		}),
	);

	const deleteMutation = useMutation(
		orpc.agents.update.mutationOptions({
			onSuccess: async () => {
				await queryClient.invalidateQueries({
					queryKey: listQueryKey,
				});
				toast.success("Agent deleted");
			},
			onError: (error) => {
				toast.error(error.message || "Failed to delete agent");
			},
		}),
	);

	const duplicateMutation = useMutation(
		orpc.agents.duplicate.mutationOptions({
			onSuccess: async () => {
				await queryClient.invalidateQueries({
					queryKey: listQueryKey,
				});
				toast.success("Agent duplicated");
			},
			onError: (error) => {
				toast.error(error.message || "Failed to duplicate agent");
			},
		}),
	);

	async function downloadAgent(agentId: string, agentName: string) {
		try {
			const [{ agent }, { tools }] = await Promise.all([
				orpcClient.agents.get({ id: agentId }),
				orpcClient.tools.list({ organizationId, agentId }),
			]);

			const draftConfig = agent.draftVersion?.config ?? {};

			const payload = buildAgentExportPayload({
				name: agent.name,
				description: agent.description,
				config: draftConfig,
				tools,
			});

			await downloadAgentExportFile(
				agentExportFilename(agentName),
				payload,
			);
			toast.success("Encrypted agent download started");
		} catch (error) {
			toast.error(
				error instanceof Error
					? error.message
					: "Failed to download agent",
			);
		}
	}

	async function recreateAgentFromExport(
		name: string,
		description: string,
		imported?: AgentExportPayload,
	) {
		if (!organizationId) {
			return;
		}

		setCreating(true);
		try {
			if (!imported) {
				const data = await createMutation.mutateAsync({
					organizationId,
					name,
					description: description || undefined,
					config: createDefaultAgentConfig(),
				});
				await queryClient.invalidateQueries({
					queryKey: listQueryKey,
				});
				toast.success("Agent created");
				router.push(`/app/agents/${data.agent.id}`);
				return;
			}

			const sanitized = sanitizeAgentConfigForImport(imported.config);
			const created = await createMutation.mutateAsync({
				organizationId,
				name,
				description: description || undefined,
				config: sanitized,
			});

			try {
				const toolIdMap = new Map<string, string>();
				for (const tool of imported.tools) {
					const { tool: createdTool } = await orpcClient.tools.create(
						{
							organizationId,
							agentId: created.agent.id,
							name: tool.name,
							description: tool.description,
							tool_type: tool.tool_type,
							config: tool.config,
							parameters_schema: tool.parameters_schema,
						},
					);
					toolIdMap.set(tool.id, createdTool.id);
				}

				if (toolIdMap.size > 0) {
					const remapped = remapAgentExportToolIds(
						sanitized,
						toolIdMap,
					);
					await orpcClient.agents.updateConfig({
						id: created.agent.id,
						config: remapped,
					});
				}
			} catch (error) {
				toast.error(
					error instanceof Error
						? `Agent created, but tools failed to import: ${error.message}`
						: "Agent created, but tools failed to import",
				);
				await queryClient.invalidateQueries({
					queryKey: listQueryKey,
				});
				router.push(`/app/agents/${created.agent.id}`);
				throw error;
			}

			await queryClient.invalidateQueries({
				queryKey: listQueryKey,
			});
			toast.success("Agent recreated from file");
			router.push(`/app/agents/${created.agent.id}`);
		} finally {
			setCreating(false);
		}
	}

	const agents = agentsQuery.data?.agents ?? [];
	const isLoading = !organizationId || agentsQuery.isPending;

	const createDialog = canCreateAgents ? (
		<ResourceCreateDialog<AgentExportPayload>
			title="Create agent"
			description="Add a new voice agent to this organization, or upload an exported agent file from another org."
			namePlaceholder="Support agent"
			descriptionPlaceholder="What should this agent handle?"
			submitLabel="Create agent"
			loading={creating || createMutation.isPending}
			trigger={
				<button type="button">
					<PlusIcon className="size-4" />
					Create
				</button>
			}
			importFile={{
				label: "Import from another org (optional)",
				buttonLabel: "Upload agent file",
				submitLabel: "Recreate agent",
				accept: ".optimind-agent,application/octet-stream",
				hint: "Use a downloaded encrypted .optimind-agent file. Knowledge bases and org avatars must be re-linked after import.",
				parse: async (file) => {
					const data = await readAgentExportFile(file);
					return {
						name: data.name,
						description: data.description ?? "",
						data,
					};
				},
			}}
			onCreate={recreateAgentFromExport}
		/>
	) : null;

	return (
		<FolderTabs defaultValue="agents" className="h-full">
			<FolderTabsBar>
				<FolderTabsList>
					<FolderTabsTrigger value="agents">Agents</FolderTabsTrigger>
				</FolderTabsList>
				{createDialog ? (
					<FolderTabsActions>{createDialog}</FolderTabsActions>
				) : null}
			</FolderTabsBar>
			<FolderTabsContent value="agents">
				<ResourcePage
					isLoading={isLoading}
					items={agents.map((agent) => ({
						id: agent.id,
						title: agent.name,
						description: agent.description ?? "",
						status:
							agent.status === "ACTIVE" ? "Active" : "Inactive",
						meta: new Date(agent.updatedAt).toLocaleDateString(),
						icon: <AudioWaveformIcon className="size-4" />,
						href: `/app/agents/${agent.id}`,
						onEdit: async (name, description) => {
							await updateMutation.mutateAsync({
								id: agent.id,
								name,
								description: description || null,
							});
						},
						onDuplicate: async () => {
							await duplicateMutation.mutateAsync({
								id: agent.id,
							});
						},
						onDownload: async () => {
							await downloadAgent(agent.id, agent.name);
						},
						onDelete: async () => {
							await deleteMutation.mutateAsync({
								id: agent.id,
								status: "DELETED",
							});
						},
					}))}
					searchPlaceholder="Search agents"
					empty={{
						icon: <AudioWaveformIcon className="size-8" />,
						title: "No agents yet",
						description:
							"Create your first agent to start taking calls.",
					}}
				/>
			</FolderTabsContent>
		</FolderTabs>
	);
}
