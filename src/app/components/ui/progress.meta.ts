import type { ComponentMeta } from "./component-meta";

export const progressMeta = {
	component: "Progress",
	whenNotToUse: [
		{
			when: "Waiting for something without a known end",
			why: "The bar needs a value, so it would show progress that isn't real.",
			instead: "A text like “Loading…”",
		},
	],
	aliases: ["progress bar", "meter", "capacity"],
	replaces: ["progress", "meter"],
	example: '<Progress value={sold} max={CAPACITY} aria-label="Seats taken" />',
} satisfies ComponentMeta;
