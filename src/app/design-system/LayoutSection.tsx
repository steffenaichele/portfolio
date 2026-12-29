import type { CSSProperties } from "react";
import { Columns, Section, Specimen } from "./layout-parts";
import Measured from "./Measured";
import { tokens } from "./tokens";

export default function LayoutSection() {
	return (
		<Section id="layout" title="Layout" description="The distances between things, and the widths where the layout changes.">
			<Columns>
				<Specimen id="spacing" title="Spacing" description="Padding, margins and gaps only use these steps. Widths and heights are free.">
					<div className="flex flex-col gap-2">
						{Object.keys(tokens.spacing).map((step) => (
							<Measured key={step} read="width" className="flex items-center gap-3">
								<span className="h-3 w-(--step) bg-primary" style={{ "--step": `var(--space-${step})` } as CSSProperties} />
							</Measured>
						))}
					</div>
				</Specimen>
				<Specimen id="breakpoints" title="Breakpoints" description="Every layout has to work on mobile, tablet and desktop.">
					<dl className="flex w-full max-w-60 flex-col gap-2 text-sm">
						{Object.entries(tokens.breakpoints).map(([name, width]) => (
							<div key={name} className="flex justify-between border-b border-border pb-2">
								<dt>{name}</dt>
								<dd className="text-muted-foreground tabular-nums">{width}</dd>
							</div>
						))}
					</dl>
				</Specimen>
			</Columns>
		</Section>
	);
}
