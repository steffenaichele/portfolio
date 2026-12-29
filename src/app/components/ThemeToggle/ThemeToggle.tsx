"use client";

import { useSyncExternalStore } from "react";
import { RiMoonLine, RiSunLine } from "@remixicon/react";
import { Toggle } from "../ui/toggle";

type Theme = "light" | "dark";

// The inline script in layout.tsx sets data-theme before paint when a choice
// is stored; without one we follow the system preference.
const DARK = "(prefers-color-scheme: dark)";

const subscribe = (onChange: () => void) => {
	const media = matchMedia(DARK);
	const observer = new MutationObserver(onChange);
	observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
	media.addEventListener("change", onChange);
	return () => {
		observer.disconnect();
		media.removeEventListener("change", onChange);
	};
};

const getTheme = (): Theme =>
	(document.documentElement.dataset.theme as Theme | undefined) ??
	(matchMedia(DARK).matches ? "dark" : "light");

const ThemeToggle = () => {
	const theme = useSyncExternalStore(subscribe, getTheme, () => null);

	const toggle = () => {
		const next: Theme = theme === "dark" ? "light" : "dark";
		document.documentElement.dataset.theme = next;
		localStorage.setItem("theme", next);
	};

	return (
		<Toggle size="icon" pressed={theme === "dark"} onPressedChange={toggle} aria-label="Dark mode">
			{theme === "dark" ? <RiMoonLine /> : <RiSunLine />}
		</Toggle>
	);
};

export default ThemeToggle;
