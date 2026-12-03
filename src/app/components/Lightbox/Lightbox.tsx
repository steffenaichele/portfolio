"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { RiArrowLeftSLine, RiArrowRightSLine, RiCloseLine } from "@remixicon/react";

import Button from "../Button/Button";
import Icon from "../Icon";
import { useZoomModal } from "../../hooks/useZoomModal";
import { computeFlipTransform, prefersReducedMotion, type Bounds } from "../../lib/motion";
import styles from "./Lightbox.module.scss";

/**
 * Lightbox — Quick-Look-Vorschau per Leertaste (wie macOS Vorschau).
 *
 * Einmal im Layout gemountet, arbeitet per Event-Delegation auf dem document:
 *   <div data-lightbox-group>
 *     <img data-lightbox="/original.png" alt="…" />   (mehrere möglich)
 *   </div>
 * Hover über der Gruppe zeigt den Hinweis, Space öffnet das überfahrene Bild,
 * ←/→ oder die Buttons schalten durch. Dialog, Esc, Fokus-Trap: useZoomModal.
 */

type Item = { src: string; alt: string; aspect: number; node: HTMLImageElement };

const toBounds = (r: DOMRect): Bounds => ({ left: r.left, top: r.top, width: r.width, height: r.height });

// Dauer/Easing aus den Motion-Tokens lesen statt zu duplizieren.
const cssVar = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
const cssMs = (name: string, fallback: number) => parseFloat(cssVar(name)) || fallback;

// Geometrie des Thumbnails inkl. translate/rotate/scale seiner Karte (Fächer,
// Hover): Mittelpunkt aus dem Bounding-Box, Größe unrotiert aus dem Layout.
function thumbGeometry(img: HTMLElement) {
	const r = img.getBoundingClientRect();
	const cs = getComputedStyle(img.parentElement ?? img);
	const scale = parseFloat(cs.scale) || 1;
	const w = img.offsetWidth * scale;
	const h = img.offsetHeight * scale;
	const cx = r.left + r.width / 2;
	const cy = r.top + r.height / 2;
	return { bounds: { left: cx - w / 2, top: cy - h / 2, width: w, height: h }, rotate: parseFloat(cs.rotate) || 0 };
}

// Transform, der das Slide visuell auf das Thumbnail legt (Ende: "none").
function flipToThumb(slide: HTMLElement, thumb: HTMLElement) {
	const { bounds, rotate } = thumbGeometry(thumb);
	return `${computeFlipTransform(bounds, toBounds(slide.getBoundingClientRect()))} rotate(${rotate}deg)`;
}

const BLOCKING = "input, textarea, select, button, a, [contenteditable]";

