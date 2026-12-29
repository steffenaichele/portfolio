"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** "rgb(1, 2, 3)" or "rgba(1, 2, 3, 0.5)" */
const channels = (color: string) => color.match(/[\d.]+/g)!.map(Number);
const hex = (color: string) =>
	`#${channels(color)
		.slice(0, 3)
		.map((value) => value.toString(16).padStart(2, "0"))
		.join("")}`;

const luminance = (color: string) => {
	const [r, g, b] = channels(color).map((value) => (value / 255 <= 0.04045 ? value / 255 / 12.92 : ((value / 255 + 0.055) / 1.055) ** 2.4));
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a: string, b: string) => {
	const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
	return (light + 0.05) / (dark + 0.05);
};
/** The first filled background, from the element upwards. At the latest <html> has one. */
const surface = (element: Element): string => {
	const { backgroundColor } = getComputedStyle(element);
	return channels(backgroundColor)[3] === 0 ? surface(element.parentElement!) : backgroundColor;
};

/** What to read from the element. A `!` at the start marks a problem. */
const readers = {
	contrast: (element: Element) => {
		const { color, fontSize } = getComputedStyle(element);
		const value = ratio(color, surface(element));
		const needed = parseFloat(fontSize) >= 24 ? 3 : 4.5;
		return value < needed ? `!${value.toFixed(2)}:1, needs ${needed}:1` : `${value.toFixed(2)}:1`;
	},
	fill: (element: Element) => {
		const { color, backgroundColor } = getComputedStyle(element);
		// A transparent fill has no contrast of its own, it depends on what is behind it.
		return channels(backgroundColor).length > 3 ? backgroundColor : `${hex(backgroundColor)}, text ${ratio(color, backgroundColor).toFixed(2)}:1`;
	},
	line: (element: Element) => {
		const { borderTopColor } = getComputedStyle(element);
		return `${hex(borderTopColor)}, ${ratio(borderTopColor, surface(element)).toFixed(2)}:1`;
	},
	type: (element: Element) => {
		const { fontFamily, fontSize, fontWeight, lineHeight, letterSpacing } = getComputedStyle(element);
		const family = fontFamily.split(",")[0].replaceAll('"', "");
		// Not `document.fonts.check()`, it is true for a font that doesn't exist.
		const loaded = [...document.fonts].some((font) => font.family.replaceAll('"', "") === family && font.status === "loaded");
		return `${loaded ? family : `!${family} did not load`}, ${fontSize} on ${parseFloat(parseFloat(lineHeight).toFixed(2))}px, weight ${fontWeight}, spacing ${letterSpacing}`;
	},
	radius: (element: Element) => {
		const { borderRadius, height } = getComputedStyle(element);
		return parseFloat(borderRadius) > parseFloat(height) ? "fully round" : borderRadius;
	},
	width: (element: Element) => `${element.getBoundingClientRect().width}px`,
	/** Where the padding is smaller than the corner, the corner inside has to be the difference. */
	nesting: (element: Element) => {
		const { borderRadius, paddingTop } = getComputedStyle(element);
		const [outer, padding, inner] = [borderRadius, paddingTop, getComputedStyle(element.firstElementChild!).borderRadius].map(parseFloat);
		const text = `${outer}px corner, ${padding}px padding, ${inner}px corner inside`;
		return padding < outer && inner !== outer - padding ? `!${text}, ${outer - padding}px would be concentric` : text;
	},
	transition: (element: Element) => {
		const { transitionDuration, transitionTimingFunction } = getComputedStyle(element);
		return `${transitionDuration}, ${transitionTimingFunction}`;
	},
};

/** Shows one element and what the browser made of it, so no number on this page is typed. */
export default function Measured({ read, label, className, children }: { read: keyof typeof readers; label?: string; className?: string; children: ReactNode }) {
	const ref = useRef<HTMLDivElement>(null);
	const [result, setResult] = useState("");

	useEffect(() => {
		const update = () => setResult(readers[read](ref.current!.firstElementChild!));
		const dark = matchMedia("(prefers-color-scheme: dark)");
		const theme = new MutationObserver(update);
		theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });
		dark.addEventListener("change", update);
		window.addEventListener("resize", update);
		document.fonts.ready.then(() => ref.current && update());
		return () => {
			theme.disconnect();
			dark.removeEventListener("change", update);
			window.removeEventListener("resize", update);
		};
	}, [read]);

	const failed = result.startsWith("!");
	return (
		<div ref={ref} className={className ?? "flex flex-col gap-2"}>
			{children}
			{/* Bold is not in the system, so a problem gets a sign and the strongest text color. */}
			<span className={failed ? "text-xs text-foreground" : "text-xs text-muted-foreground"}>
				{label && `${label}, `}
				{failed ? `⚠︎ ${result.slice(1)}` : result || "…"}
			</span>
		</div>
	);
}
