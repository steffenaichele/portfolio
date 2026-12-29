import type { ComponentMeta } from "./component-meta";

export const cardMeta = {
	component: "Card",
	whenNotToUse: [
		{
			when: "Setting content apart inside a card",
			why: "Both would have the same fill, so the inner card disappears.",
			instead: "<CardPanel>",
		},
		{
			when: "Showing a project that opens on click",
			why: "Card has no click area and its padding would frame the image.",
			instead: "<WorkCard>",
		},
		{
			when: "Leaving CardTitle an h3 directly below the page's h1",
			why: "Screen reader users move by headings, and a skipped level sounds like something is missing.",
			instead: '<CardTitle as="h2">',
		},
	],
	aliases: ["box", "tile", "container"],
	replaces: [],
	example: "<Card><CardContent><CardDescription>{description}</CardDescription></CardContent><CardPanel>…</CardPanel></Card>",
} satisfies ComponentMeta;