const Lightbox = () => {
	const t = useTranslations("lightbox");
	const { open, close, dialogRef } = useZoomModal();
	const [items, setItems] = useState<Item[]>([]);
	const [index, setIndex] = useState(0);
	const [start, setStart] = useState(0);
	const [session, setSession] = useState(0);
	const [hint, setHint] = useState<{ x: number; y: number } | null>(null);

	const hovered = useRef<{ group: Element; item: Element | null } | null>(null);
	const openRef = useRef(false);
	const itemsRef = useRef<Item[]>([]);
	const indexRef = useRef(0);
	const slides = useRef<HTMLElement[]>([]);
	const origin = useRef<HTMLElement | null>(null);
	const anims = useRef<Animation[]>([]);

	const go = (n: number) => {
		const next = Math.min(Math.max(n, 0), itemsRef.current.length - 1);
		indexRef.current = next;
		setIndex(next);
		slides.current[next]?.scrollIntoView({
			inline: "center",
			block: "nearest",
			behavior: prefersReducedMotion() ? "instant" : "smooth",
		});
	};

	useEffect(() => {
		const onOver = (e: PointerEvent) => {
			if (e.pointerType !== "mouse") return;
			const target = e.target as Element;
			const group = target.closest("[data-lightbox-group]");
			if (!group) {
				hovered.current = null;
				setHint(null);
				return;
			}
			hovered.current = { group, item: target.closest("[data-lightbox]") };
			if (openRef.current) return;
			const r = group.getBoundingClientRect();
			setHint({ x: r.left + r.width / 2, y: Math.min(r.bottom, window.innerHeight - 80) });
		};
		const onLeave = () => {
			hovered.current = null;
			setHint(null);
		};

		const onKey = (e: KeyboardEvent) => {
			if (openRef.current) {
				if (e.key === " ") {
					e.preventDefault();
					close();
				} else if (e.key === "ArrowRight") {
					go(indexRef.current + 1);
				} else if (e.key === "ArrowLeft") {
					go(indexRef.current - 1);
				}
				return;
			}
			const h = hovered.current;
			if (e.key !== " " || !h || !h.group.matches(":hover")) return;
			if ((e.target as Element).closest(BLOCKING)) return;
			if (document.querySelector("dialog[open]")) return;

			const nodes = [...h.group.querySelectorAll<HTMLImageElement>("[data-lightbox]")];
			if (!nodes.length) return;
			e.preventDefault();
			const first = Math.max(0, h.item ? nodes.indexOf(h.item as HTMLImageElement) : 0);

			anims.current.forEach((a) => a.cancel());
			anims.current = [];
			slides.current = [];
			itemsRef.current = nodes.map((n) => ({
				src: n.dataset.lightbox!,
				alt: n.alt,
				aspect: n.naturalWidth / n.naturalHeight || 1.5,
				node: n,
			}));
			indexRef.current = first;
			// Slides müssen im DOM stehen, bevor wir sie messen.
			flushSync(() => {
				setItems(itemsRef.current);
				setIndex(first);
				setStart(first);
				setSession((n) => n + 1);
				setHint(null);
			});
			openRef.current = true;
			open();

			const slide = slides.current[first];
			slide.scrollIntoView({ inline: "center", block: "nearest", behavior: "instant" });
			origin.current = nodes[first];
			if (prefersReducedMotion()) return;
			// Das gewählte Bild fliegt vom Thumbnail in die Viewport-Mitte.
			const from = flipToThumb(slide, nodes[first]);
			origin.current.style.visibility = "hidden";
			anims.current = [
				slide.animate([{ transform: from }, { transform: "none" }], {
					duration: cssMs("--duration-panel", 800),
					easing: cssVar("--easing-emphasized"),
				}),
			];
		};

		document.addEventListener("pointerover", onOver);
		document.documentElement.addEventListener("pointerleave", onLeave);
		document.addEventListener("keydown", onKey);
		return () => {
			document.removeEventListener("pointerover", onOver);
			document.documentElement.removeEventListener("pointerleave", onLeave);
			document.removeEventListener("keydown", onKey);
		};
		// open/close/go lesen nur Refs — stabil genug.
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	// Esc, Backdrop, Button, Space laufen alle über das native close-Event.
	useEffect(() => {
		const dialog = dialogRef.current;
		if (!dialog) return;
		const restore = () => {
			if (origin.current) origin.current.style.visibility = "";
		};
		const onClose = () => {
			openRef.current = false;
			const i = indexRef.current;
			const slide = slides.current[i];
			if (!slide || prefersReducedMotion()) return restore();
			// Exit läuft noch (allow-discrete): aktuelles Bild fliegt zu seinem
			// Thumbnail zurück, die Nachbarn blenden aus.
			const duration = cssMs("--duration-move", 300);
			const easing = cssVar("--easing-modal");
			const back = slide.animate(
				[{ transform: "none" }, { transform: flipToThumb(slide, itemsRef.current[i].node) }],
				{ duration, easing, fill: "forwards" },
			);
			const fade = slides.current
				.filter((el, n) => el && n !== i)
				.map((el) => el.animate([{ opacity: 1 }, { opacity: 0 }], { duration, easing, fill: "forwards" }));
			anims.current = [back, ...fade];
			back.finished.then(restore, () => {});
		};
		dialog.addEventListener("close", onClose);
		return () => dialog.removeEventListener("close", onClose);
	}, [dialogRef]);

	const last = items.length - 1;
	const current = items[index];

	const onStageClick = (e: React.MouseEvent) => {
		const target = e.target as Element;
		if (target.closest("button")) return;
		const slide = target.closest<HTMLElement>("[data-slide]");
		if (!slide) return close();
		const n = Number(slide.dataset.slide);
		if (n !== indexRef.current) go(n);
	};

	return (
		<>
			<div
				aria-hidden="true"
				className={`${styles.hint} ${hint ? styles.hintVisible : ""}`}
				style={hint ? { left: hint.x, top: hint.y } : undefined}>
				{t.rich("hint", { kbd: (c) => <kbd>{c}</kbd> })}
			</div>

			<dialog ref={dialogRef} aria-label={t("dialog_label")} className={styles.stage} onClick={onStageClick}>
				<div key={session} className={styles.track}>
					{items.map((item, n) => (
						<div
							key={n}
							ref={(el) => {
								if (el) slides.current[n] = el;
							}}
							data-slide={n}
							className={`${styles.slide} ${n === index ? styles.active : ""} ${n === start ? "" : styles.late}`}
							style={{ "--aspect": item.aspect } as CSSProperties}>
							<Image
								src={item.src}
								alt={item.alt}
								fill
								sizes="80vw"
								priority={n === start}
								className={styles.image}
							/>
						</div>
					))}
				</div>

				{current && (
					<p className={styles.caption}>
						{current.alt}
						{last > 0 && ` · ${t("counter", { current: index + 1, total: items.length })}`}
					</p>
				)}
				{last > 0 && (
					<div className={styles.prev}>
						<Button
							variant="filled"
							size="sm"
							content="icon"
							aria-label={t("previous")}
							disabled={index === 0}
							onClick={() => go(index - 1)}>
							<Icon icon={RiArrowLeftSLine} />
						</Button>
					</div>
				)}
				{last > 0 && (
					<div className={styles.next}>
						<Button
							variant="filled"
							size="sm"
							content="icon"
							aria-label={t("next")}
							disabled={index === last}
							onClick={() => go(index + 1)}>
							<Icon icon={RiArrowRightSLine} />
						</Button>
					</div>
				)}
				<div className={styles.close}>
					<Button variant="filled" size="sm" content="icon" aria-label={t("close")} onClick={close}>
						<Icon icon={RiCloseLine} />
					</Button>
				</div>
			</dialog>
		</>
	);
};

export default Lightbox;
