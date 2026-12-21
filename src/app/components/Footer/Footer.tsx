import styles from "./Footer.module.scss";

const Footer = () => {
	return (
		<footer aria-label="Footer" className={styles.footer}>
			<div className={styles.row}>
				<div className={styles.meta}>
					<p>© 2026 Steffen Aichele – All rights reserved.</p>
					<p>
						Built with Next.js & SCSS <span aria-hidden="true">✨</span>
					</p>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
