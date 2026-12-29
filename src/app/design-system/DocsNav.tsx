"use client";

import { useEffect, useRef } from "react";
import {
	RiApps2Line,
	RiBookOpenLine,
	RiCheckboxMultipleBlankLine,
	RiCursorLine,
	RiFolderLine,
	RiLayoutGridLine,
	RiPaletteLine,
	RiShapesLine,
	RiSpeedLine,
	RiText,
	RiToggleLine,
} from "@remixicon/react";
import { buttonVariants } from "../components/ui/button";
import { useActiveSection } from "../lib/useActiveSection";

const GROUPS = [
	["Get started", [["overview", "Overview", RiBookOpenLine]]],
	[
		"Foundation",
		[
			["color", "Color", RiPaletteLine],
			["typography", "Typography", RiText],
			["shape", "Shape", RiShapesLine],
			["layout", "Layout", RiLayoutGridLine],
			["motion", "Motion", RiSpeedLine],
		],
	],
	[
		"Components",
		[
			["buttons", "Buttons", RiCursorLine],
			["toggles", "Toggles", RiToggleLine],
			["cards", "Cards", RiCheckboxMultipleBlankLine],
			["tabs-and-progress", "Tabs & progress", RiFolderLine],
			["examples", "Examples", RiApps2Line],
		],
	],
] as const;
const SECTIONS = GROUPS.flatMap(([, sections]) => [...sections]);

/** A sidebar from lg up, below that a row that sticks to the top. */
export default function DocsNav() {
	const navRef = useRef<HTMLElement>(null);
	const listRef = useRef<HTMLDivElement>(null);
	const [active, jump] = useActiveSection(SECTIONS, navRef);

	// Not `scrollIntoView`, it would also scroll the page.
	useEffect(() => {
		const list = listRef.current!;
		const link = list.querySelector<HTMLElement>("[aria-current]")!;
		list.scrollTo({
			left: link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2,
			top: link.offsetTop - (list.clientHeight - link.offsetHeight) / 2,
		});
	}, [active]);

	return (
		<nav ref={navRef} aria-label="Design system" className="sticky top-0 z-10 -mx-6 bg-background lg:mx-0 lg:-ml-4 lg:h-dvh lg:w-60 lg:shrink-0">
			<div
				ref={listRef}
				className="relative flex gap-1 overflow-auto px-6 py-3 scrollbar-none motion-safe:scroll-smooth max-lg:mask-r-from-90% lg:h-full lg:flex-col lg:gap-6 lg:px-1 lg:py-6">
				{GROUPS.map(([group, sections]) => (
					<div key={group} className="contents lg:block">
						<p id={`nav-${sections[0][0]}`} className="mb-2 px-3 text-xs text-muted-foreground max-lg:hidden">
							{group}
						</p>
						<ul aria-labelledby={`nav-${sections[0][0]}`} className="contents lg:flex lg:flex-col lg:gap-1">
							{sections.map(([id, label, Icon]) => (
								<li key={id} className="flex shrink-0 flex-col">
									<a
										href={`#${id}`}
										aria-current={active === id ? "location" : undefined}
										onClick={() => jump(id)}
										className={buttonVariants({ variant: active === id ? "secondary" : "ghost", size: "lg" })}>
										<Icon aria-hidden="true" />
										<span className="flex-1">{label}</span>
									</a>
								</li>
							))}
						</ul>
					</div>
				))}
			</div>
		</nav>
	);
}
