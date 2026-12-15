"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import styles from "./CvTabs.module.scss";

type Tab = "experience" | "education";

type Props = { experience: ReactNode; education: ReactNode };

// Pill hugs the label: x/width are CSS vars so the pill can glide between tabs (see SectionNav).
const movePill = (list: HTMLElement, tab: HTMLElement) => {
	const label = tab.firstElementChild as HTMLElement;
	list.style.setProperty("--pill-x", `${tab.offsetLeft}px`);
	list.style.setProperty("--pill-w", `${label.offsetWidth}px`);
};

const CvTabs = ({ experience, education }: Props) => {
	const t = useTranslations("cv");
	const listRef = useRef<HTMLDivElement>(null);
	const [active, setActive] = useState<Tab>("experience");

	// Roving tabindex: arrows switch between the two tabs (automatic activation).
	const onKeyDown = (e: KeyboardEvent) => {
		if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
		e.preventDefault();
		const next = active === "experience" ? "education" : "experience";
		setActive(next);
		listRef.current?.querySelector<HTMLElement>(`#tab-${next}`)?.focus();
	};

	return (
		<div className={styles.tabs}>
			<div
				ref={listRef}
				role="tablist"
				className={styles.list}
				onKeyDown={onKeyDown}
				onMouseOver={(e) => {
					const tab = (e.target as HTMLElement).closest<HTMLElement>("[role=tab]");
					if (tab && listRef.current) movePill(listRef.current, tab);
				}}>
				<button
					id="tab-experience"
					role="tab"
					type="button"
					aria-selected={active === "experience"}
					aria-controls="panel-experience"
					tabIndex={active === "experience" ? 0 : -1}
					className={`text-body ${styles.tab}`}
					onClick={() => setActive("experience")}>
					<span className={styles.label}>{t("experience_heading")}</span>
				</button>
				<button
					id="tab-education"
					role="tab"
					type="button"
					aria-selected={active === "education"}
					aria-controls="panel-education"
					tabIndex={active === "education" ? 0 : -1}
					className={`text-body ${styles.tab}`}
					onClick={() => setActive("education")}>
					<span className={styles.label}>{t("education_heading")}</span>
				</button>
				<span className={styles.pill} aria-hidden="true" />
			</div>
			<div
				id="panel-experience"
				role="tabpanel"
				aria-labelledby="tab-experience"
				hidden={active !== "experience"}
				className={styles.panel}>
				{experience}
			</div>
			<div
				id="panel-education"
				role="tabpanel"
				aria-labelledby="tab-education"
				hidden={active !== "education"}
				className={styles.panel}>
				{education}
			</div>
		</div>
	);
};

export default CvTabs;
