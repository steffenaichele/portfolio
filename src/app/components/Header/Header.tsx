"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import Logo from "../Logo/Logo";
import styles from "./Header.module.scss";

// Header trägt nur noch das Logo.
const Header = () => {
	const t = useTranslations("layout");

	return (
		<header
			className={styles.header}
			aria-label="Site header">
			<div className={`${styles.wrapper}`}>
				<Link
					href="/"
					aria-label={t("header.logo_label")}
					className={styles.logoButton}>
					<Logo />
				</Link>
			</div>
		</header>
	);
};

export default Header;
