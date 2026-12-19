"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import styles from "./SectionNav.module.scss";

const SECTIONS = ["work", "about-me", "cv"] as const;

const INDENT = 12; // = padding-left of the active link in SectionNav.module.scss

// Pill follows the link's final width: padding animates, so offsetWidth would be mid-transition.
const movePill = (nav: HTMLElement, link: HTMLElement) => {
	const label = link.firstElementChild as HTMLElement;
	const width = label.offsetWidth + (link.ariaCurrent ? INDENT : 0);
	nav.style.setProperty("--pill-y", `${link.offsetTop}px`);
	nav.style.setProperty("--pill-w", `${width}px`);
};

const SectionNav = () => {
	const t = useTranslations("layout.nav");
	const navRef = useRef<HTMLElement>(null);
	const [active, setActive] = useState<(typeof SECTIONS)[number]>(SECTIONS[0]);
	const [ready, setReady] = useState(false);
	const lockedRef = useRef(false); // true while a link-click scroll is running
	const scrollingRef = useRef(false); // true once that scroll actually started

	// Active = last section whose top reached the nav's top edge, which is also where scroll-snap
	// parks a section (scroll-padding-top). A midline would flip too early and fight the snap.
	// At the page bottom the last section wins (it may be too short to reach the line).
	useEffect(() => {
		const update = () => {
			if (lockedRef.current) {
				scrollingRef.current = true;
				return;
			}
			const atBottom =
				window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
			const line = (navRef.current?.getBoundingClientRect().top ?? 0) + 2;
			let current: (typeof SECTIONS)[number] = SECTIONS[0];
			for (const id of SECTIONS) {
				const el = document.getElementById(id);
				if (el && el.getBoundingClientRect().top <= line) current = id;
			}
			setActive(atBottom ? SECTIONS[SECTIONS.length - 1] : current);
		};
		update();
		window.addEventListener("scroll", update, { passive: true });
		window.addEventListener("resize", update);
		const unlock = () => {
			lockedRef.current = false;
			update();
		};
		window.addEventListener("scrollend", unlock);
		return () => {
			window.removeEventListener("scrollend", unlock);
			window.removeEventListener("scroll", update);
			window.removeEventListener("resize", update);
		};
	}, []);

	// Center the indicator on the active link (transform only, see SectionNav.module.scss).
	useEffect(() => {
		const nav = navRef.current;
		const link = nav?.querySelector<HTMLElement>(`[data-section="${active}"]`);
		if (!nav || !link) return;
		nav.style.setProperty("--indicator-y", `${link.offsetTop + link.offsetHeight / 2 - 2}px`);
		const hovered = nav.querySelector<HTMLElement>("a:hover");
		if (hovered) movePill(nav, hovered);
		// Next frame, so the indicator does not animate in from the top on first paint.
		const frame = requestAnimationFrame(() => setReady(true));
		return () => cancelAnimationFrame(frame);
	}, [active]);

	return (
		<nav
			ref={navRef}
			className={styles.nav}
			data-ready={ready || undefined}
			onClick={(e) => {
				const id = (e.target as HTMLElement).closest("a")?.dataset.section;
				if (id !== "work" && id !== "about-me" && id !== "cv") return;
				// Jump the indicator now; scroll updates are paused until the scroll ends
				// (scrollend). No scroll event within 150ms means nothing will scroll (already at
				// the target), so unlock. A fixed timeout would end mid-scroll on long jumps.
				setActive(id);
				lockedRef.current = true;
				scrollingRef.current = false;
				setTimeout(() => {
					if (!scrollingRef.current) lockedRef.current = false;
				}, 150);
			}}
			onMouseOver={(e) => {
				const link = (e.target as HTMLElement).closest<HTMLElement>("a");
				if (!link) return;
				if (navRef.current) movePill(navRef.current, link);
			}}
			aria-label={t("nav_label")}>
			<a
				href="#work"
				data-section="work"
				aria-current={active === "work" ? "location" : undefined}
				className={`text-body ${styles.link}`}>
				<span className={styles.label}>{t("work")}</span>
			</a>
			<a
				href="#about-me"
				data-section="about-me"
				aria-current={active === "about-me" ? "location" : undefined}
				className={`text-body ${styles.link}`}>
				<span className={styles.label}>{t("about")}</span>
			</a>
			<a
				href="#cv"
				data-section="cv"
				aria-current={active === "cv" ? "location" : undefined}
				className={`text-body ${styles.link}`}>
				<span className={styles.label}>{t("cv")}</span>
			</a>
			<span className={styles.indicator} aria-hidden="true" />
			<span className={styles.pill} aria-hidden="true" />
		</nav>
	);
};

export default SectionNav;
