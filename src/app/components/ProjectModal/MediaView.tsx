"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { RiPauseFill, RiPlayFill } from "@remixicon/react";
import type { Media } from "../../data/projects";
import { Button } from "../ui/button";
import { prefersReduced } from "../../lib/prefersReduced";
import DemoFor from "./Demos";
import s from "./MediaView.module.scss";

function Clip({ media, active }: { media: Extract<Media, { kind: "video" }>; active: boolean }) {
	const ref = useRef<HTMLVideoElement>(null);
	const [playing, setPlaying] = useState(false);

	// Plays only while it is the thing being looked at; reduced motion starts paused.
	useEffect(() => {
		const video = ref.current;
		if (!video) return;
		if (active && !prefersReduced()) video.play().catch(() => {});
		else video.pause();
	}, [active]);

	const toggle = () => (ref.current?.paused ? ref.current.play() : ref.current?.pause());

	return (
		<span className={s.clip}>
			<video
				ref={ref}
				src={media.src}
				poster={media.poster.src}
				width={media.poster.width}
				height={media.poster.height}
				muted
				loop
				playsInline
				preload="metadata"
				aria-label={media.label}
				onPlay={() => setPlaying(true)}
				onPause={() => setPlaying(false)}
			/>
			<Button
				variant="standout"
				size="icon-lg"
				className="absolute top-3 right-3 z-1"
				aria-label={playing ? "Pause video" : "Play video"}
				onClick={toggle}>
				{playing ? <RiPauseFill /> : <RiPlayFill />}
			</Button>
		</span>
	);
}

export default function MediaView({ media, active }: { media: Media; active: boolean }) {
	if (media.kind === "video") return <Clip media={media} active={active} />;
	if (media.kind === "demo")
		return (
			<div className={s.demo}>
				<DemoFor demo={media.demo} />
			</div>
		);
	return <Image className={s.image} src={media.src} alt={media.label} sizes="520px" draggable={false} />;
}
