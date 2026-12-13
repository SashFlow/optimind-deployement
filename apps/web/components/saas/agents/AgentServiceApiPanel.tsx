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
import { Spinner } from "@repo/ui/spinner";
import { orpc } from "@shared/lib/orpc-query-utils";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
	BookOpenIcon,
	CopyIcon,
	ExternalLinkIcon,
	KeyRoundIcon,
	Trash2Icon,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

type ApiKeyRow = {
	id: string;
	name: string;
	prefix: string;
	createdAt: string | Date;
	lastUsedAt: string | Date | null;
};

function maskKey(prefix: string) {
	return `${prefix}…`;
}

function formatTimestamp(value: string | Date | null | undefined) {
	if (!value) {
		return "Never";
	}
	const date = value instanceof Date ? value : new Date(value);
	if (Number.isNaN(date.getTime())) {
		return "Never";
	}
	return date.toLocaleString();
}

async function copyText(value: string, successMessage: string) {
	try {
		await navigator.clipboard.writeText(value);
		toast.success(successMessage);
	} catch {
		toast.error("Could not copy");
	}
}

export function AgentServiceApiPanel({
	agentId,
	canManage,
}: {
	agentId: string;
	canManage: boolean;
}) {
	const queryClient = useQueryClient();
	const [keysOpen, setKeysOpen] = useState(false);
	const [createOpen, setCreateOpen] = useState(false);
	const [keyName, setKeyName] = useState("Secret key");
	const [createdSecret, setCreatedSecret] = useState<string | null>(null);

	const baseUrl = useMemo(() => {
		if (typeof window === "undefined") {
			return "/api/v1";
		}
		return `${window.location.origin}/api/v1`;
	}, []);

	const docsUrl = useMemo(() => {
		if (typeof window === "undefined") {
			return "/api/v1/docs";
		}
		return `${window.location.origin}/api/v1/docs`;
	}, []);

	const keysQuery = useQuery(
		orpc.agents.listApiKeys.queryOptions({
			input: { id: agentId },
		}),
	);

	const keys: ApiKeyRow[] = (keysQuery.data?.keys ?? []).map((key) => ({
		id: key.id,
		name: key.name,
		prefix: key.prefix,
		createdAt: key.createdAt,
		lastUsedAt: key.lastUsedAt,
	}));
	const maxKeys = keysQuery.data?.maxKeys ?? 10;
	const listKey = orpc.agents.listApiKeys.key({ input: { id: agentId } });

	const createMutation = useMutation(
		orpc.agents.createApiKey.mutationOptions({
			onSuccess: async (data) => {
				setCreatedSecret(data.key.secret);
				setCreateOpen(false);
				setKeyName("Secret key");
				await queryClient.invalidateQueries({ queryKey: listKey });
				toast.success("API key created");
			},
			onError: (error) => {
				toast.error(error.message || "Could not create API key");
			},
		}),
	);

	const revokeMutation = useMutation(
		orpc.agents.revokeApiKey.mutationOptions({
			onSuccess: async () => {
				await queryClient.invalidateQueries({ queryKey: listKey });
				toast.success("API key revoked");
			},
			onError: (error) => {
				toast.error(error.message || "Could not revoke API key");
			},
		}),
	);

	return (
		<div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-6">
			<div className="rounded-2xl border bg-card p-6 shadow-sm ring-1 ring-black/5">
				<div className="flex items-start justify-between gap-4">
					<div className="flex items-start gap-3">
						<div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
							<KeyRoundIcon className="size-5" />
						</div>
						<div>
							<h2 className="font-semibold text-lg tracking-tight">
								Backend Service API
							</h2>
							<p className="mt-1 text-sm text-muted-foreground">
								Integrate this agent into your services over
								HTTP.
							</p>
						</div>
					</div>
					<div className="flex items-center gap-2 text-xs font-medium text-emerald-600">
						<span className="size-2 rounded-full bg-emerald-500" />
						IN SERVICE
					</div>
				</div>

				<div className="mt-6 space-y-2">
					<Label htmlFor="service-api-base">API Endpoint</Label>
					<div className="flex gap-2">
						<Input
							id="service-api-base"
							readOnly
							value={baseUrl}
							className="font-mono text-sm"
						/>
						<Button
							type="button"
							variant="outline"
							size="icon"
							onClick={() =>
								void copyText(baseUrl, "Endpoint copied")
							}
						>
							<CopyIcon className="size-4" />
						</Button>
					</div>
				</div>

				<div className="mt-6 flex flex-wrap gap-3">
					<Button
						type="button"
						variant="outline"
						onClick={() => setKeysOpen(true)}
					>
						<KeyRoundIcon className="size-4" />
						API Key
						<span className="ml-1 rounded-full bg-muted px-2 py-0.5 text-xs tabular-nums">
							{keys.length}
						</span>
					</Button>
					<Button type="button" variant="outline" asChild>
						<a href={docsUrl} target="_blank" rel="noreferrer">
							<BookOpenIcon className="size-4" />
							API Reference
							<ExternalLinkIcon className="size-3.5 opacity-70" />
						</a>
					</Button>
				</div>
			</div>

			<Dialog open={keysOpen} onOpenChange={setKeysOpen}>
				<DialogContent className="max-w-lg">
					<DialogHeader>
						<DialogTitle>API Key</DialogTitle>
						<DialogDescription>
							To prevent API abuse, protect your API Key. Avoid
							using it as plain text in front-end code.
						</DialogDescription>
					</DialogHeader>

					<p className="text-sm text-muted-foreground">
						You can create up to {maxKeys} API keys.
					</p>

					{keysQuery.isLoading ? (
						<div className="flex items-center gap-2 py-6 text-sm text-muted-foreground">
							<Spinner className="size-4" />
							Loading keys…
						</div>
					) : keys.length === 0 ? (
						<p className="rounded-lg border border-dashed px-4 py-8 text-center text-sm text-muted-foreground">
							No API keys yet.
						</p>
					) : (
						<div className="overflow-hidden rounded-lg border">
							<table className="w-full text-sm">
								<thead className="bg-muted/50 text-left text-muted-foreground">
									<tr>
										<th className="px-3 py-2 font-medium">
											Secret Key
										</th>
										<th className="px-3 py-2 font-medium">
											Created
										</th>
										<th className="px-3 py-2 font-medium">
											Last Used
										</th>
										<th className="px-3 py-2 font-medium" />
									</tr>
								</thead>
								<tbody>
									{keys.map((key) => (
										<tr key={key.id} className="border-t">
											<td className="px-3 py-2 font-mono">
												{maskKey(key.prefix)}
											</td>
											<td className="px-3 py-2 text-muted-foreground">
												{formatTimestamp(key.createdAt)}
											</td>
											<td className="px-3 py-2 text-muted-foreground">
												{formatTimestamp(
													key.lastUsedAt,
												)}
											</td>
											<td className="px-3 py-2 text-right">
												{canManage ? (
													<Button
														type="button"
														variant="ghost"
														size="icon"
														className="text-destructive"
														disabled={
															revokeMutation.isPending
														}
														onClick={() => {
															if (
																!window.confirm(
																	"Revoke this API key? Existing integrations will stop working.",
																)
															) {
																return;
															}
															revokeMutation.mutate(
																{
																	id: agentId,
																	keyId: key.id,
																},
															);
														}}
													>
														<Trash2Icon className="size-4" />
													</Button>
												) : null}
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					)}

					<DialogFooter className="sm:justify-between">
						{canManage ? (
							<Button
								type="button"
								onClick={() => setCreateOpen(true)}
								disabled={keys.length >= maxKeys}
							>
								+ Create new Secret key
							</Button>
						) : (
							<span />
						)}
						<Button
							type="button"
							variant="outline"
							onClick={() => setKeysOpen(false)}
						>
							Close
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>

			<Dialog
				open={createOpen}
				onOpenChange={(open) => {
					setCreateOpen(open);
					if (!open) {
						setKeyName("Secret key");
					}
				}}
			>
				<DialogContent className="max-w-md">
					<DialogHeader>
						<DialogTitle>Create Secret key</DialogTitle>
						<DialogDescription>
							The full key is shown only once after creation.
						</DialogDescription>
					</DialogHeader>
					<div className="space-y-2">
						<Label htmlFor="api-key-name">Name</Label>
						<Input
							id="api-key-name"
							value={keyName}
							onChange={(event) => setKeyName(event.target.value)}
							placeholder="Secret key"
						/>
					</div>
					<DialogFooter>
						<Button
							type="button"
							variant="outline"
							onClick={() => setCreateOpen(false)}
						>
							Cancel
						</Button>
						<Button
							type="button"
							disabled={
								createMutation.isPending || !keyName.trim()
							}
							onClick={() =>
								createMutation.mutate({
									id: agentId,
									name: keyName.trim(),
								})
							}
						>
							{createMutation.isPending ? (
								<>
									<Spinner className="size-4" />
									Creating…
								</>
							) : (
								"Create"
							)}
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>

			<Dialog
				open={Boolean(createdSecret)}
				onOpenChange={(open) => {
					if (!open) {
						setCreatedSecret(null);
					}
				}}
			>
				<DialogContent className="max-w-md">
					<DialogHeader>
						<DialogTitle>Copy your API key</DialogTitle>
						<DialogDescription>
							Store this key securely. You will not be able to see
							it again.
						</DialogDescription>
					</DialogHeader>
					<div className="flex gap-2">
						<Input
							readOnly
							value={createdSecret ?? ""}
							className="font-mono text-sm"
						/>
						<Button
							type="button"
							variant="outline"
							size="icon"
							onClick={() =>
								createdSecret &&
								void copyText(createdSecret, "API key copied")
							}
						>
							<CopyIcon className="size-4" />
						</Button>
					</div>
					<DialogFooter>
						<Button
							type="button"
							onClick={() => setCreatedSecret(null)}
						>
							Done
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}
