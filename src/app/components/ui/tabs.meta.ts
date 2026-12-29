import type { ComponentMeta } from "./component-meta";

export const tabsMeta = {
	component: "Tabs",
	whenNotToUse: [
		{
			when: "Jumping to a section of the page",
			why: "Tabs hide the other contents. Sections all stay visible and need a link that can be shared.",
			instead: "Links, like in SectionNav",
		},
		{
			when: "Switching a single thing on and off",
			why: "Tabs choose between contents, each trigger needs its own panel.",
			instead: "<Toggle>",
		},
	],
	limits: { maxLabelChars: 12, labelIn: "TabsTrigger" },
	aliases: ["tab bar", "segmented control", "view switcher"],
	replaces: [],
	example:
		'<Tabs defaultValue="experience"><TabsList><TabsTrigger value="experience">Experience</TabsTrigger></TabsList><TabsContent value="experience">…</TabsContent></Tabs>',
} satisfies ComponentMeta;
