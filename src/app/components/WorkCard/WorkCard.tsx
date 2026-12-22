import type { ReactNode } from "react";

import styles from "./WorkCard.module.scss";

interface WorkCardProps {
	slug: string;
	title: string;
	context?: string;
	/** Das Bild, z. B. <Image src={importiertesBild} … /> — bestimmt die Kartenhöhe. */
	children: ReactNode;
	onOpen: () => void;
}

const WorkCard = ({ slug, title, context, children, onOpen }: WorkCardProps) => (
	<article className={styles.workCard} data-slug={slug}>
		{children}
		<div className={styles.text}>
			<h2 className={styles.title}>{title}</h2>
			{context && <p className={styles.context}>{context}</p>}
		</div>
		<button type="button" className={styles.trigger} aria-label={title} aria-haspopup="dialog" onClick={onOpen} />
	</article>
);

export default WorkCard;
