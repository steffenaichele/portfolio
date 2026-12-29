import type { ComponentMeta } from "./component-meta";

export const toggleMeta = {
	component: "Toggle",
	whenNotToUse: [
		{
			when: "Doing something once, like closing or reserving",
			why: "Screen readers would announce an on/off state that doesn't exist.",
			instead: "<Button>",
		},
		{
			when: "Choosing which of several contents is shown",
			why: "Only one can be active, and separate toggles don't switch each other off.",
			instead: "<Tabs>",
		},
	],
	limits: { maxLabelChars: 20 },
	aliases: ["switch", "like button", "on/off"],
	replaces: [],
	example:
		'<Toggle size="icon" pressed={theme === "dark"} onPressedChange={toggle} aria-label="Dark mode"><RiMoonLine /></Toggle>',
} satisfies ComponentMeta;
