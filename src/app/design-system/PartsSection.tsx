import Link from "next/link";
import { RiAddLine, RiArrowDownSLine, RiArrowRightLine, RiCloseLine, RiHeart3Fill, RiHeart3Line, RiPlayFill, RiSunLine } from "@remixicon/react";
import CvItem from "../components/CvItem/CvItem";
import DemoFor from "../components/ProjectModal/Demos";
import { Button, buttonVariants } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardTitle } from "../components/ui/card";
import { Progress } from "../components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Toggle } from "../components/ui/toggle";
import { education } from "../data/cv";
import { projects } from "../data/projects";
import { Cell, Section } from "./layout-parts";

const row = "flex flex-wrap items-center gap-3";
const SIZES = [
	["xs", "icon-xs"],
	["sm", "icon-sm"],
	["default", "icon"],
	["lg", "icon-lg"],
	["xl", "icon-xl"],
] as const;

export default function PartsSection() {
	const { id, ...school } = education[0];
	return (
		<Section id="parts" title="Components">
			<Cell name="Button: variants. Disabled, primary and secondary look the same">
				<div className={row}>
					<Button>Reserve 2 seats</Button>
				</div>
				<div className={row}>
					<Button variant="secondary">Show all roles</Button>
					<Button variant="secondary" disabled>
						Show all roles
					</Button>
				</div>
				<div className={row}>
					<Button variant="ghost">Skip</Button>
					<Button variant="ghost" disabled>
						Skip
					</Button>
				</div>
				<div className={row}>
					<Button variant="standout">
						<RiPlayFill />
						Play video
					</Button>
				</div>
			</Cell>
			<Cell name="Button: sizes, beside an icon button">
				{SIZES.map(([size, icon]) => (
					<div key={size} className={row}>
						<Button variant="secondary" size={size}>
							<RiAddLine />
							Add event
						</Button>
						<Button variant="secondary" size={icon} aria-label="Close">
							<RiCloseLine />
						</Button>
						<span className="text-xs text-muted-foreground">
							{size}, {icon}
						</span>
					</div>
				))}
			</Cell>
			<Cell name="Button: longest label, and as a link">
				<div className={row}>
					<Button variant="secondary">Show all experiences</Button>
					<Link href="/#work" className={buttonVariants({ variant: "secondary" })}>
						See all work
						<RiArrowRightLine />
					</Link>
				</div>
			</Cell>
			<Cell name="Toggle: off, on, disabled">
				<div className={row}>
					<Toggle>
						<RiHeart3Line />
						24
					</Toggle>
					<Toggle defaultPressed>
						<RiHeart3Fill />
						25
					</Toggle>
					<Toggle disabled>
						<RiHeart3Line />
						24
					</Toggle>
				</div>
				<div className={row}>
					<Toggle variant="secondary">Weekends only</Toggle>
					<Toggle variant="secondary" defaultPressed>
						Weekends only
					</Toggle>
					<Toggle variant="secondary" disabled>
						Weekends only
					</Toggle>
					<Toggle variant="secondary" defaultPressed disabled>
						Weekends only
					</Toggle>
				</div>
				<div className={row}>
					<Toggle size="icon" aria-label="Bright screen">
						<RiSunLine />
					</Toggle>
					<Toggle variant="secondary">Remind me on Mondays</Toggle>
				</div>
			</Cell>
			<Cell name="Tabs: with the longest label">
				<Tabs defaultValue="experience">
					<TabsList className="mb-6">
						<TabsTrigger value="experience">Experience</TabsTrigger>
						<TabsTrigger value="certificates">Certificates</TabsTrigger>
					</TabsList>
					<TabsContent value="experience">
						<p className="text-base">Interaction Design Intern</p>
					</TabsContent>
					<TabsContent value="certificates">
						<p className="text-base text-muted-foreground">No certificates yet.</p>
					</TabsContent>
				</Tabs>
			</Cell>
			<Cell name="Progress: empty, partly, full">
				<Progress value={0} aria-label="Seats taken, none" />
				<Progress value={80} aria-label="Seats taken, most" />
				<Progress value={100} aria-label="Seats taken, all" />
			</Cell>
			<Cell name="Card: only text">
				<Card>
					<CardContent>
						<CardTitle as="h4">{projects[0].title}</CardTitle>
						<CardDescription>{projects[0].summary}</CardDescription>
					</CardContent>
				</Card>
			</Cell>
			<Cell name="Card: with header and panel, longest name">
				{/* From md to xl the logo hangs over the card's top edge. */}
				<div className="md:pt-6 xl:pt-0">
					<CvItem key={id} {...school} />
				</div>
			</Cell>
			<Cell name="Side by side, in the project demos">
				<div className="grid items-start gap-4 rounded-2xl bg-card p-4 xl:grid-cols-2">
					<DemoFor demo="events" />
					<DemoFor demo="community" />
					<DemoFor demo="habit" />
				</div>
				<div className={row}>
					<Button variant="secondary" size="icon" aria-label="Next">
						<RiArrowDownSLine />
					</Button>
					<Toggle variant="secondary">Weekends only</Toggle>
					<Button variant="secondary">Reserve 1 seat</Button>
				</div>
			</Cell>
		</Section>
	);
}
