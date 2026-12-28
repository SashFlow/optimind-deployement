"use client";

import { Button } from "@repo/ui/button";
import { Input } from "@repo/ui/input";
import { Label } from "@repo/ui/label";
import { orpc } from "@shared/lib/orpc-query-utils";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CheckIcon, CopyIcon, PlusIcon, XIcon } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

function absoluteUrl(path: string) {
	if (typeof window === "undefined") {
		return path;
	}
	try {
		return new URL(path, window.location.origin).toString();
	} catch {
		return path;
	}
}

function siteOrigin() {
	if (typeof window === "undefined") {
		return "https://app.sashflow.com";
	}
	return window.location.origin;
}

async function copyText(value: string, successMessage: string) {
	try {
		await navigator.clipboard.writeText(value);
		toast.success(successMessage);
	} catch {
		toast.error("Could not copy");
	}
}

function normalizeDomainInput(value: string): string | null {
	const raw = value.trim().toLowerCase();
	if (!raw) {
		return null;
	}
	try {
		if (raw.includes("://")) {
			return new URL(raw).host.toLowerCase() || null;
		}
	} catch {
		return null;
	}
	const host = raw
		.split("/")[0]
		?.split("?")[0]
		?.replace(/^\.+|\.+$/g, "");
	if (!host || host.includes(" ") || host.includes("@")) {
		return null;
	}
	return host;
}

