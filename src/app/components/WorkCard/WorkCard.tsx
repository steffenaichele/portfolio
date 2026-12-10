import type { ReactNode } from "react";

import styles from "./WorkCard.module.scss";

interface WorkCardProps {
	title: string;
	context?: string;
	/** Das Bild, z. B. <Image src={importiertesBild} … /> — bestimmt die Kartenhöhe. */
	children: ReactNode;
}

const WorkCard = ({ title, context, children }: WorkCardProps) => (
	<article className={styles.workCard}>
		<div className={styles.image}>{children}</div>
		<div className={styles.text}>
			<h2 className={styles.title}>{title}</h2>
			{context && <p className={styles.context}>{context}</p>}
		</div>
	</article>
);

export default WorkCard;
