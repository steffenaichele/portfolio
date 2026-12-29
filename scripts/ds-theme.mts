// Generates the theme from the front matter of DESIGN.md. Run `pnpm ds:theme` after editing it.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";

type Values = Record<string, string | number>;
type Mode = { colors: Values; shadows: Values; "font-axis-darkmode": number };
export type Tokens = {
	colors: Record<string, string | Record<string, string>>;
	modes: { light: Mode; dark: Mode };
	shadows: Values;
	"drop-shadows": Values;
	typography: Record<string, { fontSize: string; lineHeight: number; letterSpacing: string }>;
	fonts: Values;
	"font-weights": Values;
	rounded: Values;
	spacing: Values;
	breakpoints: Values;
	motion: { duration: Values; ease: Values };
};

const root = new URL("..", import.meta.url);
const NOTE = "Generated from DESIGN.md by scripts/ds-theme.mts. Do not edit, run `pnpm ds:theme`.";

export function readTokens(): Tokens {
	const front = readFileSync(new URL("DESIGN.md", root), "utf8").match(/^---\n([\s\S]*?)\n---\n/);
	if (!front) throw new Error("DESIGN.md has no front matter");
	return parse(front[1]);
}

/** The generated files, as path and content. */
export function generate(t: Tokens): Record<string, string> {
	// "{colors.gray.3}" or "{colors.white}"
	const resolve = (value: string | number) =>
		String(value).replace(/\{colors\.([\w-]+)(?:\.(\w+))?\}/g, (ref, scale, step) => {
			const entry = t.colors[scale];
			const found = typeof entry === "string" ? (step ? undefined : entry) : entry?.[step];
			if (!found) throw new Error(`DESIGN.md: ${ref} does not exist`);
			return found;
		});
	const lines = (prefix: string, values: Values, indent = "\t") =>
		Object.entries(values).map(([name, value]) => `${indent}--${prefix}-${name}: ${resolve(value)};`);

	const { light, dark } = t.modes;
	for (const group of ["colors", "shadows"] as const) {
		const names = [light, dark].map((mode) => Object.keys(mode[group]).sort().join());
		if (names[0] !== names[1]) throw new Error(`DESIGN.md: light and dark define different ${group}`);
	}

	const mode = (m: Mode, indent: string) => [
		...lines("mode-shadow", m.shadows, indent),
		`${indent}--font-axis-darkmode: ${m["font-axis-darkmode"]};`,
	];
	const darkLines = (indent: string) => [...lines("color", dark.colors, indent), ...mode(dark, indent)];

	const css = [
		`/* ${NOTE} */`,
		"",
		"/* static: SCSS modules read the variables too, so all of them have to exist. */",
		"@theme static {",
		"\t/* Tailwind's own values go, so a class outside the system does nothing. */",
		...["color", "text", "font-weight", "radius", "shadow", "inset-shadow", "drop-shadow", "text-shadow", "breakpoint", "ease"].map(
			(namespace) => `\t--${namespace}-*: initial;`,
		),
		"",
		...lines("color", light.colors),
		"",
		"\t/* Tailwind copies a shadow's value into the class, only a variable in it can change per mode. */",
		...Object.keys(light.shadows).map((name) => `\t--shadow-${name}: var(--mode-shadow-${name});`),
		...lines("shadow", t.shadows),
		...lines("drop-shadow", t["drop-shadows"]),
		"",
		...lines("font", t.fonts),
		...lines("font-weight", t["font-weights"]),
		...Object.entries(t.typography).flatMap(([name, style]) => [
			`\t--text-${name}: ${style.fontSize};`,
			`\t--text-${name}--line-height: ${style.lineHeight};`,
			`\t--text-${name}--letter-spacing: ${style.letterSpacing};`,
		]),
		"",
		...lines("radius", t.rounded),
		...lines("breakpoint", t.breakpoints),
		"",
		...lines("ease", t.motion.ease),
		"\t--default-transition-duration: var(--duration-state);",
		"\t--default-transition-timing-function: var(--ease-ui);",
		"}",
		"",
		":root {",
		...mode(light, "\t"),
		...lines("space", t.spacing),
		...lines("duration", t.motion.duration),
		"}",
		"",
		':root[data-theme="dark"] {',
		...darkLines("\t"),
		"}",
		"",
		"@media (prefers-color-scheme: dark) {",
		'\t:root:not([data-theme="light"]) {',
		...darkLines("\t\t"),
		"\t}",
		"}",
		"",
	].join("\n");

	const scss = [`// ${NOTE}`, ...Object.entries(t.breakpoints).map(([name, value]) => `$breakpoint-${name}: ${value};`), ""].join("\n");

	return { "src/app/styles/theme.css": css, "src/app/styles/_breakpoints.scss": scss };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	for (const [path, content] of Object.entries(generate(readTokens()))) {
		writeFileSync(new URL(path, root), content);
		console.log(`wrote ${path}`);
	}
}
