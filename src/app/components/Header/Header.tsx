import Link from "next/link";
import Logo from "../Logo/Logo";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import styles from "./Header.module.scss";

const Header = () => {
	return (
		<header
			className={styles.header}
			aria-label="Site header">
				<Link
					href="/"
					aria-label="Steffen Aichele – Home">
					<Logo />
				</Link>
			<ThemeToggle />
		</header>
	);
};

export default Header;
