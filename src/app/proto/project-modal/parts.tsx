"use client";

// Small pieces of the project modal.
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { RiArrowRightLine, RiCloseLine, RiPauseFill, RiPlayFill } from "@remixicon/react";
import Button from "../../components/Button/Button";
import Icon from "../../components/Icon";
import type { Project } from "../showcase/data";
import DemoFor from "../showcase/Demos";
import type { Media } from "./media";
import s from "./parts.module.scss";

export const prefersReduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useKeys(keys: Record<string, () => void>) {
	useEffect(() => {
		const onKey = (e: KeyboardEvent) => {
			if (e.metaKey || e.ctrlKey || e.altKey || !keys[e.key]) return;
			e.preventDefault();
			keys[e.key]();
		};
		document.addEventListener("keydown", onKey);
		return () => document.removeEventListener("keydown", onKey);
	});
}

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
			<button type="button" className={s.playBtn} aria-label={playing ? "Pause video" : "Play video"} onClick={toggle}>
				{playing ? <RiPauseFill size={16} /> : <RiPlayFill size={16} />}
			</button>
		</span>
	);
}

export function MediaView({ media, active = true, sizes }: { media: Media; active?: boolean; sizes: string }) {
	if (media.kind === "video") return <Clip media={media} active={active} />;
	if (media.kind === "demo")
		return (
			<div className={s.demo}>
				<DemoFor demo={media.demo} />
			</div>
		);
	return <Image className={s.image} src={media.src} alt={media.label} sizes={sizes} draggable={false} />;
}

export function Facts({ project, className = "" }: { project: Project; className?: string }) {
	return (
		<dl className={`${s.facts} ${className}`}>
			<dt>Client</dt>
			<dd>{project.context}</dd>
			<dt>Year</dt>
			<dd>{project.year}</dd>
			<dt>Role</dt>
			<dd>{project.role}</dd>
			<dt>Team</dt>
			<dd>{project.team}</dd>
		</dl>
	);
}

/** Case studies don't exist yet, so /work/* 404s. */
export function Cta({ project }: { project: Project }) {
	return (
		<div className={s.cta}>
			<Button href={`/work/${project.slug}`} size="lg" content="trailingIcon">
				<span>Read case study</span>
				<Icon icon={RiArrowRightLine} />
			</Button>
			<span className={s.minutes}>~ {project.readingTime} min</span>
		</div>
	);
}

export function Close({ close }: { close: () => void }) {
	return (
		<Button variant="transparent" content="icon" aria-label="Close" onClick={close} className={s.hit}>
			<Icon icon={RiCloseLine} />
		</Button>
	);
}

/** Enlarges an icon button's hit area to 40px without changing how it looks. */
export const hit = s.hit;
