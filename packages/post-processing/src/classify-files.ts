type SessionFileLike = {
	id: string;
	name: string;
	url: string;
	type: string;
	size: number;
};

export type ClassifiedSessionFiles = {
	face: SessionFileLike | null;
	idCard: SessionFileLike | null;
	idCardFull: SessionFileLike | null;
	body: SessionFileLike | null;
	clockDrawing: SessionFileLike | null;
	memoryTest: SessionFileLike | null;
};

function baseName(name: string) {
	return name.trim().toLowerCase().split(/[\\/]/).pop() ?? "";
}

/**
 * Map session uploads to capture kinds by filename convention used by
 * upload-face-capture / upload-id-capture / upload-body-capture /
 * upload-memory-test / upload-drawing-test.
 *
 * `files` is expected newest-first (as returned by getAgentSessionById); when
 * a capture was retaken, the newest upload wins.
 */
export function classifySessionFiles(
	files: SessionFileLike[],
): ClassifiedSessionFiles {
	let face: SessionFileLike | null = null;
	let idCard: SessionFileLike | null = null;
	let idCardFull: SessionFileLike | null = null;
	let body: SessionFileLike | null = null;
	let clockDrawing: SessionFileLike | null = null;
	let memoryTest: SessionFileLike | null = null;

	for (const file of files) {
		const name = baseName(file.name);
		if (name.startsWith("face-full.")) {
			face ??= file;
			continue;
		}
		if (name.startsWith("id-card.")) {
			idCard ??= file;
			continue;
		}
		if (name.startsWith("id-card-full.")) {
			idCardFull ??= file;
			continue;
		}
		if (name.startsWith("body-full.")) {
			body ??= file;
			continue;
		}
		if (name.startsWith("clock-drawing.")) {
			clockDrawing ??= file;
			continue;
		}
		if (name === "memory-test.json" || name.startsWith("memory-test.")) {
			memoryTest ??= file;
		}
	}

	return { face, idCard, idCardFull, body, clockDrawing, memoryTest };
}
