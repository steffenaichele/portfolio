import Image from "next/image";
import { useTranslations } from "next-intl";
import { RiArrowRightUpLine } from "@remixicon/react";

import type { CvEntry } from "../../data/cv";
import Button from "../Button/Button";
import Icon from "../Icon";
import styles from "./CvItem.module.scss";

const CvItem = ({ organization, description, roles }: Omit<CvEntry, "id">) => {
	const t = useTranslations("cv");

	return (
		<div className={styles.item}>
			<div className={styles.content}>
				{organization && (
					<div className={styles.header}>
						<Image src={organization.logo} alt="" className={styles.logo} />
						<h3 className={styles.title}>{organization.name}</h3>
						<Button
							variant="transparent"
							size="sm"
							content="icon"
							href={organization.href}
							external
							className={styles.link}
							aria-label={t("visit_organization_label", { organization: organization.name })}>
							<Icon icon={RiArrowRightUpLine} />
						</Button>
					</div>
				)}
				{description && <p className={styles.description}>{description}</p>}
			</div>
			<div className={styles.roles}>
				{roles.map((group) => (
					<div key={group[0].title} className={styles.group}>
						{group.map((role) => (
							<div key={role.title} className={styles.role}>
								<h4 className={styles.roleTitle}>{role.title}</h4>
								<p className={styles.date}>{role.date}</p>
							</div>
						))}
					</div>
				))}
			</div>
		</div>
	);
};

export default CvItem;
