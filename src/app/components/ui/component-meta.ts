/** Rules for one component, in `<name>.meta.ts` next to it. Read them before using the component. */
export type ComponentMeta = {
	component: string;
	whenNotToUse: { when: string; why: string; instead: string }[];
	/** Numbers only, so a script can check them. */
	limits?: {
		maxLabelChars: number;
		/** The part that holds the label, if it isn't the component itself. */
		labelIn?: string;
	};
	/** Classes allowed next to `<name>Variants()`, which puts the look on another element. `*` is anything. */
	allowedClasses?: string[];
	/** Other names people search for. */
	aliases: string[];
	/** Raw HTML elements this component replaces. */
	replaces: string[];
	/** One correct use, copied from the code. */
	example: string;
};
