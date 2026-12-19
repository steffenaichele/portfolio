import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { RiAddLine, RiArrowRightLine, RiArrowRightUpLine } from "@remixicon/react";
import Button from "./components/Button/Button";
import Icon from "./components/Icon";
import CvTabs from "./components/CvTabs/CvTabs";
import WorkCard from "./components/WorkCard/WorkCard";
import placeholder1 from "@/images/placeholder1.jpg";
import placeholder2 from "@/images/placeholder2.jpg";
import placeholder4 from "@/images/placeholder4.png";
import styles from "./page.module.scss";

const variants = ["primary", "secondary", "transparent"] as const;
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export async function generateMetadata(): Promise<Metadata> {
	const t = await getTranslations("home");
	return {
		title: t("meta_title"),
		description: t("meta_description"),
	};
}

export default async function Home() {
	const t = await getTranslations("home");

	return (
		<>
			<section id="work" className={`${styles.section} ${styles.work}`}>
				<WorkCard
					title="Strengthen a community by revamping the platform"
					context="sauberle">
					<Image src={placeholder1} alt="" sizes="50vw" />
				</WorkCard>
				<WorkCard title="Eventmanagement, oida" context="sauberle">
					<Image src={placeholder2} alt="Dashboard" sizes="50vw" />
				</WorkCard>
				<WorkCard title="Habit App" context="sauberle">
					<Image src={placeholder4} alt="" sizes="50vw" />
				</WorkCard>
			</section>

			<section
				id="about-me"
				className={`${styles.section} ${styles.aboutme}`}>
				<p className={`text-body ${styles.greeting}`}>
					{t("greeting")}
				</p>
				<h1 className={`text-body ${styles.heading}`}>
					{t("hero_text_1")}
					<br />
					<br />
					{t("hero_text_2")}
				</h1>
				<Image
					src="/me.jpg"
					alt={t("img_alt")}
					width={76}
					height={76}
					className={styles.heroImage}
				/>
			</section>

			<section id="cv" className={`${styles.section} ${styles.cv}`}>
				<CvTabs
					experience={
						<div className={`${styles.cv_list}`}>
							<div className={`${styles.cv_item} ${styles.current}`}>
								<div className={styles.cv_item__content}>
									<p className={styles.cv_item__description}>
										lorem ipsum dolor sit amet, consectetur
										adipiscing elit. Sed do eiusmod tempor
										incididunt ut labore et dolore magna aliqua.
									</p>
								</div>
								<div
									className={styles.cv_item__roles_container}>
									<div className={styles.cv_item_roles}>
										<div className={styles.cv_item_role}>
											<h5
												className={
													styles.cv_item_role_title
												}>
												Freelance Visual & Product
												Designer
											</h5>
											<p
												className={
													styles.cv_item_role_date
												}>
												Since 03/25
											</p>
										</div>
									</div>
								</div>
							</div>

							<div className={styles.cv_item}>
								<div className={styles.cv_item__content}>
									<div className={styles.cv_item__header}>
										<Image
											src={placeholder1}
											alt=""
											className={styles.cv_item__logo}
										/>
										<h4 className={styles.cv_item__title}>
											Future Forms
										</h4>
										<Button
											variant="transparent"
											size="sm"
											content="icon"
											href="https://example.com"
											external
											className={styles.cv_item__link}
											aria-label="Future Forms website (opens in new window)">
											<Icon icon={RiArrowRightUpLine} />
										</Button>
									</div>
									<p className={styles.cv_item__description}>
										lorem ipsum dolor sit amet, consectetur
										adipiscing elit. Sed do eiusmod tempor
										incididunt ut labore et dolore magna aliqua.
									</p>
								</div>
								<div
									className={styles.cv_item__roles_container}>
									<div className={styles.cv_item_roles}>
										<div className={styles.cv_item_role}>
											<h5
												className={
													styles.cv_item_role_title
												}>
												Working Student UX Design &
												Engineering
											</h5>
											<p
												className={
													styles.cv_item_role_date
												}>
												09/23 → 06/24
											</p>
										</div>
										<div className={styles.cv_item_role}>
											<h5
												className={
													styles.cv_item_role_title
												}>
												Interaction Design Intern
											</h5>
											<p
												className={
													styles.cv_item_role_date
												}>
												03/23 → 08/23
											</p>
										</div>
									</div>
								</div>
							</div>

							<div className={styles.cv_item}>
								<div className={styles.cv_item__content}>
									<div className={styles.cv_item__header}>
										<Image
											src={placeholder1}
											alt=""
											className={styles.cv_item__logo}
										/>
										<h4 className={styles.cv_item__title}>
											halbautomaten Communicationdesign
										</h4>
										<Button
											variant="transparent"
											size="sm"
											content="icon"
											href="https://example.com"
											external
											className={styles.cv_item__link}
											aria-label="halbautomaten Communicationdesign website (opens in new window)">
											<Icon icon={RiArrowRightUpLine} />
										</Button>
									</div>
									<p className={styles.cv_item__description}>
										lorem ipsum dolor sit amet, consectetur
										adipiscing elit. Sed do eiusmod tempor
										incididunt ut labore et dolore magna aliqua.
									</p>
								</div>
								<div
									className={styles.cv_item__roles_container}>
									<div className={styles.cv_item_roles}>
										<div className={styles.cv_item_role}>
											<h5
												className={
													styles.cv_item_role_title
												}>
												Communicationdesigner
											</h5>
											<p
												className={
													styles.cv_item_role_date
												}>
												03/22 → 02/23
											</p>
										</div>
									</div>
								</div>
							</div>

							<div className={styles.cv_item}>
								<div className={styles.cv_item__content}>
									<div className={styles.cv_item__header}>
										<Image
											src={placeholder1}
											alt=""
											className={styles.cv_item__logo}
										/>
										<h4 className={styles.cv_item__title}>
											amplify design
										</h4>
										<Button
											variant="transparent"
											size="sm"
											content="icon"
											href="https://example.com"
											external
											className={styles.cv_item__link}
											aria-label="amplify design website (opens in new window)">
											<Icon icon={RiArrowRightUpLine} />
										</Button>
									</div>
									<p className={styles.cv_item__description}>
										lorem ipsum dolor sit amet, consectetur
										adipiscing elit. Sed do eiusmod tempor
										incididunt ut labore et dolore magna aliqua.
									</p>
								</div>
								<div
									className={styles.cv_item__roles_container}>
									<div className={styles.cv_item_roles}>
										<div className={styles.cv_item_role}>
											<h5
												className={
													styles.cv_item_role_title
												}>
												Digital Designer (Working
												Student)
											</h5>
											<p
												className={
													styles.cv_item_role_date
												}>
												06/21 → 09/21
											</p>
										</div>
									</div>
									<div className={styles.cv_item_roles}>
										<div className={styles.cv_item_role}>
											<h5
												className={
													styles.cv_item_role_title
												}>
												Digital Designer
											</h5>
											<p
												className={
													styles.cv_item_role_date
												}>
												01/20 → 03/21
											</p>
										</div>
										<div className={styles.cv_item_role}>
											<h5
												className={
													styles.cv_item_role_title
												}>
												Apprenticeship as Media Designer
												for Digital and Print Media
												(Conception and Visualisation)
											</h5>
											<p
												className={
													styles.cv_item_role_date
												}>
												10/18 → 01/20
											</p>
										</div>
									</div>
								</div>
							</div>

							<div className={styles.cv_item}>
								<div className={styles.cv_item__content}>
									<div className={styles.cv_item__header}>
										<Image
											src={placeholder1}
											alt=""
											className={styles.cv_item__logo}
										/>
										<h4 className={styles.cv_item__title}>
											Paperdice Solutions
										</h4>
										<Button
											variant="transparent"
											size="sm"
											content="icon"
											href="https://example.com"
											external
											className={styles.cv_item__link}
											aria-label="Paperdice Solutions website (opens in new window)">
											<Icon icon={RiArrowRightUpLine} />
										</Button>
									</div>
									<p className={styles.cv_item__description}>
										lorem ipsum dolor sit amet, consectetur
										adipiscing elit. Sed do eiusmod tempor
										incididunt ut labore et dolore magna aliqua.
									</p>
								</div>
								<div
									className={styles.cv_item__roles_container}>
									<div className={styles.cv_item_roles}>
										<div className={styles.cv_item_role}>
											<h5
												className={
													styles.cv_item_role_title
												}>
												Apprenticeship as Media Designer
												for Digital and Print Media
												(Design and Technology)
											</h5>
											<p
												className={
													styles.cv_item_role_date
												}>
												07/17 → 09/18
											</p>
										</div>
									</div>
								</div>
							</div>
						</div>
					}
					education={
						<div className={`${styles.cv_list}`}>
							<div className={styles.cv_item}>
								<div className={styles.cv_item__header}>
									<Image
										src={placeholder1}
										alt=""
										className={styles.cv_item__logo}
									/>
									<h4 className={styles.cv_item__title}>
										Hochschule für Gestaltung Schwäbisch
										Gmünd
									</h4>
									<Button
										variant="transparent"
										size="sm"
										content="icon"
										href="https://example.com"
										external
										className={styles.cv_item__link}
										aria-label="Hochschule für Gestaltung Schwäbisch Gmünd website (opens in new window)">
										<Icon icon={RiArrowRightUpLine} />
									</Button>
								</div>
								<div
									className={styles.cv_item__roles_container}>
									<div className={styles.cv_item_roles}>
										<div className={styles.cv_item_role}>
											<h5
												className={styles.cv_item_role_title}>
												Interaktionsgestaltung (BA)
											</h5>
											<p
												className={styles.cv_item_role_date}>
												Mär 21 → Jul 24
											</p>
										</div>
									</div>
								</div>
							</div>

							<div className={styles.cv_item}>
								<div className={styles.cv_item__header}>
									<Image
										src={placeholder1}
										alt=""
										className={styles.cv_item__logo}
									/>
									<h4 className={styles.cv_item__title}>
										Johannes-Gutenberg-Schule Stuttgart
									</h4>
									<Button
										variant="transparent"
										size="sm"
										content="icon"
										href="https://example.com"
										external
										className={styles.cv_item__link}
										aria-label="Johannes-Gutenberg-Schule Stuttgart website (opens in new window)">
										<Icon icon={RiArrowRightUpLine} />
									</Button>
								</div>
								<div
									className={styles.cv_item__roles_container}>
									<div className={styles.cv_item_roles}>
										<div className={styles.cv_item_role}>
											<h5
												className={
													styles.cv_item_role_title
												}>
												Mediengestalter Digital & Print
											</h5>
											<p
												className={
													styles.cv_item_role_date
												}>
												Aug 18 → Jan 20
											</p>
										</div>
									</div>
								</div>
							</div>

							<div className={styles.cv_item}>
								<div className={styles.cv_item__header}>
									<Image
										src={placeholder1}
										alt=""
										className={styles.cv_item__logo}
									/>
									<h4 className={styles.cv_item__title}>
										Gewerbliche Schule Schwäbisch Gmünd
									</h4>
									<Button
										variant="transparent"
										size="sm"
										content="icon"
										href="https://example.com"
										external
										className={styles.cv_item__link}
										aria-label="Gewerbliche Schule Schwäbisch Gmünd website (opens in new window)">
										<Icon icon={RiArrowRightUpLine} />
									</Button>
								</div>
								<div
									className={styles.cv_item__roles_container}>
									<div className={styles.cv_item_roles}>
										<div className={styles.cv_item_role}>
											<h5
												className={
													styles.cv_item_role_title
												}>
												Allgemeine Hochschulreife
												Gestaltungs- und Medientechnik
											</h5>
											<p
												className={
													styles.cv_item_role_date
												}>
												Sep 12 → Jul 16
											</p>
										</div>
									</div>
								</div>
							</div>
						</div>
					}
				/>
			</section>

			{/* Temporary: button test section */}
			<section id="button-test" className={`${styles.section} ${styles.buttonTest}`}>
				{variants.map((variant) => (
					<div key={variant} className={styles.buttonTestGroup}>
						<h2 className="text-body">{variant}</h2>
						{sizes.map((size) => (
							<div key={size} className={styles.buttonTestRow}>
								<Button variant={variant} size={size}>
									<span>{size}</span>
								</Button>
								<Button variant={variant} size={size} content="leadingIcon">
									<Icon icon={RiAddLine} />
									<span>{size}</span>
								</Button>
								<Button variant={variant} size={size} content="trailingIcon">
									<span>{size}</span>
									<Icon icon={RiArrowRightLine} />
								</Button>
								<Button variant={variant} size={size} content="icon" aria-label={`${variant} ${size} icon`}>
									<Icon icon={RiAddLine} />
								</Button>
								<Button variant={variant} size={size} disabled>
									<span>disabled</span>
								</Button>
							</div>
						))}
					</div>
				))}
			</section>
		</>
	);
}
