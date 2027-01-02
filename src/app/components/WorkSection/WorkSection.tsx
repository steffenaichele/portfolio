"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { projects } from "../../data/projects";
import ProjectModal from "../ProjectModal/ProjectModal";
import WorkCard from "../WorkCard/WorkCard";
import { fly } from "./flight";
import s from "./WorkSection.module.scss";

const cardOf = (slug: string) => document.querySelector<HTMLElement>(`[data-slug="${slug}"]`)!;

/** The work cards and the modal they open. */
export default function WorkSection({ className }: { className: string }) {
	const [slug, setSlug] = useState<string | null>(null);
	const [run, setRun] = useState(0); // remounts the modal so its entrance replays
	const dialogRef = useRef<HTMLDialogElement>(null);
	const sectionRef = useRef<HTMLElement>(null);
	const project = projects.find((x) => x.slug === slug);

	// While the exit still runs the slug hasn't changed, so the run bump is what reopens the same card.
	const open = (next: string) => {
		setSlug(next);
		if (!dialogRef.current?.open) setRun((r) => r + 1);
	};

	useLayoutEffect(() => {
		const d = dialogRef.current;
		if (!d || !slug || d.open) return;
		// The section zooms out around the middle of the screen, not of its own box.
		const section = sectionRef.current!;
		const { left, top } = section.getBoundingClientRect();
		section.style.transformOrigin = `${innerWidth / 2 - left}px ${innerHeight / 2 - top}px`;
		d.showModal();
		d.focus({ preventScroll: true });
		fly(d, cardOf(slug));
	}, [slug, run]);

	const locked = !!slug;
	useEffect(() => {
		document.documentElement.style.overflow = locked ? "hidden" : "";
		return () => {
			document.documentElement.style.overflow = "";
		};
	}, [locked]);

	const close = () => dialogRef.current?.close();

	// Unmount only after the exit transitions ran, then hand focus back to the card.
	const onClose = async () => {
		const d = dialogRef.current;
		if (!d || !slug || d.open) return;
		fly(d, cardOf(slug), true);
		await Promise.allSettled(d.getAnimations({ subtree: true }).map((a) => a.finished));
		if (d.open) return;
		setSlug(null);
		cardOf(slug).querySelector("button")!.focus({ preventScroll: true });
	};

	return (
		<>
			<section ref={sectionRef} id="work" className={`${className} ${s.section}`}>
				{projects.map((x, i) => (
					<WorkCard key={x.slug} slug={x.slug} title={x.title} context={x.context} onOpen={() => open(x.slug)}>
						<Image
							src={x.media[0].src}
							alt=""
							loading={i === 0 ? "eager" : "lazy"} // the first card is in view on load
							// The card's width, but never below the 520px it grows to in the modal.
							sizes="clamp(520px, 30vw, 768px)"
							// Not object-fit: flight.ts needs the box to be exactly the visible image.
							className={x.media[0].src.height > x.media[0].src.width ? "h-full w-auto" : undefined}
						/>
					</WorkCard>
				))}
			</section>
			{/* Right after the section, WorkSection.module.scss relies on it. */}
			<dialog
				ref={dialogRef}
				className={s.dialog}
				tabIndex={-1}
				aria-labelledby="modal-title"
				onClose={onClose}
				onClick={(e) => {
					if ((e.target as HTMLElement).dataset.dismiss !== undefined) close();
				}}>
				{project && <ProjectModal key={run} project={project} close={close} />}
			</dialog>
		</>
	);
}
