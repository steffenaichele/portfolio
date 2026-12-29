import { useEffect, useRef, useState, type RefObject } from "react";

/**
 * The section a page navigation should mark, and a function to call when one of its links is clicked.
 * `sections` has to be the same array on every render.
 */
export function useActiveSection(sections: readonly (readonly [id: string, ...rest: unknown[]])[], navRef: RefObject<HTMLElement | null>) {
	const [active, setActive] = useState(sections[0][0]);
	const lockedRef = useRef(false); // true while a link-click scroll is running
	const scrollingRef = useRef(false); // true once that scroll actually started

	// Active = last section whose top reached the nav's top edge, or where a click on its link stops
	// (scroll-margin) if that is lower. A midline would flip too early.
	// At the page bottom the last section wins (it may be too short to reach the line).
	useEffect(() => {
		const update = () => {
			if (lockedRef.current) {
				scrollingRef.current = true;
				return;
			}
			const atBottom =
				window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
			const navTop = navRef.current?.getBoundingClientRect().top ?? 0;
			let current = sections[0][0];
			for (const [id] of sections) {
				const el = document.getElementById(id);
				if (!el) continue;
				const line = Math.max(navTop, parseFloat(getComputedStyle(el).scrollMarginTop)) + 2;
				if (el.getBoundingClientRect().top <= line) current = id;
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
	}, [sections, navRef]);

	// Mark the section now; scroll updates are paused until the scroll ends (scrollend).
	// No scroll event within 150ms means nothing will scroll (already at the target), so unlock.
	// A fixed timeout would end mid-scroll on long jumps.
	const jump = (id: string) => {
		setActive(id);
		lockedRef.current = true;
		scrollingRef.current = false;
		setTimeout(() => {
			if (!scrollingRef.current) lockedRef.current = false;
		}, 150);
	};

	return [active, jump] as const;
}
