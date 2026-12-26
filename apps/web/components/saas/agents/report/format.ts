export function formatClock(sec: number) {
	const safe = Math.max(0, Math.floor(sec));
	const h = Math.floor(safe / 3600);
	const m = Math.floor((safe % 3600) / 60);
	const s = safe % 60;
	const pad = (value: number) => String(value).padStart(2, "0");
	return `${pad(h)}:${pad(m)}:${pad(s)}`;
}

export function formatRange(row: { startSec: number; endSec: number }) {
	return `${formatClock(row.startSec)} – ${formatClock(row.endSec)}`;
}

export function formatLength(sec: number | null) {
	if (sec == null) {
		return "—";
	}
	const m = Math.floor(sec / 60);
	const s = Math.round(sec % 60);
	return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

export function formatResponseMs(ms: number) {
	return ms < 1000 ? `${Math.round(ms)} ms` : `${(ms / 1000).toFixed(1)} s`;
}

export function formatDate(value: string | null) {
	return value
		? new Intl.DateTimeFormat(undefined, {
				dateStyle: "medium",
				timeStyle: "medium",
			}).format(new Date(value))
		: "—";
}

export function humanize(value: string) {
	const spaced = value.replace(/[_-]+/g, " ").trim();
	return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}
