import type { CSSProperties } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardPanel } from "../components/ui/card";
import { projects } from "../data/projects";
import { Cell, Section } from "./layout-parts";
import Measured from "./Measured";
import { tokens } from "./tokens";

const READING = [
	["foreground", "text-base text-foreground", "Pushing pixels for 8 years with an engineering mindset."],
	["paragraph-foreground", "text-base text-paragraph-foreground", projects[1].summary],
	["muted-foreground", "text-sm text-muted-foreground", "Saturday, 10:00 · Remsufer"],
] as const;
const PAGE_ONLY = [
	["tertiary-foreground", "text-3xl text-tertiary-foreground", "Education"],
	["destructive", "text-sm text-destructive", "This event is fully booked."],
] as const;

const SURFACES = [
	["background", "bg-background", [...READING, ...PAGE_ONLY]],
	["card", "bg-card", [...READING, ...PAGE_ONLY]],
	["card-panel", "bg-card-panel", [...READING, ...PAGE_ONLY]],
	["popover", "bg-popover", [...READING, ...PAGE_ONLY]],
	["secondary", "bg-secondary", READING],
	["accent", "bg-accent", READING],
] as const;

const FILLS = [
	["primary", "bg-primary text-primary-foreground"],
	["primary-hover", "bg-primary-hover text-primary-foreground"],
	["primary-active", "bg-primary-active text-primary-foreground"],
	["standout", "bg-standout text-standout-foreground"],
	["standout-hover", "bg-standout-hover text-standout-foreground"],
	["secondary", "bg-secondary text-secondary-foreground"],
	["secondary-hover", "bg-secondary-hover text-secondary-foreground"],
	["secondary-active", "bg-secondary-active text-secondary-foreground"],
	["muted", "bg-muted text-muted-foreground"],
	["accent", "bg-accent text-accent-foreground"],
	["accent-active", "bg-accent-active text-accent-foreground"],
	["disabled", "bg-disabled text-disabled-foreground"],
	["overlay", "bg-overlay text-foreground"],
] as const;

const LINES = [
	["border", "border-border"],
	["border-strong", "border-border-strong"],
	["input", "border-input"],
	["ring", "border-ring"],
] as const;

const used = new Set(Object.values(tokens.modes).flatMap(({ colors }) => Object.values(colors).map(String)));
const scales = Object.entries(tokens.colors).map(([scale, steps]) => [scale, typeof steps === "string" ? { "": steps } : steps] as const);

export default function ColorSection() {
	return (
		<Section id="color" title="Color">
			<Cell name="Text on every surface">
				<div className="grid gap-4 lg:grid-cols-2">
					{SURFACES.map(([surface, fill, texts]) => (
						<div key={surface} className={`flex flex-col gap-5 rounded-lg p-4 shadow-outline ${fill}`}>
							<h4 className="text-sm">{surface}</h4>
							{texts.map(([role, style, text]) => (
								<Measured key={role} read="contrast" label={role} className="flex flex-col gap-1">
									<p className={style}>{text}</p>
								</Measured>
							))}
						</div>
					))}
				</div>
			</Cell>
			<Cell name="Surfaces, nested as in the CV">
				<Card>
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
			</Cell>
			<Cell name="Fills with their text">
				<div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
					{FILLS.map(([role, style]) => (
						<Measured key={role} read="fill">
							<span className={`flex h-16 items-end rounded-lg p-3 text-sm ${style}`}>{role}</span>
						</Measured>
					))}
				</div>
			</Cell>
			<Cell name="Lines on the surfaces they sit on">
				{SURFACES.slice(0, 3).map(([surface, fill]) => (
					<div key={surface} className={`grid gap-4 rounded-lg p-4 shadow-outline sm:grid-cols-2 xl:grid-cols-4 ${fill}`}>
						{LINES.map(([role, style]) => (
							<Measured key={role} read="line">
								<span className={`flex h-10 items-center rounded-lg border px-3 text-sm ${style}`}>{role}</span>
							</Measured>
						))}
					</div>
				))}
			</Cell>
			<Cell name="Scales. Only the numbered steps have a role">
				<div className="flex flex-col gap-4">
					{scales.map(([scale, steps]) => (
						<div key={scale} className="flex flex-col gap-1">
							<span className="text-xs text-muted-foreground">{scale}</span>
							<div className="flex">
								{Object.entries(steps).map(([step, value]) => {
									const isUsed = used.has(`{colors.${step ? `${scale}.${step}` : scale}}`);
									return (
										<div key={step} className="min-w-0 flex-1">
											<div className="h-8 bg-(--swatch) shadow-outline" style={{ "--swatch": value } as CSSProperties} />
											<span className="text-xs text-muted-foreground">{isUsed ? step || "used" : <span className="sr-only">{step} unused</span>}</span>
										</div>
									);
								})}
							</div>
						</div>
					))}
				</div>
			</Cell>
		</Section>
	);
}
