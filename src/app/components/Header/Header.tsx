"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { RiCloseLine, RiMenuLine } from "@remixicon/react";
import Logo from "../Logo/Logo";
import SectionNav from "../SectionNav/SectionNav";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import { Button } from "../ui/button";
import styles from "./Header.module.scss";

const HomeLink = ({ className }: { className?: string }) => (
	<Link href="/" aria-label="Steffen Aichele – Home" className={className}>
		<Logo />
	</Link>
);

/** With the section nav on the home page. Other pages, like the design system, bring their own navigation. */
const Header = () =>
	usePathname() === "/" ? (
		<HomeHeader />
	) : (
		<header className={styles.plain} aria-label="Site header">
			<HomeLink />
			<ThemeToggle />
		</header>
	);

const HomeHeader = () => {
	const [open, setOpen] = useState(false); // the menu below lg, the nav is always there above
	const menuRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		if (!open) return;
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key !== "Escape") return;
			setOpen(false);
			menuRef.current?.focus();
		};
		document.addEventListener("keydown", onKeyDown);
		return () => document.removeEventListener("keydown", onKeyDown);
	}, [open]);

	return (
		<header
			className={styles.header}
			aria-label="Site header"
			data-open={open || undefined}
			onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
			{open && <div className={styles.backdrop} aria-hidden="true" onClick={() => setOpen(false)} />}
			<div className={styles.blur} aria-hidden="true">
				<span />
				<span />
				<span />
				<span />
			</div>
			<HomeLink className={styles.logo} />
			<div className={styles.menu}>
				<Button
					ref={menuRef}
					variant="ghost"
					size="icon"
					aria-label="Menu"
					aria-expanded={open}
					aria-controls="section-nav"
					onClick={() => setOpen(!open)}>
					{open ? <RiCloseLine /> : <RiMenuLine />}
				</Button>
			</div>
			<SectionNav id="section-nav" onNavigate={() => setOpen(false)} />
			<ThemeToggle />
		</header>
	);
};

export default Header;
