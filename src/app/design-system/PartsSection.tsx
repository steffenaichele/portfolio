import Link from "next/link";
import { RiAddLine, RiArrowRightLine, RiCloseLine, RiHeart3Fill, RiHeart3Line, RiPlayFill, RiSunLine } from "@remixicon/react";
import CvItem from "../components/CvItem/CvItem";
import { Button, buttonVariants } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardPanel, CardTitle } from "../components/ui/card";
import { Progress } from "../components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Toggle } from "../components/ui/toggle";
import { education } from "../data/cv";
import { projects } from "../data/projects";
import { Columns, Section, Specimen } from "./layout-parts";

const row = "flex flex-wrap items-center justify-center gap-3";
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
		<>
			<Section id="buttons" title="Buttons" description="For doing something once, or going somewhere.">
				<Columns>
					<Specimen id="button-variants" title="Variants" description="Primary is the main action, once per view. Ghost has no fill at rest, standout stays visible on an image. Nav is for the header, where a gliding pill is the fill. Disabled, primary and secondary look the same.">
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
						<div className={row}>
							<Button variant="nav" aria-current="location">
								Work
							</Button>
							<Button variant="nav">About</Button>
						</div>
					</Specimen>
					<Specimen id="button-links" title="Longest label, and as a link" description="A label has up to 20 characters. What leads to another page is a real link that only looks like a button.">
						<div className={row}>
							<Button variant="secondary">Show all experiences</Button>
							<Link href="/#work" className={buttonVariants({ variant: "secondary" })}>
								See all work
								<RiArrowRightLine />
							</Link>
						</div>
					</Specimen>
					<Specimen id="button-sizes" title="Sizes" description="Five heights, each with a square size for a single icon. The small icon buttons have a larger area to hit than you see.">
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
					</Specimen>
				</Columns>
			</Section>
			<Section id="toggles" title="Toggles" description="For switching something on and off.">
				<Columns>
					<Specimen id="toggle-states" title="Quiet toggle" description="Off, on and disabled, and with a single icon. Screen readers hear whether it is on.">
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
							<Toggle size="icon" aria-label="Bright screen">
								<RiSunLine />
							</Toggle>
						</div>
					</Specimen>
					<Specimen id="toggle-secondary" title="Filled toggle" description="The same states with a fill at rest, for filters and choices.">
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
							<Toggle variant="secondary">Remind me on Mondays</Toggle>
						</div>
					</Specimen>
				</Columns>
			</Section>
			<Section id="cards" title="Cards" description="Flat boxes on the page.">
				<Columns>
					<Specimen id="card-text" title="Card with text" description="A title and a short text, nothing else.">
						<Card className="w-full">
							<CardContent>
								<CardTitle as="h4">{projects[0].title}</CardTitle>
								<CardDescription>{projects[0].summary}</CardDescription>
							</CardContent>
						</Card>
					</Specimen>
					<Specimen id="nested-cards" title="Card with a panel" description="A panel sets content apart inside a card. A second card would have the same fill and disappear.">
						<Card className="w-full">
							<CardContent>
								<CardDescription>card, on the background of the page</CardDescription>
							</CardContent>
							<CardPanel>
								<p className="mb-4 text-base">card-panel, inside the card</p>
								<Button variant="secondary" className="self-start">
									secondary
								</Button>
							</CardPanel>
						</Card>
					</Specimen>
				</Columns>
				<Specimen id="card-header" title="Card with a header and a panel" description="The CV entry with the longest name. On tablets the logo hangs over the top edge.">
					{/* From md to xl the logo hangs over the card's top edge. */}
					<div className="w-full md:pt-6 xl:pt-0">
						<CvItem key={id} {...school} />
					</div>
				</Specimen>
			</Section>
			<Section id="tabs-and-progress" title="Tabs &amp; progress" description="For switching between contents, and showing how much is done.">
				{/* Full width: the tabs are 32px from 540px up and wouldn't fit a column on a small laptop. */}
				<Specimen id="tabs" title="Tabs" description="The pill follows the pointer. Arrow keys switch tabs at once.">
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
				</Specimen>
				<Specimen id="progress" title="Progress" description="Empty, partly filled and full.">
					<Progress value={0} aria-label="Seats taken, none" />
					<Progress value={80} aria-label="Seats taken, most" />
					<Progress value={100} aria-label="Seats taken, all" />
				</Specimen>
			</Section>
		</>
	);
}
