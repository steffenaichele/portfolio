/** Rules for one component, in `<name>.meta.ts` next to it. Read them before using the component. */
export type ComponentMeta = {
	component: string;
	whenNotToUse: { when: string; why: string; instead: string }[];
	/** Numbers only, so a script can check them. */
	limits?: {
		maxLabelChars?: number;
		maxPerView?: { prop: string; value: string; max: number };
	};
	/** Other names people search for. */
	aliases: string[];
	/** Raw HTML elements this component replaces. */
	replaces: string[];
	/** One correct use, copied from the code. */
	example: string;
};
