"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { RiMoonLine, RiSunLine } from "@remixicon/react";
import Button from "../Button/Button";
import Icon from "../Icon";

type Theme = "light" | "dark";

// The inline script in layout.tsx sets data-theme before paint when a choice
// is stored; without one we follow the system preference.
const ThemeToggle = () => {
	const t = useTranslations("layout");
	const [theme, setTheme] = useState<Theme | null>(null);

	useEffect(() => {
		const stored = document.documentElement.dataset.theme as Theme | undefined;
		setTheme(
			stored ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
		);
	}, []);

	const toggle = () => {
		const next: Theme = theme === "dark" ? "light" : "dark";
		document.documentElement.dataset.theme = next;
		localStorage.setItem("theme", next);
		setTheme(next);
	};

	return (
		<Button
			content="icon"
			variant="transparent"
			size="md"
			onClick={toggle}
			aria-label={t("header.theme_toggle")}
			aria-pressed={theme === "dark"}>
			<Icon icon={theme === "dark" ? RiMoonLine : RiSunLine} />
		</Button>
	);
};

export default ThemeToggle;
