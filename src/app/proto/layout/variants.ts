export type VariantId = "rail" | "screens" | "stops" | "split" | "columns";

type Variant = { id: VariantId; name: string; idea: string; notes: [part: string, text: string][] };

export const variants: Variant[] = [
	{
		id: "rail",
		name: "Rail",
		idea: "Closest to today. The section's name takes the place of the fixed navigation.",
		notes: [
			["Snap", "Loose. A section catches when you stop near its top, tall sections scroll freely."],
			["Header", "One row with logo, links and theme. Scrolls away."],
			["Work", "2 columns from 540px, 1 below."],
			["About", "Text column with the small photo, as today."],
			["CV", "Tabs and one list. Cards are split in two from 1024px."],
			["Below 1024px", "The name moves above its section, so the content gets the full width."],
		],
	},
	{
		id: "screens",
		name: "Screens",
		idea: "Every section is exactly one screen. What doesn't fit continues to the side.",
		notes: [
			["Snap", "Strict, always one full screen. Loose on screens lower than 600px."],
			["Header", "Part of the first screen."],
			["Work", "A row of equally high images. On a phone you swipe, the next one peeks in."],
			["About", "Large text with the photo next to it, above it below 768px."],
			["CV", "Tabs, then a row of cards to the side."],
		],
	},
	{
		id: "stops",
		name: "Stops",
		idea: "Every project is its own stop, like in the project modal.",
		notes: [
			["Snap", "Strict. Projects stop in the middle, About and CV at their top. The CV scrolls freely."],
			["Header", "One row, scrolls away."],
			["Work", "One project at a time, as large as the screen allows. The neighbours peek in."],
			["About", "One screen, centered."],
			["CV", "Tabs and one narrow list at every width."],
		],
	},
	{
		id: "split",
		name: "Split",
		idea: "You on the left, the work on the right. About stays in view on a desktop.",
		notes: [
			["Snap", "Loose, every project and the CV catch at the top."],
			["Header", "Part of the left half, which stays. Below 1024px a row that scrolls away."],
			["Work", "1 column in the right half, 2 from 1600px. Below 1024px 2 columns, below 540px 1."],
			["About", "Always visible from 1024px. Below that it is the first section."],
			["CV", "No tabs, Experience and Education follow each other."],
		],
	},
	{
		id: "columns",
		name: "Columns",
		idea: "The page fills the screen. The width decides how many columns fit, without breakpoints.",
		notes: [
			["Snap", "Loose, at the top of each section."],
			["Header", "Logo and theme, then the links as large as the tabs."],
			["Work", "3 columns, 2 on a phone. The most projects at a glance."],
			["About", "The photo fills one column, the text the rest."],
			["CV", "No tabs. 3, 2 or 1 columns of cards."],
		],
	},
];
