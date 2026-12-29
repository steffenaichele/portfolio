import type { Metadata } from "next";
import Image from "next/image";
import CvItem from "./components/CvItem/CvItem";
import WorkSection from "./components/WorkSection/WorkSection";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { education, experience } from "./data/cv";
import styles from "./page.module.scss";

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
					<TabsContent value="experience">
						<div className={styles.cv_list}>
							{experience.map(({ id, ...entry }) => (
								<CvItem key={id} {...entry} />
							))}
						</div>
					</TabsContent>
					<TabsContent value="education">
						<div className={styles.cv_list}>
							{education.map(({ id, ...entry }) => (
								<CvItem key={id} {...entry} />
							))}
						</div>
					</TabsContent>
				</Tabs>
			</section>
		</>
	);
}
