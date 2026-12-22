"use client";

// Inside the dialog of WorkSection: text, a looping column of media, previews.
// In portrait the media is on top and the text is a sheet below.
import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { RiArrowDownSLine, RiArrowRightLine, RiArrowUpSLine, RiCloseLine, RiCursorFill } from "@remixicon/react";
import type { Media, Project } from "../../data/projects";
import Button from "../Button/Button";
import Icon from "../Icon";
import Carousel, { type CarouselHandle } from "./Carousel";
import s from "./ProjectModal.module.scss";

export default function ProjectModal({ project, close }: { project: Project; close: () => void }) {
	const { media } = project;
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
				<dl className={s.facts}>
					<dt>Client</dt>
					<dd>{project.context}</dd>
					<dt>Year</dt>
					<dd>{project.year}</dd>
					<dt>Role</dt>
					<dd>{project.role}</dd>
					<dt>Team</dt>
					<dd>{project.team}</dd>
				</dl>
				{/* The case study pages don't exist yet, so this link 404s. */}
				<div className={s.cta}>
					<Button href={`/work/${project.slug}`} size="lg" content="trailingIcon">
						<span>Read case study</span>
						<Icon icon={RiArrowRightLine} />
					</Button>
					<span className={s.minutes}>~ {project.readingTime} min</span>
				</div>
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
							className={s.hit}
							onClick={() => carousel.current?.go(-1)}>
							<Icon icon={RiArrowUpSLine} />
						</Button>
						<Previews media={media} index={index} select={(i) => carousel.current?.to(i)} />
						<Button variant="secondary" content="icon" aria-label="Next" className={s.hit} onClick={() => carousel.current?.go(1)}>
							<Icon icon={RiArrowDownSLine} />
						</Button>
					</div>
				</>
			)}
			<div className={s.close}>
				<Button variant="transparent" content="icon" aria-label="Close" className={s.hit} onClick={close}>
					<Icon icon={RiCloseLine} />
				</Button>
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
			onPointerLeave={() => setHovered(null)}
			onBlur={() => setHovered(null)}>
			{media.map((m, i) => (
				<button
					key={i}
					type="button"
					className={s.preview}
					aria-current={i === index || undefined}
					// Not on a tap: there is no leaving, the pill would stay behind.
					onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(i)}
					onFocus={(e) => e.currentTarget.matches(":focus-visible") && setHovered(i)}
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
