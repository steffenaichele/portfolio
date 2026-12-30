import type { Metadata } from "next";
import Image from "next/image";
import CvItem from "../../../components/CvItem/CvItem";
import Footer from "../../../components/Footer/Footer";
import Logo from "../../../components/Logo/Logo";
import ThemeToggle from "../../../components/ThemeToggle/ThemeToggle";
import WorkSection from "../../../components/WorkSection/WorkSection";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../components/ui/tabs";
import { education, experience, type CvEntry } from "../../../data/cv";
import { variants, type VariantId } from "../variants";
import Nav from "./Nav";
import SideScroll from "./SideScroll";
import s from "./variant.module.scss";

export const metadata: Metadata = { title: "Layout prototype", robots: { index: false } };
export const dynamicParams = false;
export const generateStaticParams = () => variants.map(({ id }) => ({ variant: id }));

const Header = () => (
	<header className={s.header}>
		<Logo />
		<Nav />
		<ThemeToggle />
	</header>
);

const Work = () => <WorkSection className={s.work} />;

const About = () => (
	<section id="about-me" className={s.about}>
		<div className={s.aboutText}>
			<p className={s.greeting}>Hello there :)</p>
			<h1>
				I’m Steffen, a product designer and design engineer currently based in Schwäbisch Gmünd.
				<br />
				<br />
				Pushing pixels for 8 years with an engineering mindset, obsessing over the details and the why behind great products.
			</h1>
		</div>
		<Image src="/me.jpg" alt="That's me!" width={800} height={800} sizes="(width < 768px) 50vw, 40vw" className={s.photo} />
	</section>
);

const CvList = ({ entries }: { entries: CvEntry[] }) => (
	<div className={s.cvList}>
		{entries.map(({ id, ...entry }) => (
			<CvItem key={id} {...entry} />
		))}
	</div>
);

const CvTabs = () => (
	<section id="cv" className={s.cv}>
		<h2 className="sr-only">CV</h2>
		<Tabs defaultValue="experience">
			<TabsList className="mb-8">
				<TabsTrigger value="experience">Experience</TabsTrigger>
				<TabsTrigger value="education">Education</TabsTrigger>
			</TabsList>
			<TabsContent value="experience">
				<CvList entries={experience} />
			</TabsContent>
			<TabsContent value="education">
				<CvList entries={education} />
			</TabsContent>
		</Tabs>
	</section>
);

const CvFlat = () => (
	<section id="cv" className={s.cv}>
		<h2 className={s.title}>Experience</h2>
		<CvList entries={experience} />
		<h2 className={s.title}>Education</h2>
		<CvList entries={education} />
	</section>
);

const layouts: Record<VariantId, React.ReactNode> = {
	rail: (
		<>
			<Header />
			<div className={s.block}>
				<p className={s.label}>Work</p>
				<Work />
			</div>
			<div className={s.block}>
				<p className={s.label}>About</p>
				<About />
			</div>
			<div className={s.block}>
				<p className={s.label}>CV</p>
				<CvTabs />
			</div>
			<Footer />
		</>
	),
	screens: (
		<>
			<SideScroll className={s.screen} label="projects">
				<Header />
				<Work />
			</SideScroll>
			<div className={s.screen}>
				<About />
			</div>
			<SideScroll className={s.screen} label="CV entries">
				<CvTabs />
				<Footer />
			</SideScroll>
		</>
	),
	stops: (
		<>
			<Header />
			<Work />
			<About />
			<CvTabs />
			<Footer />
		</>
	),
	split: (
		<>
			<div className={s.pane}>
				<Header />
				<About />
			</div>
			<div className={s.feed}>
				<Work />
				<CvFlat />
				<Footer />
			</div>
		</>
	),
	columns: (
		<>
			<Header />
			<Work />
			<About />
			<CvFlat />
			<Footer />
		</>
	),
};

export default async function Page({ params }: { params: Promise<{ variant: string }> }) {
	const variant = (await params).variant as VariantId;
	return <div className={`${s.root} ${s[variant]}`}>{layouts[variant]}</div>;
}
