import type { Metadata } from "next";
import Image from "next/image";
import { RiAddLine, RiArrowRightLine } from "@remixicon/react";
import Button from "./components/Button/Button";
import Icon from "./components/Icon";
import CvItem from "./components/CvItem/CvItem";
import CvTabs from "./components/CvTabs/CvTabs";
import WorkCard from "./components/WorkCard/WorkCard";
import { education, experience } from "./data/cv";
import placeholder1 from "@/images/placeholder1.jpg";
import placeholder2 from "@/images/placeholder2.jpg";
import placeholder4 from "@/images/placeholder4.png";
import styles from "./page.module.scss";

const variants = ["primary", "secondary", "transparent"] as const;
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export const metadata: Metadata = {
	title: "Steffen Aichele – UX/UI Designer & Web Developer",
	description:
		"Portfolio of Steffen Aichele – UX/UI Designer and Web Developer from Schwäbisch Gmünd.",
};

export default function Home() {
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
					Hello there :)
				</p>
				<h1 className="text-body">
					I’m Steffen, a product designer and design engineer currently based in Schwäbisch Gmünd.
					<br />
					<br />
					Pushing pixels for 8 years with an engineering mindset, obsessing over the details and the why behind great products.
				</h1>
				<Image
					src="/me.jpg"
					alt="That's me!"
					width={76}
					height={76}
					className={styles.heroImage}
				/>
			</section>

			<section id="cv" className={`${styles.section} ${styles.cv}`}>
				<h2 className="sr-only">CV</h2>
				<CvTabs
					experience={
						<div className={styles.cv_list}>
							{experience.map(({ id, ...entry }) => (
								<CvItem key={id} {...entry} />
							))}
						</div>
					}
					education={
						<div className={styles.cv_list}>
							{education.map(({ id, ...entry }) => (
								<CvItem key={id} {...entry} />
							))}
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
