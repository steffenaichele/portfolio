import Link from "next/link";
import { RiArrowDownSLine, RiArrowRightLine } from "@remixicon/react";
import DemoFor from "../components/ProjectModal/Demos";
import { Button, buttonVariants } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardTitle } from "../components/ui/card";
import { Toggle } from "../components/ui/toggle";
import { projects } from "../data/projects";
import { Section, Specimen } from "./layout-parts";

const project = projects[1];
const facts = [
	["Client", project.context],
	["Year", project.year],
	["Role", project.role],
	["Team", project.team],
];

/** Built only from the parts above. */
export default function ScreenSection() {
	return (
		<Section id="examples" title="Examples" description="The parts together, as they appear in the portfolio.">
			<Specimen id="demos" title="Project demos" description="Small prototypes on panels, inside the card of a project.">
				<div className="grid w-full items-start gap-4 rounded-2xl bg-card p-4 md:grid-cols-2 xl:grid-cols-3">
					<DemoFor demo="events" />
					<DemoFor demo="community" />
					<DemoFor demo="habit" />
				</div>
				<div className="flex flex-wrap items-center justify-center gap-3">
					<Button variant="secondary" size="icon" aria-label="Next">
						<RiArrowDownSLine />
					</Button>
					<Toggle variant="secondary">Weekends only</Toggle>
					<Button variant="secondary">Reserve 1 seat</Button>
				</div>
			</Specimen>
			<Specimen id="project" title="Project" description="The text of the project modal next to one of its demos.">
				<Card className="w-full items-center lg:grid-cols-2">
					<CardContent>
						<CardTitle as="h4">{project.title}</CardTitle>
						<CardDescription>{project.summary}</CardDescription>
						<dl className="flex flex-col gap-2 text-sm">
							{facts.map(([name, value]) => (
								<div key={name} className="flex gap-5">
									<dt className="w-10 shrink-0 text-muted-foreground">{name}</dt>
									<dd>{value}</dd>
								</div>
							))}
						</dl>
						<div className="flex items-center gap-4">
							<Link href="/#work" className={buttonVariants({ size: "lg" })}>
								View project
								<RiArrowRightLine />
							</Link>
							<span className="text-sm text-muted-foreground tabular-nums">~ {project.readingTime} min</span>
						</div>
					</CardContent>
					<CardContent>
						<DemoFor demo="events" />
					</CardContent>
				</Card>
			</Specimen>
		</Section>
	);
}
