import Link from "next/link";
import { RiArrowRightLine } from "@remixicon/react";
import DemoFor from "../components/ProjectModal/Demos";
import { buttonVariants } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardTitle } from "../components/ui/card";
import { projects } from "../data/projects";
import { Section } from "./layout-parts";

const project = projects[1];
const facts = [
	["Client", project.context],
	["Year", project.year],
	["Role", project.role],
	["Team", project.team],
];

/** The project modal's text and one of its demos, built only from the parts above. */
export default function ScreenSection() {
	return (
		<Section id="screen" title="Together">
			<Card className="items-center lg:grid-cols-2">
				<CardContent>
					<CardTitle>{project.title}</CardTitle>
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
		</Section>
	);
}
