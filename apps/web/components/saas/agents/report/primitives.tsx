"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui/card";
import { cn } from "@repo/ui/utils";
import type { BlockTone, ReportResult } from "@repo/utils";
import type { ReactNode } from "react";

const TONE_PILL: Record<BlockTone, string> = {
	good: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
	warn: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
	bad: "bg-destructive/10 text-destructive",
	neutral: "bg-muted text-muted-foreground",
};

export function resultTone(result: ReportResult): BlockTone {
	return result === "Clear" ? "good" : result === "Negative" ? "bad" : "warn";
}

export function Pill({
	tone,
	children,
}: {
	tone: BlockTone;
	children: string;
}) {
	return (
		<span
			className={cn(
				"inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase",
				TONE_PILL[tone],
			)}
		>
			{children}
		</span>
	);
}

export function ReportCard({
	title,
	tag,
	children,
}: {
	title: string;
	tag?: ReactNode;
	children: ReactNode;
}) {
	return (
		<Card className="shadow-xs">
			<CardHeader className="flex-row items-center justify-between space-y-0">
				<CardTitle className="text-base font-bold leading-none">
					{title}
				</CardTitle>
				{tag}
			</CardHeader>
			<CardContent className="space-y-4">{children}</CardContent>
		</Card>
	);
}

export function SubSection({
	title,
	children,
}: {
	title: string;
	children: ReactNode;
}) {
	return (
		<div className="space-y-2">
			<h5 className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
				{title}
			</h5>
			{children}
		</div>
	);
}

export function Facts({
	items,
}: {
	items: Array<{ label: string; value: ReactNode }>;
}) {
	return (
		<dl className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
			{items.map((item) => (
				<div key={item.label} className="space-y-1">
					<dt className="text-muted-foreground">{item.label}</dt>
					<dd className="font-medium break-words">{item.value}</dd>
				</div>
			))}
		</dl>
	);
}

export function ReportTable({
	headers,
	rows,
}: {
	headers: string[];
	rows: ReactNode[][];
}) {
	return (
		<div className="max-h-[32rem] overflow-auto rounded-lg border">
			<table className="w-full text-sm">
				<thead className="sticky top-0 bg-muted text-left text-xs text-muted-foreground">
					<tr>
						{headers.map((header) => (
							<th key={header} className="px-3 py-2 font-medium">
								{header}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{rows.map((row, rowIndex) => (
						<tr key={rowIndex} className="border-t align-top">
							{row.map((cell, cellIndex) => (
								<td
									key={cellIndex}
									className="px-3 py-2 break-words whitespace-pre-wrap"
								>
									{cell}
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}
