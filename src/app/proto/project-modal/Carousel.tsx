"use client";

// Vertical looping carousel. Drag, wheel, arrow keys, or click a neighbour.
import { useImperativeHandle, useLayoutEffect, useRef, useState, type CSSProperties, type Ref } from "react";
import { createLoop } from "./loop";
import { ratio, type Media } from "./media";
import { MediaView, useKeys } from "./parts";
import s from "./Carousel.module.scss";

export interface CarouselHandle {
	go: (dir: 1 | -1) => void;
	to: (item: number) => void;
}

interface Props {
	ref: Ref<CarouselHandle>;
	media: Media[];
	/** Must be stable (a state setter). */
	onIndex: (item: number) => void;
	/** Sets the stage's size. */
	className: string;
}

export default function Carousel({ ref, media, onIndex, className }: Props) {
	const n = media.length;
	// Two items need a second copy, the other one peeks in above and below at the same time.
	// shortcut: a copied demo would keep its own state, lift it if a two-item project gets a demo.
	const count = n === 2 ? 4 : n;
	const stageRef = useRef<HTMLDivElement>(null);
	const loopRef = useRef<ReturnType<typeof createLoop>>(null);
	const [slot, setSlot] = useState(0);

	useLayoutEffect(() => {
		const loop = createLoop(stageRef.current!, n, (i) => {
			setSlot(i);
			onIndex(i % n);
		});
		loopRef.current = loop;
		return loop.destroy;
	}, [n, onIndex]);

	const go = (dir: 1 | -1) => loopRef.current?.go(dir);
	useImperativeHandle(ref, () => ({ go, to: (i) => loopRef.current?.to(i) }));
	useKeys({ ArrowDown: () => go(1), ArrowUp: () => go(-1) });

	return (
		<div
			ref={stageRef}
			className={`${s.stage} ${className}`}
			data-dismiss=""
			role="group"
			aria-roledescription="carousel"
			aria-label="Project media">
			{Array.from({ length: count }, (_, i) => {
				const m = media[i % n];
				return (
					<div
						key={i}
						data-slide=""
						data-cover={i % n === 0 || undefined}
						data-kind={m.kind}
						data-contain={(m.kind === "image" && m.contain) || undefined}
						className={s.slide}
						style={{ "--ratio": ratio(m) } as CSSProperties}
						aria-hidden={i !== slot}>
						{/* Only the active item is live. A click on any other one brings it in. */}
						<div className={s.media} inert={i !== slot}>
							<MediaView media={m} active={i === slot} sizes="520px" />
						</div>
					</div>
				);
			})}
		</div>
	);
}
