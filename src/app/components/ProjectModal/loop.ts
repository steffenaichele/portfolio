// The looping carousel's motion. The position counts items, not pixels, and is unbounded in both
// directions. Every slide is drawn at its nearest repeat, so there is no first or last item.
// No React in here, moves never re-render.
import { prefersReduced } from "../../lib/prefersReduced";

const SPRING = 14; // 1/s, critically damped: settles in about 450 ms and never bounces
const mod = (a: number, b: number) => ((a % b) + b) % b;
/** Shortest signed distance on a circle of length b. */
const wrap = (a: number, b: number) => mod(a + b / 2, b) - b / 2;

/** n: number of different items. The stage may hold several copies of the whole set. */
export function createLoop(stage: HTMLElement, n: number, onSlot: (slide: number) => void) {
	const slides = [...stage.querySelectorAll<HTMLElement>("[data-slide]")];
	const count = slides.length;
	const loops = n > 1;
	let heights: number[] = [];
	let half = 0; // from the middle of the stage to where a neighbour starts
	let k = 0; // active slot, unbounded
	let p = 0; // position in items
	let v = 0; // items per second
	let raf = 0;

	// How far a slide travels per item. Its own height is part of it, so as a neighbour
	// it always shows exactly --peek, whatever the active slide's height is.
	const step = (i: number) => half + heights[i] / 2;
	const paint = () => {
		slides.forEach((el, i) => {
			const y = loops ? wrap(i - p, count) * step(i) : 0;
			el.style.transform = `translate3d(0, ${y}px, 0)`;
		});
	};
	const measure = () => {
		const peek = parseFloat(getComputedStyle(stage).getPropertyValue("--peek"));
		half = stage.clientHeight / 2 - peek;
		heights = slides.map((el) => el.offsetHeight);
		paint();
	};
	const stop = () => {
		cancelAnimationFrame(raf);
		raf = 0;
	};
	const settle = (slot: number) => {
		k = slot;
		onSlot(mod(k, count));
		stop();
		if (prefersReduced()) {
			p = k;
			v = 0;
			return paint();
		}
		let last = performance.now();
		const tick = (now: number) => {
			const dt = Math.min(0.032, Math.max(0, (now - last) / 1000));
			last = now;
			const d = p - k;
			const e = Math.exp(-SPRING * dt);
			const c = (v + SPRING * d) * dt;
			p = k + (d + c) * e;
			v = (v - SPRING * c) * e;
			const done = Math.abs(p - k) < 0.0005 && Math.abs(v) < 0.01;
			if (done) {
				p = k;
				v = 0;
			}
			paint();
			raf = done ? 0 : requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
	};
	const toItems = (px: number) => px / step(mod(Math.round(p), count));
	/** Follows the hand or the wheel 1:1. */
	const moveBy = (items: number) => {
		p += items;
		paint();
		onSlot(mod(Math.round(p), count));
	};

	// ---------- Drag ----------
	let drag: { from: number; y: number; t: number; v: number; moved: boolean } | null = null;
	let dragged = false; // swallows the click that ends a drag
	const onDown = (e: PointerEvent) => {
		dragged = false;
		if (!loops || e.button !== 0) return;
		drag = { from: e.clientY, y: e.clientY, t: e.timeStamp, v: 0, moved: false };
	};
	const onMove = (e: PointerEvent) => {
		if (!drag) return;
		// Below 6px it is still a click, so the live demos keep working.
		if (!drag.moved) {
			if (Math.abs(e.clientY - drag.from) < 6) return;
			drag.moved = dragged = true;
			drag.y = e.clientY;
			drag.t = e.timeStamp;
			stage.setPointerCapture(e.pointerId);
			stage.dataset.dragging = "";
			stop();
			return;
		}
		const delta = toItems(drag.y - e.clientY);
		drag.v = 0.6 * ((delta / Math.max(1, e.timeStamp - drag.t)) * 1000) + 0.4 * drag.v;
		drag.y = e.clientY;
		drag.t = e.timeStamp;
		moveBy(delta);
	};
	const onUp = (e: PointerEvent) => {
		const d = drag;
		drag = null;
		delete stage.dataset.dragging;
		if (!d?.moved) return;
		v = e.timeStamp - d.t < 100 ? d.v : 0; // a pause before letting go is not a flick
		const here = Math.round(p);
		let slot = Math.max(here - 1, Math.min(here + 1, Math.round(p + v * 0.15))); // a flick moves one item
		if (slot === k && Math.abs(v) > 0.5) slot = k + Math.sign(v);
		settle(slot);
	};
	const onClick = (e: MouseEvent) => {
		if (dragged) {
			dragged = false;
			e.preventDefault();
			return e.stopPropagation();
		}
		const i = slides.indexOf((e.target as HTMLElement).closest<HTMLElement>("[data-slide]")!);
		if (loops && i >= 0 && i !== mod(k, count)) settle(k + wrap(i - k, count));
	};

	// ---------- Wheel ----------
	let wheel = { timer: 0, moved: 0 };
	const onWheel = (e: WheelEvent) => {
		if (!loops) return;
		e.preventDefault();
		const delta = toItems(e.deltaY * (e.deltaMode === 1 ? 16 : 1));
		stop();
		v = 0;
		wheel.moved += delta;
		moveBy(delta);
		clearTimeout(wheel.timer);
		wheel.timer = window.setTimeout(() => {
			let slot = Math.round(p);
			if (slot === k && Math.abs(wheel.moved) > 0.05) slot = k + Math.sign(wheel.moved); // one notch moves one item
			wheel = { timer: 0, moved: 0 };
			settle(slot);
		}, 100);
	};

	const ro = new ResizeObserver(measure);
	[stage, ...slides].forEach((el) => ro.observe(el));
	stage.addEventListener("pointerdown", onDown);
	stage.addEventListener("pointermove", onMove);
	stage.addEventListener("pointerup", onUp);
	stage.addEventListener("pointercancel", onUp);
	stage.addEventListener("click", onClick, { capture: true });
	stage.addEventListener("wheel", onWheel, { passive: false });
	measure();

	return {
		go: (dir: number) => loops && settle(k + dir),
		/** Takes the short way round. */
		to: (item: number) => loops && settle(k + wrap(item - k, n)),
		destroy: () => {
			stop();
			clearTimeout(wheel.timer);
			ro.disconnect();
			stage.removeEventListener("pointerdown", onDown);
			stage.removeEventListener("pointermove", onMove);
			stage.removeEventListener("pointerup", onUp);
			stage.removeEventListener("pointercancel", onUp);
			stage.removeEventListener("click", onClick, { capture: true });
			stage.removeEventListener("wheel", onWheel);
		},
	};
}
