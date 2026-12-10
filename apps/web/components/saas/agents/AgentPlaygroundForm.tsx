"use client";

import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@repo/ui/select";
import { Tabs, TabsContent } from "@repo/ui/tabs";
import { useCallback, useState } from "react";
import { BodyCaptureSection } from "@/components/saas/agents/playground/sections/BodyCaptureSection";
import { ConfirmationTestSection } from "@/components/saas/agents/playground/sections/ConfirmationTestSection";
import { DrawingTestSection } from "@/components/saas/agents/playground/sections/DrawingTestSection";
import { FaceCaptureSection } from "@/components/saas/agents/playground/sections/FaceCaptureSection";
import { FaceMatchingSection } from "@/components/saas/agents/playground/sections/FaceMatchingSection";
import { IdCaptureSection } from "@/components/saas/agents/playground/sections/IdCaptureSection";
import { MemoryTestSection } from "@/components/saas/agents/playground/sections/MemoryTestSection";
import { LocalProctoringProvider } from "@/context/local-proctoring-provider";
import type { BodyCaptureResult } from "@/lib/proctoring/bodyCapture";
import type { FaceCaptureResult } from "@/lib/proctoring/faceCapture";
import type { IdCaptureResult } from "@/lib/proctoring/idCard";

const ALL_SECTIONS = [
	{ value: "face-matching", label: "Face Matching" },
	{ value: "face-capture", label: "Face Capture" },
	{ value: "id-capture", label: "ID Capture" },
	{ value: "body-capture", label: "Body Capture" },
	{ value: "confirmation-test", label: "Confirmation Test" },
	{ value: "memory-test", label: "Memory Test" },
	{ value: "drawing-test", label: "Drawing Test" },
] as const;

type SectionValue = (typeof ALL_SECTIONS)[number]["value"];

const SECTION_SCROLL_CLASS =
	"min-h-0 flex-1 overflow-y-auto py-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden";

const SECTION_TAB_CLASS =
	"mt-0 flex min-h-0 flex-1 flex-col overflow-hidden outline-none data-[state=inactive]:hidden";

function PlaygroundSections() {
	const [activeSection, setActiveSection] =
		useState<SectionValue>("face-matching");

	const onIdCapture = useCallback(async (_result: IdCaptureResult) => {
		return { ocr: null };
	}, []);

	const onFaceCapture = useCallback(async (_result: FaceCaptureResult) => {
		return;
	}, []);

	const onBodyCapture = useCallback(async (_result: BodyCaptureResult) => {
		return;
	}, []);

	return (
		<LocalProctoringProvider
			enabled={false}
			idVerification
			faceVerification
			bodyVerification
			onIdCapture={onIdCapture}
			onFaceCapture={onFaceCapture}
			onBodyCapture={onBodyCapture}
		>
			<div className="flex min-h-0 flex-1 flex-col overflow-hidden px-4 pb-4">
				<Tabs
					value={activeSection}
					onValueChange={(value) =>
						value && setActiveSection(value as SectionValue)
					}
					className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden"
				>
					<div className="flex shrink-0 items-center gap-3 pt-4">
						<div className="min-w-0 flex-1">
							<Select
								value={activeSection}
								onValueChange={(value) =>
									value &&
									setActiveSection(value as SectionValue)
								}
							>
								<SelectTrigger
									aria-label="Playground section"
									className="h-9 w-full rounded-full bg-sidebar shadow-sm ring-1 ring-black/5"
								>
									<SelectValue placeholder="Select section" />
								</SelectTrigger>
								<SelectContent>
									{ALL_SECTIONS.map((section) => (
										<SelectItem
											key={section.value}
											value={section.value}
										>
											{section.label}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</div>
					</div>

					<div className="flex min-h-0 flex-1 flex-col overflow-hidden">
						<TabsContent
							value="face-matching"
							className={SECTION_TAB_CLASS}
						>
							<div className={SECTION_SCROLL_CLASS}>
								<FaceMatchingSection />
							</div>
						</TabsContent>

						<TabsContent
							value="face-capture"
							className={SECTION_TAB_CLASS}
						>
							<div className={SECTION_SCROLL_CLASS}>
								<FaceCaptureSection />
							</div>
						</TabsContent>

						<TabsContent
							value="id-capture"
							className={SECTION_TAB_CLASS}
						>
							<div className={SECTION_SCROLL_CLASS}>
								<IdCaptureSection />
							</div>
						</TabsContent>

						<TabsContent
							value="body-capture"
							className={SECTION_TAB_CLASS}
						>
							<div className={SECTION_SCROLL_CLASS}>
								<BodyCaptureSection />
							</div>
						</TabsContent>

						<TabsContent
							value="confirmation-test"
							className={SECTION_TAB_CLASS}
						>
							<div className={SECTION_SCROLL_CLASS}>
								<ConfirmationTestSection />
							</div>
						</TabsContent>

						<TabsContent
							value="memory-test"
							className={SECTION_TAB_CLASS}
						>
							<div className={SECTION_SCROLL_CLASS}>
								<MemoryTestSection />
							</div>
						</TabsContent>

						<TabsContent
							value="drawing-test"
							className={SECTION_TAB_CLASS}
						>
							<div className={SECTION_SCROLL_CLASS}>
								<DrawingTestSection />
							</div>
						</TabsContent>
					</div>
				</Tabs>
			</div>
		</LocalProctoringProvider>
	);
}

export function AgentPlaygroundForm() {
	return <PlaygroundSections />;
}
