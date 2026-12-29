import Image from "next/image";
import Logo from "../components/Logo/Logo";
import { Card, CardPanel } from "../components/ui/card";
import { projects } from "../data/projects";
import { Columns, Section, Specimen } from "./layout-parts";
import Measured from "./Measured";
import { describe } from "./tokens";

const RADII = [
	["rounded-sm", "logos"],
	["rounded-md", "controls"],
	["rounded-lg", "panels, media"],
	["rounded-2xl", "cards"],
	["rounded-full", "days, avatars"],
] as const;

const SHADOWS = [
	["shadow-sm", <div key="card" className="h-20 w-40 rounded-2xl bg-card shadow-sm" />],
	["shadow-outline", <div key="panel" className="h-20 w-40 rounded-lg bg-card-panel shadow-outline" />],
	["shadow-lg", <Image key="image" src="/me.jpg" alt="" width={80} height={80} className="size-20 rounded-lg shadow-lg" />],
	["drop-shadow-logo", <Logo key="logo" />],
] as const;

export default function ShapeSection() {
	return (
		<Section id="shape" title="Shape" description="How round things are, and how far they rise from the page.">
			<Columns>
				<Specimen id="corners" title="Corners" description="The larger the element, the rounder its corners.">
					<div className="flex flex-wrap justify-center gap-4">
						{RADII.map(([radius, use]) => (
							<Measured key={radius} read="radius" className="flex flex-col gap-1">
								<span className={`mb-1 size-16 bg-secondary-active ${radius}`} />
								<span className="text-sm">{radius}</span>
								<span className="text-xs text-muted-foreground">{use}</span>
							</Measured>
						))}
					</div>
				</Specimen>
				<Specimen
					id="nested-corners"
					title="Nested corners"
					description="Concentric: the corner inside is the outer one minus the padding between them. With as much padding as radius or more, any corner fits.">
					<Measured read="nesting" className="flex w-full flex-col gap-3 text-center">
						<Card>
							<CardPanel>
								<p className="text-base">{projects[1].title}</p>
							</CardPanel>
						</Card>
					</Measured>
				</Specimen>
				{SHADOWS.map(([shadow, sample]) => (
					<Specimen key={shadow} id={shadow} title={shadow} description={describe(shadow)}>
						{sample}
					</Specimen>
				))}
			</Columns>
		</Section>
	);
}
