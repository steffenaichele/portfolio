import type { ComponentProps } from "react";
import { cn } from "cn";

/** Flat box on the page. Lay out its children with grid classes. */
export function Card({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="card"
			className={cn("grid gap-2 rounded-2xl bg-card p-2 text-card-foreground shadow-sm md:gap-4 md:p-3", className)}
			{...props}
		/>
	);
}

export function CardContent({ className, ...props }: ComponentProps<"div">) {
	return <div data-slot="card-content" className={cn("flex flex-col gap-3 p-2 md:gap-5 md:p-4", className)} {...props} />;
}

/** Row for a logo, the title and an action. */
export function CardHeader({ className, ...props }: ComponentProps<"div">) {
	return (
		<div data-slot="card-header" className={cn("relative flex items-center gap-3 md:items-start md:gap-5", className)} {...props} />
	);
}

/** `as` is the heading level: one below the heading above the card. */
export function CardTitle({ as: Heading = "h3", className, ...props }: ComponentProps<"h3"> & { as?: "h2" | "h3" | "h4" }) {
	return <Heading data-slot="card-title" className={cn("min-w-0 flex-1 text-base leading-4.5 wrap-anywhere md:text-xl md:leading-6", className)} {...props} />;
}

export function CardDescription({ className, ...props }: ComponentProps<"p">) {
	return <p data-slot="card-description" className={cn("text-base text-paragraph-foreground", className)} {...props} />;
}

/** Quiet panel inside a card. Its corner is the card's 16px minus the card's padding. */
export function CardPanel({ className, ...props }: ComponentProps<"div">) {
	return (
		<div
			data-slot="card-panel"
			className={cn("flex flex-col rounded-lg bg-card-panel p-4 text-foreground shadow-outline md:rounded-sm md:p-6", className)}
			{...props}
		/>
	);
}
