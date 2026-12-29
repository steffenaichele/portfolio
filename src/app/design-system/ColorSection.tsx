import type { CSSProperties } from "react";
import { projects } from "../data/projects";
import { Columns, Section, Specimen } from "./layout-parts";
import Measured from "./Measured";
import { describe, tokens } from "./tokens";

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
	[
		["primary", "bg-primary text-primary-foreground"],
		["primary-hover", "bg-primary-hover text-primary-foreground"],
		["primary-active", "bg-primary-active text-primary-foreground"],
	],
	[
		["secondary", "bg-secondary text-secondary-foreground"],
		["secondary-hover", "bg-secondary-hover text-secondary-foreground"],
		["secondary-active", "bg-secondary-active text-secondary-foreground"],
	],
	[
		["accent", "bg-accent text-accent-foreground"],
		["accent-active", "bg-accent-active text-accent-foreground"],
	],
	[
		["standout", "bg-standout text-standout-foreground"],
		["standout-hover", "bg-standout-hover text-standout-foreground"],
	],
	[["muted", "bg-muted text-muted-foreground"]],
	[["disabled", "bg-disabled text-disabled-foreground"]],
	[["overlay", "bg-overlay text-foreground"]],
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
		<Section id="color" title="Color" description="Pick the surface first, then the text on it, then the line around it.">
			<Columns>
				{SURFACES.map(([surface, fill, texts]) => (
					<Specimen key={surface} id={`surface-${surface}`} title={`Text on ${surface}`} description={describe(surface)}>
						<div className={`flex w-full flex-col gap-5 rounded-lg p-4 shadow-outline ${fill}`}>
							{texts.map(([role, style, text]) => (
								<Measured key={role} read="contrast" label={role} className="flex flex-col gap-1">
									<p className={style}>{text}</p>
								</Measured>
							))}
						</div>
					</Specimen>
				))}
			</Columns>
			<Columns>
				{FILLS.map((fills) => (
					<Specimen key={fills[0][0]} id={`fill-${fills[0][0]}`} title={fills[0][0]} description={describe(fills[0][0])}>
						<div className="flex w-full flex-wrap gap-4">
							{fills.map(([role, style]) => (
								<Measured key={role} read="fill" className="flex min-w-28 flex-1 flex-col gap-2">
									<span className={`flex h-20 items-end rounded-lg p-3 text-sm ${style}`}>{role}</span>
								</Measured>
							))}
						</div>
					</Specimen>
				))}
			</Columns>
			<Columns>
				{LINES.map(([role, style]) => (
					<Specimen key={role} id={`line-${role}`} title={role} description={describe(role)}>
						<div className="flex w-full flex-col gap-2">
							{SURFACES.slice(0, 3).map(([surface, fill]) => (
								<div key={surface} className={`rounded-lg p-4 shadow-outline ${fill}`}>
									<Measured read="line">
										<span className={`flex h-10 items-center rounded-lg border px-3 text-sm ${style}`}>on {surface}</span>
									</Measured>
								</div>
							))}
						</div>
					</Specimen>
				))}
			</Columns>
			<Specimen id="scales" title="Scales" description="Where the values come from. Only the numbered steps have a role, the others can't be used.">
				<div className="flex w-full flex-col gap-4">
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
			</Specimen>
		</Section>
	);
}
