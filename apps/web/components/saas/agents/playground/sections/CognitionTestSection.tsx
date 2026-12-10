"use client";

import { Button } from "@repo/ui/button";
import { useState } from "react";
import { toast } from "sonner";
import { ConfirmationDialog } from "@/components/saas/agents/session/confirmation-popover";
import { PlaygroundSplitLayout } from "../PlaygroundSplitLayout";

const DEMO_CONFIRMATION_PROMPT = `Please review your answers below and confirm they are correct:

1. Q: Annual income, premium, and payment term. A: Customer confirmed annual income of seven lakh, premium of fifty thousand, payment term of seven years.
2. Q: Maturity period for the policy. A: Customer confirmed a maturity period of fifteen years.
3. Q: Mode of premium payment. A: Customer confirmed annual mode of premium payment.
4. Q: Nominee name and relationship. A: Customer confirmed nominee as spouse, named Priya Sharma.
5. Q: Any existing life insurance policies. A: Customer confirmed no other existing life insurance policies.
6. Q: Tobacco or nicotine use in the last twelve months. A: Customer confirmed no tobacco or nicotine use.
7. Q: Any hospitalization in the last three years. A: Customer confirmed no hospitalization in the last three years.
8. Q: Current occupation and nature of work. A: Customer confirmed occupation as software engineer, desk-based office work.
9. Q: Preferred communication language. A: Customer confirmed English as the preferred language.

I confirm that these answers are true and complete.`;

const DEMO_CONFIRMATION_ACCEPT_LABEL = "I confirm these answers are correct.";

type CognitionResult = {
	decision: "accepted" | "declined";
	at: number;
};

export function CognitionTestSection() {
	const [open, setOpen] = useState(false);
	const [checked, setChecked] = useState(false);
	const [result, setResult] = useState<CognitionResult | null>(null);

	return (
		<>
			<PlaygroundSplitLayout
				capture={
					<>
						<p className="text-sm text-muted-foreground">
							Preview the confirmation / cognition dialog used in
							live sessions. Nothing is sent to an agent.
						</p>
						<Button
							type="button"
							onClick={() => {
								setChecked(false);
								setOpen(true);
							}}
						>
							Preview confirmation
						</Button>
					</>
				}
				output={
					result ? (
						<div className="space-y-2 text-sm">
							<p className="font-medium">
								Last decision:{" "}
								<span className="capitalize">
									{result.decision}
								</span>
							</p>
							<p className="text-xs text-muted-foreground">
								{new Date(result.at).toLocaleString()}
							</p>
						</div>
					) : (
						<p className="text-sm text-muted-foreground">
							Accept or decline the confirmation dialog to see the
							result here.
						</p>
					)
				}
			/>
			{open ? (
				<ConfirmationDialog
					prompt={DEMO_CONFIRMATION_PROMPT}
					acceptLabel={DEMO_CONFIRMATION_ACCEPT_LABEL}
					checked={checked}
					onCheckedChange={setChecked}
					onAccept={() => {
						toast.success("Confirmation accepted");
						setResult({ decision: "accepted", at: Date.now() });
						setOpen(false);
						setChecked(false);
					}}
					onDecline={() => {
						toast.message("Confirmation declined");
						setResult({ decision: "declined", at: Date.now() });
						setOpen(false);
						setChecked(false);
					}}
				/>
			) : null}
		</>
	);
}
