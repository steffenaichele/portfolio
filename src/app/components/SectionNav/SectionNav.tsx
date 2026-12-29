"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useActiveSection } from "../../lib/useActiveSection";
import styles from "./SectionNav.module.scss";

type Section = readonly [id: string, label: string];

const PAGES: Record<string, Section[]> = {
	"/": [
		["work", "Work"],
		["about-me", "About"],
		["cv", "CV"],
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
	const [active, jump] = useActiveSection(sections, navRef);
	const [ready, setReady] = useState(false);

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
				if (id) jump(id);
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
