export type MemoryCatalogImage = {
	id: string;
	label: string;
	/** Path under the web app public root. */
	url: string;
};

/** Built-in stimulus set for the dementia memory encoding prompt. */
export const MEMORY_CATALOG: readonly MemoryCatalogImage[] = [
	{ id: "apple", label: "Apple", url: "/cognition/memory/apple.svg" },
	{ id: "key", label: "Key", url: "/cognition/memory/key.svg" },
	{ id: "chair", label: "Chair", url: "/cognition/memory/chair.svg" },
	{ id: "bird", label: "Bird", url: "/cognition/memory/bird.svg" },
	{ id: "book", label: "Book", url: "/cognition/memory/book.svg" },
	{ id: "clock", label: "Clock", url: "/cognition/memory/clock.svg" },
	{ id: "flower", label: "Flower", url: "/cognition/memory/flower.svg" },
	{ id: "shoe", label: "Shoe", url: "/cognition/memory/shoe.svg" },
] as const;

export const DEFAULT_MEMORY_IMAGE_IDS = [
	"apple",
	"key",
	"chair",
	"bird",
	"book",
	"clock",
] as const;

export const DEFAULT_MEMORY_DURATION_SECONDS = 30;

export const DEFAULT_MEMORY_TEST_TITLE = "Remember these images";

export type MemoryStimulusImage = {
	id: string;
	label: string;
	url: string;
};

const CATALOG_BY_ID = new Map(
	MEMORY_CATALOG.map((image) => [image.id, image] as const),
);

export function resolveMemoryStimulusImages(args: {
	imageIds?: string[];
	images?: Array<{ id?: string; label?: string; url?: string }>;
}): MemoryStimulusImage[] {
	if (Array.isArray(args.images) && args.images.length > 0) {
		const resolved: MemoryStimulusImage[] = [];
		for (const [index, image] of args.images.entries()) {
			const url = typeof image.url === "string" ? image.url.trim() : "";
			if (!url) {
				continue;
			}
			const id =
				typeof image.id === "string" && image.id.trim()
					? image.id.trim()
					: `image-${index + 1}`;
			const label =
				typeof image.label === "string" && image.label.trim()
					? image.label.trim()
					: id;
			resolved.push({ id, label, url });
		}
		if (resolved.length > 0) {
			return resolved;
		}
	}

	const ids =
		Array.isArray(args.imageIds) && args.imageIds.length > 0
			? args.imageIds
			: [...DEFAULT_MEMORY_IMAGE_IDS];

	const resolved: MemoryStimulusImage[] = [];
	for (const rawId of ids) {
		const id = typeof rawId === "string" ? rawId.trim() : "";
		if (!id) {
			continue;
		}
		const catalog = CATALOG_BY_ID.get(id);
		if (catalog) {
			resolved.push({ ...catalog });
		}
	}
	return resolved.length > 0
		? resolved
		: DEFAULT_MEMORY_IMAGE_IDS.map((id) => {
				const catalog = CATALOG_BY_ID.get(id);
				return catalog
					? { ...catalog }
					: { id, label: id, url: `/cognition/memory/${id}.svg` };
			});
}