export function AgentEmbedPanel({ agentId }: { agentId: string }) {
	const queryClient = useQueryClient();
	const [copied, setCopied] = useState(false);
	const [domainDraft, setDomainDraft] = useState("");
	const [domains, setDomains] = useState<string[]>([]);
	const provisionStarted = useRef(false);
	const domainsHydrated = useRef(false);

	const agentQuery = useQuery(
		orpc.agents.get.queryOptions({
			input: { id: agentId },
		}),
	);

	const agentKey = orpc.agents.get.key({ input: { id: agentId } });

	const ensureEmbedMutation = useMutation(
		orpc.agents.update.mutationOptions({
			onSuccess: async () => {
				await queryClient.invalidateQueries({ queryKey: agentKey });
			},
			onError: (error) => {
				provisionStarted.current = false;
				toast.error(error.message || "Failed to provision embed");
			},
		}),
	);

	const saveDomainsMutation = useMutation(
		orpc.agents.update.mutationOptions({
			onSuccess: async () => {
				await queryClient.invalidateQueries({ queryKey: agentKey });
				toast.success("Allowed domains saved");
			},
			onError: (error) => {
				toast.error(error.message || "Failed to save domains");
			},
		}),
	);

	const agent = agentQuery.data?.agent;
	const token = agent?.token ?? null;
	const needsProvision = Boolean(agent) && (!token || !agent?.embedEnabled);

	useEffect(() => {
		if (!needsProvision || provisionStarted.current) {
			return;
		}
		provisionStarted.current = true;
		ensureEmbedMutation.mutate({
			id: agentId,
			ensureEmbedToken: true,
		});
	}, [agentId, needsProvision, ensureEmbedMutation.mutate]);

	useEffect(() => {
		if (!agent || domainsHydrated.current) {
			return;
		}
		domainsHydrated.current = true;
		setDomains([...(agent.embedAllowedDomains ?? [])]);
	}, [agent]);

	const scriptSnippet = useMemo(() => {
		if (!token || !agent) {
			return null;
		}
		const baseUrl = siteOrigin();
		const scriptSrc = absoluteUrl("/embed/v1.js");
		return `<div id="voiceai"></div>
<script src="${scriptSrc}"></script>
<script>
  VoiceAI.init({
    token: "${token}",
    agentId: "${agent.id}",
    baseUrl: "${baseUrl}",
    container: "#voiceai",
    externalId: "YOUR_USER_ID",
    onSessionStart: ({ sessionId }) => console.log("session", sessionId),
    metadata: {
      customer_name: "John Doe",
      policy_number: "POL-123456",
      language: "en"
    },
    ui: {
      theme: "light"
    }
  });
</script>`;
	}, [token, agent]);

	const savedDomains = agent?.embedAllowedDomains ?? [];
	const domainsDirty =
		domains.length !== savedDomains.length ||
		domains.some((d, i) => d !== savedDomains[i]);

	function addDomain() {
		const host = normalizeDomainInput(domainDraft);
		if (!host) {
			toast.error("Enter a hostname like example.com or localhost:3000");
			return;
		}
		if (domains.includes(host)) {
			toast.error("Domain already added");
			return;
		}
		setDomains((prev) => [...prev, host]);
		setDomainDraft("");
	}

	function removeDomain(host: string) {
		setDomains((prev) => prev.filter((d) => d !== host));
	}

	async function handleCopySnippet(value: string) {
		await copyText(value, "Embed script copied");
		setCopied(true);
		window.setTimeout(() => setCopied(false), 1500);
	}

	if (agentQuery.isLoading || (needsProvision && !token)) {
		return (
			<p className="text-sm text-muted-foreground">Preparing embed…</p>
		);
	}

	if (!scriptSnippet || !agent) {
		return (
			<p className="text-sm text-muted-foreground">
				Could not load embed details.
			</p>
		);
	}

	const hasPublishedVersion = Boolean(agent.publishedVersionId);

	return (
		<div className="mx-auto flex w-full flex-col gap-6">
			<div className="space-y-1">
				<h2 className="font-semibold text-lg">Embed</h2>
				<p className="text-sm text-muted-foreground">
					Add the VoiceAI script to your site. Sessions are created
					with your public embed token and open the same join
					experience as the Service API. Only allowlisted domains can
					initialize embeds.
				</p>
			</div>

			{!hasPublishedVersion ? (
				<p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-sm text-amber-800 dark:text-amber-200">
					Publish the agent before guests can start embed sessions.
				</p>
			) : null}

			{domains.length === 0 ? (
				<p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-sm text-amber-800 dark:text-amber-200">
					Add at least one allowed domain below. An empty allowlist
					blocks all embed initializations.
				</p>
			) : null}

			<div className="space-y-3">
				<div className="space-y-1">
					<Label htmlFor="embed-domain">Allowed domains</Label>
					<p className="text-xs text-muted-foreground">
						Hostnames only e.g.{" "}
						<code className="rounded bg-muted px-1 py-0.5">
							example.com
						</code>
					</p>
				</div>
				<div className="flex flex-col gap-2 sm:flex-row">
					<Input
						id="embed-domain"
						value={domainDraft}
						onChange={(e) => setDomainDraft(e.target.value)}
						placeholder="example.com"
						onKeyDown={(e) => {
							if (e.key === "Enter") {
								e.preventDefault();
								addDomain();
							}
						}}
					/>
					<Button
						type="button"
						variant="outline"
						onClick={addDomain}
						className="shrink-0"
					>
						<PlusIcon className="size-3.5" />
						Add
					</Button>
				</div>
				{domains.length > 0 ? (
					<ul className="flex flex-wrap gap-2">
						{domains.map((host) => (
							<li
								key={host}
								className="inline-flex items-center gap-1 rounded-full border bg-muted/40 px-2.5 py-1 font-mono text-xs"
							>
								{host}
								<button
									type="button"
									className="rounded-full p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground"
									onClick={() => removeDomain(host)}
									aria-label={`Remove ${host}`}
								>
									<XIcon className="size-3" />
								</button>
							</li>
						))}
					</ul>
				) : (
					<p className="text-sm text-muted-foreground">
						No domains yet.
					</p>
				)}
				<div>
					<Button
						type="button"
						size="sm"
						disabled={
							!domainsDirty || saveDomainsMutation.isPending
						}
						onClick={() =>
							saveDomainsMutation.mutate({
								id: agentId,
								embedAllowedDomains: domains,
							})
						}
					>
						{saveDomainsMutation.isPending
							? "Saving…"
							: "Save domains"}
					</Button>
				</div>
			</div>

			<div className="space-y-2">
				<div className="flex items-center justify-between gap-2">
					<p className="text-sm font-medium">Script snippet</p>
					<Button
						type="button"
						size="sm"
						variant="outline"
						onClick={() => void handleCopySnippet(scriptSnippet)}
					>
						{copied ? (
							<CheckIcon className="size-3.5" />
						) : (
							<CopyIcon className="size-3.5" />
						)}
						Copy
					</Button>
				</div>
				<pre className="overflow-x-auto rounded-xl border bg-muted/40 p-3 font-mono text-xs leading-relaxed whitespace-pre-wrap">
					{scriptSnippet}
				</pre>
			</div>

			<div className="space-y-2 text-sm text-muted-foreground">
				<p className="font-medium text-foreground">Init options</p>
				<ul className="list-disc space-y-1 pl-5">
					<li>
						<span className="font-mono text-xs">token</span> —
						public embed token for this agent
					</li>
					<li>
						<span className="font-mono text-xs">agentId</span> —
						must match the agent that owns the token
					</li>
					<li>
						<span className="font-mono text-xs">metadata</span> —
						contact / template variables for the session
					</li>
					<li>
						<span className="font-mono text-xs">ui.theme</span> —{" "}
						<code className="rounded bg-muted px-1 py-0.5 text-xs">
							light
						</code>{" "}
						or{" "}
						<code className="rounded bg-muted px-1 py-0.5 text-xs">
							dark
						</code>
					</li>
					<li>
						<span className="font-mono text-xs">container</span> —
						optional CSS selector or element to mount into
					</li>
				</ul>
			</div>
		</div>
	);
}
