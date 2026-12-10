"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { RiArrowLeftSLine, RiArrowRightSLine, RiCloseLine } from "@remixicon/react";

import type { CaseStudy } from "../../data/caseStudies";
import { useZoomModal } from "../../hooks/useZoomModal";
import { prefersReducedMotion } from "../../lib/motion";
import Button from "../Button/Button";
import Icon from "../Icon";
import styles from "./WorkCard.module.scss";

interface WorkCardProps {
	caseStudy: CaseStudy;
}

const WorkCard = ({ caseStudy }: WorkCardProps) => {
	const t = useTranslations("workModal");
	const { isOpen, open, close, dialogRef } = useZoomModal();
	const trackRef = useRef<HTMLDivElement>(null);
	const [index, setIndex] = useState(0);

	const allShots = caseStudy.shots ?? [];
	const cardShots = allShots.slice(0, 3);
	const last = allShots.length - 1;

	const go = (n: number) => {
		const next = Math.min(Math.max(n, 0), last);
		trackRef.current?.children[next]?.scrollIntoView({
			inline: "center",
			block: "nearest",
			behavior: prefersReducedMotion() ? "instant" : "smooth",
		});
	};

	// Index folgt dem Scroll-Stand, damit auch Swipe/Trackpad den Zähler setzen.
	const onScroll = () => {
		const track = trackRef.current;
		if (track) setIndex(Math.round(track.scrollLeft / track.clientWidth));
	};

	const onKeyDown = (e: React.KeyboardEvent) => {
		if (e.key === "ArrowRight") go(index + 1);
		else if (e.key === "ArrowLeft") go(index - 1);
	};

	return (
		<article className={styles.workCard}>
			<div className={styles.textWrapper}>
				<h2 className={styles.headline}>
					<button
						type="button"
						className={styles.trigger}
						aria-haspopup="dialog"
						aria-expanded={isOpen}
						onClick={() => {
							setIndex(0);
							open();
						}}>
						{caseStudy.headline}
					</button>
				</h2>
				<p className={styles.subline}>{caseStudy.subline}</p>
			</div>
			<div className={`${styles.shots} ${caseStudy.id}`} aria-hidden="true">
				{cardShots.map((shot) => (
					<div className={styles.shotWrapper} key={shot.src}>
						<Image src={shot.src} alt="" width={300} height={200} className={styles.shot} />
					</div>
				))}
			</div>

			<dialog
				ref={dialogRef}
				aria-label={caseStudy.title}
				closedby="any"
				className={`t-modal ${styles.modal}`}
				onKeyDown={onKeyDown}>
				<div className={styles.info}>
					<p className={styles.meta}>
						{caseStudy.title}
						{caseStudy.timeframe && ` · ${caseStudy.timeframe}`}
					</p>
					<h2 className={styles.modalHeadline}>{caseStudy.headline}</h2>
					{caseStudy.subline && <p className={styles.modalSubline}>{caseStudy.subline}</p>}
					{caseStudy.context && <p className={styles.context}>{caseStudy.context}</p>}
					{caseStudy.tags && (
						<ul className={styles.tags}>
							{caseStudy.tags.map((tag) => (
								<li key={tag}>{tag}</li>
							))}
						</ul>
					)}
					{caseStudy.caseHref && (
						<Button href={caseStudy.caseHref} variant="filled" size="md" content="text">
							<span>{t("cta")}</span>
						</Button>
					)}
				</div>

				{allShots.length > 0 && (
					<div className={styles.gallery}>
						<div ref={trackRef} className={styles.track} onScroll={onScroll}>
							{allShots.map((shot, n) => (
								<div key={shot.src} className={styles.slide}>
									<Image
										src={shot.src}
										alt={shot.alt}
										fill
										sizes="(max-width: 900px) 90vw, 60vw"
										priority={n === 0}
										className={styles.image}
									/>
								</div>
							))}
						</div>
						<p className={styles.caption}>
							{allShots[index]?.alt}
							{last > 0 && ` · ${t("counter", { current: index + 1, total: allShots.length })}`}
						</p>
						{last > 0 && (
							<>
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
							</>
						)}
					</div>
				)}

				<div className={styles.close}>
					<Button variant="filled" size="sm" content="icon" aria-label={t("close")} onClick={close}>
						<Icon icon={RiCloseLine} />
					</Button>
				</div>
			</dialog>
		</article>
	);
};

export default WorkCard;
