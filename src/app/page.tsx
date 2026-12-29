import type { Metadata } from "next";
import Image from "next/image";
import { RiAddLine, RiArrowRightLine } from "@remixicon/react";
import CvItem from "./components/CvItem/CvItem";
import WorkSection from "./components/WorkSection/WorkSection";
import { Button } from "./components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { education, experience } from "./data/cv";
import styles from "./page.module.scss";

const variants = ["default", "secondary", "ghost"] as const;
const sizes = [
	["xs", "icon-xs"],
	["sm", "icon-sm"],
	["default", "icon"],
	["lg", "icon-lg"],
	["xl", "icon-xl"],
] as const;

export const metadata: Metadata = {
	title: "Steffen Aichele – UX/UI Designer & Web Developer",
	description:
		"Portfolio of Steffen Aichele – UX/UI Designer and Web Developer from Schwäbisch Gmünd.",
};

export default function Home() {
	return (
		<>
			<WorkSection className={`${styles.section} ${styles.work}`} />

			<section
				id="about-me"
				className={`${styles.section} ${styles.aboutme}`}>
				<p className={`text-base ${styles.greeting}`}>
					Hello there :)
				</p>
				<h1 className="text-base">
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
				<Tabs defaultValue="experience">
					<TabsList className="mb-8">
						<TabsTrigger value="experience">Experience</TabsTrigger>
						<TabsTrigger value="education">Education</TabsTrigger>
					</TabsList>
					<TabsContent value="experience" className={styles.cv_list}>
						{experience.map(({ id, ...entry }) => (
							<CvItem key={id} {...entry} />
						))}
					</TabsContent>
					<TabsContent value="education" className={styles.cv_list}>
						{education.map(({ id, ...entry }) => (
							<CvItem key={id} {...entry} />
						))}
					</TabsContent>
				</Tabs>
			</section>

			{/* Temporary: button test section */}
			<section id="button-test" className={`${styles.section} ${styles.buttonTest}`}>
				{variants.map((variant) => (
					<div key={variant} className={styles.buttonTestGroup}>
						<h2 className="text-base">{variant}</h2>
						{sizes.map(([size, iconSize]) => (
							<div key={size} className={styles.buttonTestRow}>
								<Button variant={variant} size={size}>
									{size}
								</Button>
								<Button variant={variant} size={size}>
									<RiAddLine />
									{size}
								</Button>
								<Button variant={variant} size={size}>
									{size}
									<RiArrowRightLine />
								</Button>
								<Button variant={variant} size={iconSize} aria-label={`${variant} ${size} icon`}>
									<RiAddLine />
								</Button>
								<Button variant={variant} size={size} disabled>
									disabled
								</Button>
							</div>
						))}
					</div>
				))}
			</section>
		</>
	);
}
