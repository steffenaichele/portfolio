import type { CSSProperties } from "react";
import Image from "next/image";
import Logo from "../components/Logo/Logo";
import { Card, CardPanel } from "../components/ui/card";
import { projects } from "../data/projects";
import { Cell, Section } from "./layout-parts";
import Measured from "./Measured";
import { tokens } from "./tokens";

const RADII = [
	["rounded-sm", "logos"],
	["rounded-md", "controls"],
	["rounded-lg", "panels, media"],
	["rounded-2xl", "cards"],
	["rounded-full", "days, avatars"],
] as const;

export default function ShapeSection() {
	return (
		<Section id="shape" title="Shape">
			<Cell name="Corners">
				<div className="flex flex-wrap gap-6">
					{RADII.map(([radius, use]) => (
						<Measured key={radius} read="radius" className="flex flex-col gap-1">
							<span className={`mb-1 size-20 bg-secondary-active ${radius}`} />
							<span className="text-sm">{radius}</span>
							<span className="text-xs text-muted-foreground">{use}</span>
						</Measured>
					))}
				</div>
			</Cell>
			<Cell name="Corners, nested: a panel in a card">
				<Measured read="nesting">
					<Card>
						<CardPanel>
							<p className="text-base">{projects[1].title}</p>
						</CardPanel>
					</Card>
				</Measured>
			</Cell>
			<Cell name="Shadows, from flat to raised">
				<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
					<div className="flex flex-col gap-3">
						<div className="h-20 rounded-2xl bg-card shadow-sm" />
						<span className="text-sm">shadow-sm, card</span>
					</div>
					<div className="flex flex-col gap-3">
						<div className="h-20 rounded-lg bg-card-panel shadow-outline" />
						<span className="text-sm">shadow-outline, panel</span>
					</div>
					<div className="flex flex-col gap-3">
						<Image src="/me.jpg" alt="" width={80} height={80} className="size-20 rounded-lg shadow-lg" />
						<span className="text-sm">shadow-lg, image</span>
					</div>
					<div className="flex flex-col gap-3">
						<div className="flex h-20 items-center">
							<Logo />
						</div>
						<span className="text-sm">drop-shadow-logo</span>
					</div>
				</div>
			</Cell>
			<Cell name="Spacing">
				<div className="flex flex-col gap-2">
					{Object.keys(tokens.spacing).map((step) => (
						<Measured key={step} read="width" className="flex items-center gap-3">
							<span className="h-3 w-(--step) bg-primary" style={{ "--step": `var(--space-${step})` } as CSSProperties} />
						</Measured>
					))}
				</div>
			</Cell>
		</Section>
	);
}
