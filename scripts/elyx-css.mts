// Compiles globals.css with Tailwind for the components Elyx renders (see "elyx" in package.json). Run `pnpm elyx:css` after editing the styles.
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import tailwind from "@tailwindcss/postcss";

const root = new URL("..", import.meta.url);
const INPUT = "src/app/styles/globals.css";
const OUTPUT = "src/elyx/tailwind.css";
const NOTE = "Generated from src/app/styles/globals.css by scripts/elyx-css.mts. Do not edit, run `pnpm elyx:css`.";

/** postcss is a dependency of @tailwindcss/postcss, not of this project, so it's found from there. */
const postcss = createRequire(import.meta.resolve("@tailwindcss/postcss"))("postcss");

export async function compile(): Promise<string> {
	const from = fileURLToPath(new URL(INPUT, root));
	const { css } = await postcss([tailwind()]).process(readFileSync(from, "utf8"), { from, to: fileURLToPath(new URL(OUTPUT, root)) });
	return `/* ${NOTE} */\n\n${css}`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	writeFileSync(new URL(OUTPUT, root), await compile());
	console.log(`wrote ${OUTPUT}`);
}
