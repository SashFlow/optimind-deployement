"use client";

import { Button } from "@repo/ui/button";
import { Loader } from "lucide-react";
import {
	type PointerEvent as ReactPointerEvent,
	useCallback,
	useEffect,
	useRef,
	useState,
} from "react";
import { useSessionInteractionContext } from "@/context/session-interaction-provider";

export interface DrawingTestDialogProps {
	prompt: string;
	clearToken: number;
	submitting?: boolean;
	onClear: () => void;
	onSubmit: (png: Blob) => void;
}

/** Freehand canvas dialog for clock drawing (session RPC or local demo). */
export function DrawingTestDialog({
	prompt,
	clearToken,
	submitting = false,
	onClear,
	onSubmit,
}: DrawingTestDialogProps) {
	const canvasRef = useRef<HTMLCanvasElement | null>(null);
	const drawingRef = useRef(false);
	const hasInkRef = useRef(false);
	const [hasInk, setHasInk] = useState(false);

	const resizeCanvas = useCallback(() => {
		const canvas = canvasRef.current;
		if (!canvas) {
			return;
		}
		const parent = canvas.parentElement;
		const width = parent?.clientWidth || 480;
		const height = Math.min(420, Math.max(280, Math.round(width * 0.75)));
		const dpr = window.devicePixelRatio || 1;
		canvas.width = Math.floor(width * dpr);
		canvas.height = Math.floor(height * dpr);
		canvas.style.width = `${width}px`;
		canvas.style.height = `${height}px`;
		const ctx = canvas.getContext("2d");
		if (!ctx) {
			return;
		}
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		ctx.fillStyle = "#ffffff";
		ctx.fillRect(0, 0, width, height);
		ctx.strokeStyle = "#111827";
		ctx.lineWidth = 3;
		ctx.lineCap = "round";
		ctx.lineJoin = "round";
		hasInkRef.current = false;
		setHasInk(false);
	}, []);

	useEffect(() => {
		resizeCanvas();
		window.addEventListener("resize", resizeCanvas);
		return () => window.removeEventListener("resize", resizeCanvas);
	}, [resizeCanvas]);

	useEffect(() => {
		resizeCanvas();
	}, [clearToken, resizeCanvas]);

	const pointFromEvent = (event: ReactPointerEvent<HTMLCanvasElement>) => {
		const canvas = canvasRef.current;
		if (!canvas) {
			return null;
		}
		const rect = canvas.getBoundingClientRect();
		return {
			x: event.clientX - rect.left,
			y: event.clientY - rect.top,
		};
	};

	const onPointerDown = (event: ReactPointerEvent<HTMLCanvasElement>) => {
		if (submitting) {
			return;
		}
		const canvas = canvasRef.current;
		const ctx = canvas?.getContext("2d");
		const point = pointFromEvent(event);
		if (!canvas || !ctx || !point) {
			return;
		}
		canvas.setPointerCapture(event.pointerId);
		drawingRef.current = true;
		ctx.beginPath();
		ctx.moveTo(point.x, point.y);
	};

	const onPointerMove = (event: ReactPointerEvent<HTMLCanvasElement>) => {
		if (!drawingRef.current || submitting) {
			return;
		}
		const ctx = canvasRef.current?.getContext("2d");
		const point = pointFromEvent(event);
		if (!ctx || !point) {
			return;
		}
		ctx.lineTo(point.x, point.y);
		ctx.stroke();
		if (!hasInkRef.current) {
			hasInkRef.current = true;
			setHasInk(true);
		}
	};

	const endStroke = (event: ReactPointerEvent<HTMLCanvasElement>) => {
		if (!drawingRef.current) {
			return;
		}
		drawingRef.current = false;
		try {
			canvasRef.current?.releasePointerCapture(event.pointerId);
		} catch {
			// ignore
		}
	};

	const handleSubmit = () => {
		const canvas = canvasRef.current;
		if (!canvas || !hasInkRef.current) {
			return;
		}
		canvas.toBlob(
			(blob) => {
				if (blob) {
					onSubmit(blob);
				}
			},
			"image/png",
		);
	};

	return (
		<div
			role="dialog"
			aria-modal="true"
			aria-labelledby="drawing-test-title"
			className="bg-background/80 fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
		>
			<div className="bg-background border-input/50 flex max-h-[min(90dvh,48rem)] w-full max-w-2xl flex-col overflow-hidden rounded-lg border drop-shadow-md/3">
				<div className="shrink-0 border-b border-input/40 px-5 pt-5 pb-3">
					<h2
						id="drawing-test-title"
						className="text-lg font-semibold"
					>
						Drawing test
					</h2>
					<p className="text-muted-foreground mt-1 text-sm leading-relaxed">
						{prompt}
					</p>
				</div>

				<div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4">
					<div className="border-input/60 overflow-hidden rounded-md border bg-white">
						<canvas
							ref={canvasRef}
							className="touch-none block w-full cursor-crosshair"
							onPointerDown={onPointerDown}
							onPointerMove={onPointerMove}
							onPointerUp={endStroke}
							onPointerCancel={endStroke}
							onPointerLeave={endStroke}
						/>
					</div>
				</div>

				<div className="bg-background flex shrink-0 items-center justify-end gap-2 border-t border-input/40 px-5 pt-3 pb-5">
					<Button
						type="button"
						variant="outline"
						disabled={submitting}
						onClick={onClear}
					>
						Clear
					</Button>
					<Button
						type="button"
						disabled={!hasInk || submitting}
						onClick={handleSubmit}
					>
						{submitting && (
							<Loader className="mr-2 size-4 animate-spin" />
						)}
						Submit drawing
					</Button>
				</div>
			</div>
		</div>
	);
}

/** Clock drawing overlay opened via the agent `start_drawing_test` RPC. */
export function DrawingTestOverlay() {
	const ctx = useSessionInteractionContext();
	const drawingTest = ctx?.drawingTest;
	if (!drawingTest?.open) {
		return null;
	}

	const { options, clearToken, submitting, clearCanvas, submit } =
		drawingTest;

	return (
		<DrawingTestDialog
			prompt={options.prompt}
			clearToken={clearToken}
			submitting={submitting}
			onClear={clearCanvas}
			onSubmit={(png) => void submit(png)}
		/>
	);
}
