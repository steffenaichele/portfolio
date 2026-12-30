"use client";

import { useRef, type ReactNode } from "react";
import { RiArrowLeftLine, RiArrowRightLine } from "@remixicon/react";
import { Button } from "../../../components/ui/button";
import s from "./variant.module.scss";

/** Buttons for the row inside, because a mouse has no way to scroll to the side. */
export default function SideScroll({ className, label, children }: { className: string; label: string; children: ReactNode }) {
	const ref = useRef<HTMLDivElement>(null);
	const scroll = (direction: number) => {
		const row = [...ref.current!.querySelectorAll<HTMLElement>("*")].find(
			(el) => getComputedStyle(el).overflowX === "auto" && el.scrollWidth > el.clientWidth,
		);
		row?.scrollBy({ left: direction * row.clientWidth * 0.6, behavior: "smooth" });
	};
	return (
		<div ref={ref} className={className}>
			{children}
			<div className={s.arrows}>
				<Button variant="secondary" size="icon-lg" aria-label={`Previous ${label}`} onClick={() => scroll(-1)}>
					<RiArrowLeftLine />
				</Button>
				<Button variant="secondary" size="icon-lg" aria-label={`Next ${label}`} onClick={() => scroll(1)}>
					<RiArrowRightLine />
				</Button>
			</div>
		</div>
	);
}
