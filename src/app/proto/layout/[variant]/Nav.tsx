"use client";

import { useRef } from "react";
import { useActiveSection } from "../../../lib/useActiveSection";
import s from "./variant.module.scss";

const SECTIONS = [
	["work", "Work"],
	["about-me", "About"],
	["cv", "CV"],
] as const;

export default function Nav() {
	const ref = useRef<HTMLElement>(null);
	const [active, jump] = useActiveSection(SECTIONS, ref);
	return (
		<nav ref={ref} className={s.nav} aria-label="Navigation">
			{SECTIONS.map(([id, label]) => (
				<a key={id} href={`#${id}`} data-section={id} aria-current={active === id ? "location" : undefined} onClick={() => jump(id)}>
					{label}
				</a>
			))}
		</nav>
	);
}
