import type { ComponentMeta } from "./component-meta";

export const buttonMeta = {
	component: "Button",
	whenNotToUse: [
		{
			when: "Going to another page or website",
			why: "Only a real link can be opened in a new tab, and screen readers announce it as a link.",
			instead: "<Link className={buttonVariants({ size: \"lg\" })}>",
		},
		{
			when: "Switching something on and off, like a like or the theme",
			why: "A button doesn't tell screen readers whether it is on.",
			instead: "<Toggle>",
		},
		{
			when: "Making a whole card or image clickable",
			why: "Button brings its own height, padding and fill.",
			instead: "A plain <button> laid over the content, like in WorkCard",
		},
	],
	limits: {
		maxLabelChars: 20,
		maxPerView: {
			prop: "variant",
			value: "default",
			max: 1,
			why: "Two strong buttons compete, and nobody can tell which one is the main action.",
			instead: 'variant="secondary"',
		},
	},
	allowedClasses: ["m-*", "mx-*", "my-*", "mt-*", "mr-*", "mb-*", "ml-*", "w-full", "self-*", "shrink-0", "absolute", "top-*", "right-*", "bottom-*", "left-*", "z-*"],
	aliases: ["CTA", "icon button", "action"],
	replaces: ["button"],
	example: '<Button variant="ghost" size="icon" aria-label="Close" onClick={close}><RiCloseLine /></Button>',
} satisfies ComponentMeta;
