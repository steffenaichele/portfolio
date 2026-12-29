import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import type { Tokens } from "../../../scripts/ds-theme.mts";

// Not `readTokens`: it finds DESIGN.md next to the script, and there is no such place after bundling.
// The page is static, so this only runs in the build.
const source = readFileSync(join(process.cwd(), "DESIGN.md"), "utf8");
export const tokens: Tokens = parse(source.split("\n---\n")[0]);

/** What DESIGN.md says about a token: "- **name** …: text", and its "Use:" line if there is one. */
export const describe = (name: string) => {
	const lines = source.split("\n");
	const at = lines.findIndex((line) => {
		const [names] = line.split(": ");
		return names.startsWith("- ") && (names.includes(`**${name}**`) || names.includes(`\`${name}\``));
	});
	if (at < 0) throw new Error(`DESIGN.md doesn't describe ${name}`);
	const text = lines[at].slice(lines[at].indexOf(": ") + 2);
	const use = lines[at + 1].startsWith("  - Use: ") ? ` ${lines[at + 1].slice(4)}` : "";
	return (text + use).replaceAll("`", "");
};
