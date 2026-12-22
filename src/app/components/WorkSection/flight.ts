// The work card's cover flies into the carousel's first item, and back on close. A copy does
// the flying, above everything else in the dialog, while the card and the item are hidden.
import { prefersReduced } from "../../lib/prefersReduced";
import s from "./WorkSection.module.scss";

let running: { copy: HTMLElement; land: (home?: boolean) => void } | null = null;

/** Where el sits with the section at full size, while it may still be zoomed out. */
function restingRect(section: HTMLElement, el: HTMLElement) {
	const style = getComputedStyle(section);
	const zoom = parseFloat(style.scale) || 1; // "none" at full size
	const [originX, originY] = style.transformOrigin.split(" ").map(parseFloat);
	const p = section.getBoundingClientRect();
	const r = el.getBoundingClientRect();
	const x = p.left + originX * zoom;
	const y = p.top + originY * zoom;
	return { left: x + (r.left - x) / zoom, top: y + (r.top - y) / zoom, width: r.width / zoom };
}

/** Call after opening the dialog, or with back after closing it. */
export function fly(dialog: HTMLDialogElement, card: HTMLElement, back = false) {
	const pose = (el: HTMLElement) => {
		const { transform, borderTopLeftRadius: borderRadius } = getComputedStyle(el);
		return { transform, borderRadius };
	};
	const midway = back && running ? pose(running.copy) : null; // closed on the way in
	running?.land(true);

	const cover = card.querySelector("img")!;
	const item = dialog.querySelector<HTMLElement>('[data-cover][aria-hidden="false"] > *');
	if (!item || prefersReduced()) {
		cover.style.visibility = "";
		return;
	}

	const from = restingRect(card.parentElement!, cover);
	const to = item.getBoundingClientRect();
	const zoom = from.width / to.width;
	const copy = cover.cloneNode() as HTMLImageElement;
	copy.className = s.copy;
	copy.style.visibility = ""; // on the way back the cover is still hidden
	copy.decoding = "sync"; // never a blank first frame
	Object.assign(copy.style, { left: `${to.left}px`, top: `${to.top}px`, width: `${to.width}px`, height: `${to.height}px` });
	dialog.append(copy);
	cover.style.visibility = item.style.visibility = "hidden";

	const inCarousel = pose(item);
	const inGrid = {
		transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${zoom})`,
		borderRadius: `${parseFloat(pose(cover).borderRadius) / zoom}px`,
	};
	const [start, end] = back ? [midway ?? inCarousel, inGrid] : [inGrid, inCarousel];
	const style = getComputedStyle(dialog);
	const time = style.getPropertyValue("--duration-fly"); // the build turns 500ms into .5s
	const timing: KeyframeAnimationOptions = {
		duration: parseFloat(time) * (time.endsWith("ms") ? 1 : 1000),
		easing: style.getPropertyValue("--easing-fly"),
		fill: "both",
	};
	// Two animations: with the radius in the same one, the movement would run on the main thread
	// and stutter while the modal renders.
	const anim = copy.animate({ transform: [start.transform, end.transform] }, timing);
	copy.animate({ borderRadius: [start.borderRadius, end.borderRadius] }, timing);

	const listeners = new AbortController();
	const land = (home = !dialog.open) => {
		if (running?.copy !== copy) return;
		running = null;
		listeners.abort();
		copy.remove();
		item.style.visibility = "";
		cover.style.visibility = home ? "" : "hidden";
	};
	running = { copy, land };
	anim.finished.then(async () => {
		// The item's own image may still be loading, the copy covers for it.
		if (dialog.open) await item.querySelector("img")?.decode().catch(() => {});
		land();
	});

	// Moving the carousel ends the flight, or the copy would land where the item no longer is.
	if (back) return;
	const skip = (e: Event) => {
		if ((e as KeyboardEvent).key !== "Escape" && dialog.open) anim.finish();
	};
	for (const type of ["wheel", "pointerdown", "keydown"])
		window.addEventListener(type, skip, { capture: true, passive: true, signal: listeners.signal });
}
