"use client";

import {
	FolderTabs,
	FolderTabsActions,
	FolderTabsBack,
	FolderTabsBar,
	FolderTabsContent,
	FolderTabsList,
	FolderTabsTrigger,
} from "@repo/ui/folder-tabs";
import { useEffect, useState } from "react";
import AgentAccessControlPage from "@/components/saas/agents/AgentAccessControlPage";
import AgentConfigurePage from "@/components/saas/agents/AgentConfigurePage";
import AgentLogsPage from "@/components/saas/agents/AgentLogsPage";
import AgentMonitorPage from "@/components/saas/agents/AgentMonitorPage";
import AgentPlaygroundPage from "@/components/saas/agents/AgentPlaygroundPage";
import { useActiveOrganization } from "@/context/ActiveOrganizationProvider";

export default function AgentDetailLayout() {
	const [tab, setTab] = useState("dashboard");
	const { activeOrganizationUserRole } = useActiveOrganization();
	const canEditAgent = activeOrganizationUserRole !== "member";
	const canManageAccessControl = canEditAgent;

	useEffect(() => {
		if (!canManageAccessControl && tab === "access-control") {
			setTab("dashboard");
		}
		if (!canManageAccessControl && tab === "playground") {
			setTab("dashboard");
		}
	}, [canManageAccessControl, tab]);

	return (
		<FolderTabs
			value={tab}
			onValueChange={setTab}
			className="min-h-0 flex-1"
		>
			<FolderTabsBar>
				<FolderTabsBack href="/app/agents" />
				<FolderTabsList>
					<FolderTabsTrigger value="dashboard">
						Dashboard
					</FolderTabsTrigger>
					<FolderTabsTrigger value="configure">
						Agent
					</FolderTabsTrigger>
					<FolderTabsTrigger value="sessions">
						Sessions
					</FolderTabsTrigger>
					{canManageAccessControl ? (
						<FolderTabsTrigger value="access-control">
							Access Control
						</FolderTabsTrigger>
					) : null}
				</FolderTabsList>
				{canManageAccessControl ? (
					<FolderTabsActions>
						<FolderTabsList className="flex-none overflow-visible">
							<FolderTabsTrigger
								value="playground"
								className="bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
							>
								Playground
							</FolderTabsTrigger>
						</FolderTabsList>
					</FolderTabsActions>
				) : null}
			</FolderTabsBar>
			<FolderTabsContent value="configure" scrollable={false}>
				<AgentConfigurePage />
			</FolderTabsContent>
			<FolderTabsContent value="dashboard">
				<AgentMonitorPage
					onEditAgent={
						canEditAgent ? () => setTab("configure") : undefined
					}
				/>
			</FolderTabsContent>
			<FolderTabsContent value="sessions" scrollable={false}>
				<AgentLogsPage />
			</FolderTabsContent>
			{canManageAccessControl ? (
				<FolderTabsContent
					value="access-control"
					scrollable={false}
					className="p-0"
				>
					<AgentAccessControlPage />
				</FolderTabsContent>
			) : null}
			{canManageAccessControl ? (
				<FolderTabsContent
					value="playground"
					scrollable={false}
					className="p-0"
				>
					<AgentPlaygroundPage />
				</FolderTabsContent>
			) : null}
		</FolderTabs>
	);
}
