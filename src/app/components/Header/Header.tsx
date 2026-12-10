"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import Logo from "../Logo/Logo";
import Button from "../Button/Button";
// import Icon from "../Icon/Icon";
import styles from "./Header.module.scss";

// Header trägt nur noch das Logo.
const Header = () => {
	const t = useTranslations("layout");

	return (
		<header
			className={styles.header}
			aria-label="Site header">
				<Link
					href="/"
					aria-label={t("header.logo_label")}
					className={styles.logoButton}>
					<Logo />
				</Link>
			<Button content="text" variant="plain" size="md" aria-label="Language switcher">
				<span>hi</span>
			</Button>
		</header>
	);
};

export default Header;
