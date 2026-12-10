import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import WorkCard from "./components/WorkCard/WorkCard";
import placeholder1 from "@/images/placeholder1.jpg";
import placeholder2 from "@/images/placeholder2.jpg";
import placeholder4 from "@/images/placeholder4.png";
import styles from "./page.module.scss";

export async function generateMetadata(): Promise<Metadata> {
	const t = await getTranslations('home');
	return {
		title: t('meta_title'),
		description: t('meta_description'),
	};
}

export default async function Home() {
	const t = await getTranslations('home');

	return (
		<>
			<section id="work" className={styles.work}>
				<WorkCard
					title="Strengthen a community by revamping the platform"
					context="sauberle">
					<Image
						src={placeholder1}
						alt=""
						sizes="50vw"
					/>
				</WorkCard>
				<WorkCard title="Eventmanagement, oida" context="sauberle">
					<Image
						src={placeholder2}
						alt="Dashboard"
						sizes="50vw"
					/>
				</WorkCard>
				<WorkCard title="Habit App" context="sauberle">
					<Image
						src={placeholder4}
						alt=""
						sizes="50vw"
					/>
				</WorkCard>
			</section>

			<section id="about-me" className={styles.aboutme}>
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
		</>
	);
}
