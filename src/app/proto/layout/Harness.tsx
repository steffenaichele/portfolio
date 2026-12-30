"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Button } from "../../components/ui/button";
import { variants, type VariantId } from "./variants";
import s from "./harness.module.scss";

const MIN = 320;
const MAX = 1920;
const HEIGHT = 900; // a laptop screen, also close to a phone's 844
const WIDTHS = [390, 540, 768, 1024, 1280, 1600]; // a phone, the four breakpoints, a large desktop

/** The section in the upper half of the screen, and how far it is scrolled, from 0 to 1. Nothing at the top of the page. */
const inView = (page: Document) => {
	if (!page.documentElement.scrollTop) return;
	const id = ["work", "about-me", "cv"]
		.filter((x) => page.getElementById(x))
		.sort((a, b) => page.getElementById(a)!.getBoundingClientRect().top - page.getElementById(b)!.getBoundingClientRect().top)
		.findLast((x) => page.getElementById(x)!.getBoundingClientRect().top < page.documentElement.clientHeight / 2);
	if (!id) return;
	const { top, height } = page.getElementById(id)!.getBoundingClientRect();
	return { id, progress: -top / height };
};

interface HarnessProps {
	initialVariant: VariantId;
	initialWidth: number;
}

export default function Harness({ initialVariant, initialWidth }: HarnessProps) {
	const [variant, setVariant] = useState(variants.find(({ id }) => id === initialVariant)!);
	const [src, setSrc] = useState(`/proto/layout/${initialVariant}`);
	const [width, setWidth] = useState(initialWidth);
	const [stage, setStage] = useState({ width: 0, height: 0 });
	const stageRef = useRef<HTMLDivElement>(null);
	const frameRef = useRef<HTMLIFrameElement>(null);
	const keepRef = useRef<ReturnType<typeof inView>>(undefined);

	useEffect(() => {
		const observer = new ResizeObserver(([{ contentRect }]) => setStage({ width: contentRect.width, height: contentRect.height }));
		observer.observe(stageRef.current!);
		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		history.replaceState(null, "", `?v=${variant.id}&w=${width}`);
	}, [variant, width]);

	// The next variant opens at the section you are looking at.
	const show = (next: (typeof variants)[number]) => {
		const section = inView(frameRef.current!.contentDocument!);
		setVariant(next);
		setSrc(`/proto/layout/${next.id}${section ? `#${section.id}` : ""}`);
	};

	const resize = (next: number) => {
		keepRef.current = inView(frameRef.current!.contentDocument!);
		setWidth(next);
	};

	// Everything above gets taller or shorter with the width, so scroll back to the same section.
	useLayoutEffect(() => {
		if (!keepRef.current) return;
		const { id, progress } = keepRef.current;
		const page = frameRef.current!.contentDocument!;
		const { top, height } = page.getElementById(id)!.getBoundingClientRect();
		// Not scrollBy: that has a direction, and strict snapping would go on to the next stop.
		page.documentElement.scrollTo({ top: page.documentElement.scrollTop + top + progress * height, behavior: "instant" });
	}, [width]);

	const scale = Math.min(1, stage.width / width);
	const height = Math.min(HEIGHT, stage.height / scale);

	return (
		<div className={s.harness}>
			<div className={s.variants} role="group" aria-label="Variant">
				{variants.map((x, i) => (
					<Button key={x.id} variant={x === variant ? "secondary" : "ghost"} aria-pressed={x === variant} onClick={() => show(x)}>
						{`${i + 1} ${x.name}`}
					</Button>
				))}
			</div>

			<div className={s.notes}>
				<p>{variant.idea}</p>
				<dl>
					{variant.notes.map(([part, text]) => (
						<div key={part}>
							<dt>{part}</dt>
							<dd>{text}</dd>
						</div>
					))}
				</dl>
				<a href={`/proto/layout/${variant.id}`} target="_blank">
					Open without the frame<span className="sr-only"> (opens in new window)</span>
				</a>
			</div>

			<div className={s.slider}>
				<output className={s.size} htmlFor="width">
					{`${width} × ${Math.round(height)}px${scale < 1 ? `, shown at ${Math.round(scale * 100)}%` : ""}`}
				</output>
				<input
					id="width"
					type="range"
					aria-label="Screen width"
					min={MIN}
					max={MAX}
					value={width}
					onChange={(e) => resize(Number(e.target.value))}
				/>
				<div className={s.ticks}>
					{WIDTHS.map((w) => (
						<span key={w} style={{ "--at": (w - MIN) / (MAX - MIN) } as React.CSSProperties}>
							<Button variant="ghost" size="xs" aria-label={`${w} pixels wide`} onClick={() => resize(w)}>
								{w}
							</Button>
						</span>
					))}
				</div>
			</div>

			<div ref={stageRef} className={s.stage}>
				<iframe
					key={src}
					ref={frameRef}
					src={src}
					title={`${variant.name} at ${width}px`}
					style={{ "--width": `${width}px`, "--height": `${height}px`, "--scale": scale } as React.CSSProperties}
				/>
			</div>
		</div>
	);
}
