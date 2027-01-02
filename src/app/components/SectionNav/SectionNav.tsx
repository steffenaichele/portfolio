"use client";

import { useRef, useState, type MouseEvent } from "react";
import { useActiveSection } from "../../lib/useActiveSection";
import { Button, buttonVariants } from "../ui/button";
import styles from "./SectionNav.module.scss";

const EMAIL = "hi@steffenaichele.xyz";

const SECTIONS = [
	["work", "Work"],
	["about-me", "About"],
	["cv", "CV"],
] as const;

const movePill = (e: MouseEvent<HTMLElement>) => {
	const item = (e.target as HTMLElement).closest<HTMLElement>("a, button");
	if (!item) return;
	e.currentTarget.style.setProperty("--pill-x", `${item.offsetLeft}px`);
	e.currentTarget.style.setProperty("--pill-w", `${item.offsetWidth}px`);
};

/** The home page's sections. A row, below lg the panel that Header's menu button opens. */
const SectionNav = ({ id, onNavigate }: { id: string; onNavigate: () => void }) => {
	const navRef = useRef<HTMLElement>(null);
	const [active, jump] = useActiveSection(SECTIONS, navRef);

	return (
		<nav ref={navRef} id={id} className={styles.nav} aria-label="Navigation">
			<div className={styles.items} onMouseOver={movePill}>
				{SECTIONS.map(([section, label]) => (
					<a
						key={section}
						href={`#${section}`}
						aria-current={active === section ? "location" : undefined}
						className={buttonVariants({ variant: "nav", size: "nav" })}
						onClick={() => {
							jump(section);
							onNavigate();
						}}>
						{label}
					</a>
				))}
				<Contact />
				<span className={styles.pill} aria-hidden="true" />
			</div>
		</nav>
	);
};

const Contact = () => {
	const [copied, setCopied] = useState(false);
	const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

	const copy = async () => {
		try {
			await navigator.clipboard.writeText(EMAIL);
		} catch {
			location.href = `mailto:${EMAIL}`; // no clipboard without HTTPS or permission
			return;
		}
		setCopied(true);
		clearTimeout(timer.current);
		timer.current = setTimeout(() => setCopied(false), 2000);
	};

	return (
		<>
			<Button variant="nav" size="nav" aria-label={`Contact, copy ${EMAIL}`} onClick={copy}>
				<span className={styles.swap} data-copied={copied || undefined}>
					<span>Contact</span>
					<span>Copied</span>
				</span>
				<span className={styles.email}>{EMAIL}</span>
			</Button>
			<span role="status" className="sr-only">
				{copied && "Email address copied"}
			</span>
		</>
	);
};

export default SectionNav;
