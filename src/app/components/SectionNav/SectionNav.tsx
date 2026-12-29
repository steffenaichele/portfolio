"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import styles from "./SectionNav.module.scss";

type Section = readonly [id: string, label: string];

const PAGES: Record<string, Section[]> = {
	"/": [
		["work", "Work"],
		["about-me", "About"],
		["cv", "CV"],
	],
	"/design-system": [
		["color", "Color"],
		["type", "Type"],
		["shape", "Shape"],
		["motion", "Motion"],
		["parts", "Parts"],
		["screen", "Screen"],
	],
};

const INDENT = 12; // = padding-left of the active link in SectionNav.module.scss

// Pill follows the link's final width: padding animates, so offsetWidth would be mid-transition.
const movePill = (nav: HTMLElement, link: HTMLElement) => {
	const label = link.firstElementChild as HTMLElement;
	const width = label.offsetWidth + (link.ariaCurrent ? INDENT : 0);
	nav.style.setProperty("--pill-y", `${link.offsetTop}px`);
	nav.style.setProperty("--pill-w", `${width}px`);
};

const SectionNav = () => {
	const pathname = usePathname();
	const sections = PAGES[pathname];
	return sections && <Nav key={pathname} sections={sections} />;
};

const Nav = ({ sections }: { sections: Section[] }) => {
	const navRef = useRef<HTMLElement>(null);
	const [active, setActive] = useState(sections[0][0]);
	const [ready, setReady] = useState(false);
	const lockedRef = useRef(false); // true while a link-click scroll is running
	const scrollingRef = useRef(false); // true once that scroll actually started

	// Active = last section whose top reached the nav's top edge. A midline would flip too early.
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
			let current = sections[0][0];
			for (const [id] of sections) {
				const el = document.getElementById(id);
				if (el && el.getBoundingClientRect().top <= line) current = id;
			}
			setActive(atBottom ? sections[sections.length - 1][0] : current);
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
	}, [sections]);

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
				if (!id) return;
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
			aria-label="Navigation">
			{sections.map(([id, label]) => (
				<a
					key={id}
					href={`#${id}`}
					data-section={id}
					aria-current={active === id ? "location" : undefined}
					className={`text-base ${styles.link}`}>
					<span className={styles.label}>{label}</span>
				</a>
			))}
			<span className={styles.indicator} aria-hidden="true" />
			<span className={styles.pill} aria-hidden="true" />
		</nav>
	);
};

export default SectionNav;
