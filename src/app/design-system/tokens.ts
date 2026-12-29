import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import type { Tokens } from "../../../scripts/ds-theme.mts";

// Not `readTokens`: it finds DESIGN.md next to the script, and there is no such place after bundling.
// The page is static, so this only runs in the build.
const source = readFileSync(join(process.cwd(), "DESIGN.md"), "utf8");
export const tokens: Tokens = parse(source.split("\n---\n")[0]);
