"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { projects } from "../showcase/data";
import g from "../showcase/grids.module.scss";
import Column from "./Column";
import { fly } from "./flight";
import { content } from "./media";
import s from "./harness.module.scss";

const cardOf = (slug: string) => document.querySelector<HTMLElement>(`[data-slug="${slug}"]`)!;

interface HarnessProps {
	initialSlug: string | null;
}

export default function Harness({ initialSlug }: HarnessProps) {
	const [slug, setSlug] = useState(initialSlug && content[initialSlug] ? initialSlug : null);
	const [run, setRun] = useState(0); // remounts the modal so its entrance replays
	const dialogRef = useRef<HTMLDialogElement>(null);
	const pageRef = useRef<HTMLElement>(null);
	const project = projects.find((x) => x.slug === slug);

	const clicked = useRef(false); // opened from a card, not from the URL

	// While the exit still runs the slug hasn't changed, so the run bump is what reopens the same card.
	const openProject = (next: string) => {
		clicked.current = true;
		setSlug(next);
		if (!dialogRef.current?.open) setRun((r) => r + 1);
	};

	useLayoutEffect(() => {
		const d = dialogRef.current;
		if (!d || !slug || d.open) return;
		// The page zooms out around the middle of the screen, not of its own box.
		const page = pageRef.current!;
		const { left, top } = page.getBoundingClientRect();
		page.style.transformOrigin = `${innerWidth / 2 - left}px ${innerHeight / 2 - top}px`;
		d.showModal();
		d.focus({ preventScroll: true });
		if (clicked.current) fly(d, cardOf(slug));
	}, [slug, run]);

	useEffect(() => {
		const url = new URL(location.href);
		if (slug) url.searchParams.set("p", slug);
		else url.searchParams.delete("p");
		history.replaceState(null, "", url);
	}, [slug]);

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
		cardOf(slug).focus({ preventScroll: true });
	};

	return (
		<>
			<section ref={pageRef} className={`${g.masonry} ${s.page}`} aria-label="Work">
				{projects.map((x) => (
					<button
						key={x.slug}
						type="button"
						className={g.card}
						data-slug={x.slug}
						aria-haspopup="dialog"
						onClick={() => openProject(x.slug)}>
						<span className={g.media}>
							<Image src={x.cover} alt="" sizes="(width <= 768px) 100vw, 40vw" />
						</span>
						<span className={g.caption}>
							<span className={g.title}>{x.title}</span>
							<span className={g.meta}>{x.context}</span>
						</span>
					</button>
				))}
			</section>
			<dialog
				ref={dialogRef}
				className={s.dialog}
				tabIndex={-1}
				aria-labelledby="modal-title"
				onClose={onClose}
				onClick={(e) => {
					if ((e.target as HTMLElement).dataset.dismiss !== undefined) close();
				}}>
				{project && <Column key={run} project={project} close={close} media={content[project.slug]} />}
			</dialog>
		</>
	);
}
