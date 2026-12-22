"use client";

// The project modal: fixed text left, a looping column of media, previews right.
import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { RiArrowDownSLine, RiArrowUpSLine, RiCursorFill } from "@remixicon/react";
import Button from "../../components/Button/Button";
import Icon from "../../components/Icon";
import type { Project } from "../showcase/data";
import Carousel, { type CarouselHandle } from "./Carousel";
import type { Media } from "./media";
import { Close, Cta, Facts, hit } from "./parts";
import s from "./Column.module.scss";

export default function Column({ project, media, close }: { project: Project; media: Media[]; close: () => void }) {
	const carousel = useRef<CarouselHandle>(null);
	const [index, setIndex] = useState(0);
	return (
		<>
			<div className={s.scrim} data-dismiss="" />
			<div className={s.info}>
				<h2 id="modal-title" className={s.title}>
					{project.title}
				</h2>
				<p className={`text-body ${s.summary}`}>{project.summary}</p>
				<Facts project={project} className={s.facts} />
				<Cta project={project} />
			</div>
			<Carousel ref={carousel} media={media} onIndex={setIndex} className={s.stage} />
			{media.length > 1 && (
				<>
					{(["top", "bottom"] as const).map((edge) => (
						<div key={edge} className={s.blur} data-edge={edge} aria-hidden="true">
							<span />
							<span />
							<span />
							<span />
						</div>
					))}
					<div className={s.rail}>
						<Button
							variant="secondary"
							content="icon"
							aria-label="Previous"
							className={hit}
							onClick={() => carousel.current?.go(-1)}>
							<Icon icon={RiArrowUpSLine} />
						</Button>
						<Previews media={media} index={index} select={(i) => carousel.current?.to(i)} />
						<Button variant="secondary" content="icon" aria-label="Next" className={hit} onClick={() => carousel.current?.go(1)}>
							<Icon icon={RiArrowDownSLine} />
						</Button>
					</div>
				</>
			)}
			<div className={s.close}>
				<Close close={close} />
			</div>
		</>
	);
}

/** Same pill as SectionNav. It rests dimmed on the active preview and follows the hovered one. */
function Previews({ media, index, select }: { media: Media[]; index: number; select: (item: number) => void }) {
	const [hovered, setHovered] = useState<number | null>(null);
	return (
		<div
			className={s.previews}
			style={{ "--index": hovered ?? index } as CSSProperties}
			onMouseLeave={() => setHovered(null)}
			onBlur={() => setHovered(null)}>
			{media.map((m, i) => (
				<button
					key={i}
					type="button"
					className={s.preview}
					aria-current={i === index || undefined}
					onMouseEnter={() => setHovered(i)}
					onFocus={() => setHovered(i)}
					onClick={() => select(i)}>
					{m.kind === "demo" ? (
						<span className={s.demo}>
							<RiCursorFill size={12} />
						</span>
					) : (
						<Image src={m.kind === "video" ? m.poster : m.src} alt="" sizes="48px" draggable={false} />
					)}
					<span className={s.name}>
						<span className={s.number}>
							{i + 1}/{media.length}
						</span>
						{m.label}
					</span>
				</button>
			))}
			<span className={s.pill} aria-hidden="true" />
		</div>
	);
}
