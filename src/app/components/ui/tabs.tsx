"use client";

import type { MouseEvent } from "react";
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cn } from "cn";
import styles from "./tabs.module.scss";

export function Tabs({ className, ...props }: Omit<TabsPrimitive.Root.Props, "orientation">) {
	return <TabsPrimitive.Root data-slot="tabs" className={cn("flex flex-col", className)} {...props} />;
}

// The pill follows the hovered tab. Position and width are CSS variables, so it can glide (see SectionNav).
const movePill = (e: MouseEvent<HTMLElement>) => {
	const tab = (e.target as HTMLElement).closest<HTMLElement>("[role=tab]");
	if (!tab) return;
	e.currentTarget.style.setProperty("--pill-x", `${tab.offsetLeft}px`);
	e.currentTarget.style.setProperty("--pill-w", `${tab.offsetWidth}px`);
};

/** Arrow keys switch tabs at once. */
export function TabsList({ className, children, ...props }: Omit<TabsPrimitive.List.Props, "onMouseOver">) {
	return (
		<TabsPrimitive.List
			data-slot="tabs-list"
			activateOnFocus
			className={cn("relative isolate flex gap-4", styles.list, className)}
			{...props}
			onMouseOver={movePill}>
			{children}
			<span className={styles.pill} aria-hidden="true" />
		</TabsPrimitive.List>
	);
}

export function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
	return (
		<TabsPrimitive.Tab
			data-slot="tabs-trigger"
			className={cn(
				"relative flex h-6 cursor-pointer items-center text-xl leading-none text-tertiary-foreground sm:text-3xl sm:leading-none",
				// 20px text needs more contrast than 32px text.
				"max-sm:not-data-active:not-hover:text-muted-foreground",
				"hover:text-primary-foreground active:scale-97 data-active:not-hover:text-foreground",
				"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
				styles.trigger,
				className,
			)}
			{...props}
		/>
	);
}

/** Hidden panels stay in the page, so their content can be found and doesn't load again. */
export function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
	return <TabsPrimitive.Panel data-slot="tabs-content" keepMounted className={cn("focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring", className)} {...props} />;
}
