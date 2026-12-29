// Checks what the lint rules can't see: SCSS, unknown tokens, and the rules in the .meta.ts files.
// Its rules come from DESIGN.md and the metadata, so changing a token or a limit never means editing this file.
//
//   pnpm ds:check          whole codebase, lowers the baseline when old findings are fixed
//   pnpm ds:check --hook   for Claude Code: only the edited file, plus ESLint
import { spawnSync } from "node:child_process";
import { existsSync, globSync, readFileSync, writeFileSync } from "node:fs";
import { basename, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { compile } from "tailwindcss";
import palette from "tailwindcss/colors";
import ts from "typescript";
import type { ComponentMeta } from "../src/app/components/ui/component-meta";
import { generate, readTokens } from "./ds-theme.mts";

type Finding = { file: string; line: number; rule: string; text: string; message: string };
/** file → rule → offending text → count. No line numbers, they move with every edit. */
type Baseline = Record<string, Record<string, Record<string, number>>>;

const root = fileURLToPath(new URL("..", import.meta.url));
const read = (path: string) => readFileSync(root + path, "utf8");
const BASELINE = "ds-baseline.json";
const THEME = "src/app/styles/theme.css";
/** The page that shows every token and component. */
const SHOWCASE = "src/app/design-system/";
/** Its renderer can't read CSS variables or classes (see DESIGN.md, "Open gaps"). */
const SKIP = ["src/app/opengraph-image.tsx", "src/elyx/tailwind.css"]; // the Elyx stylesheet is Tailwind's own output, see scripts/elyx-css.mts

const hook = process.argv.includes("--hook");
const input = hook ? JSON.parse(readFileSync(0, "utf8")) : {};
if (input.stop_hook_active) process.exit(); // Claude already had its chance, don't loop
// Without an edited file (the end of a turn) the hook checks everything: edits in the shell don't trigger it.
const edited: string | undefined = input.tool_input?.file_path && relative(root, input.tool_input.file_path);
if (edited && edited !== "DESIGN.md" && !/^src\/.*\.(tsx?|scss|css)$/.test(edited)) process.exit();
// Before the tokens load: only exit code 2 reaches Claude, so a mistake in DESIGN.md can't switch the hook off.
process.on("uncaughtException", (error) => {
	console.error(error.message);
	process.exit(hook ? 2 : 1);
});

const tokens = readTokens();
const generated = generate(tokens);
const roles = Object.keys(tokens.modes.light.colors);
const spacing = Object.values(tokens.spacing).map((value) => parseFloat(String(value)));

// The folder shadcn/ui and the lint rules use too.
const ui = JSON.parse(read("components.json")).aliases.ui.replace("@/", "src/") + "/";
const metas: ComponentMeta[] = [];
for (const file of globSync(`${ui}*.meta.ts`, { cwd: root }))
	metas.push(...(Object.values(await import(pathToFileURL(root + file).href)) as ComponentMeta[]));

const tailwind = await compile(read("src/app/styles/globals.css"), {
	loadStylesheet: async (id, base) => ({
		path: id,
		base,
		content: id === "./theme.css" ? generated[THEME] : read("node_modules/tailwindcss/index.css"),
	}),
});
const known = new Set<string>();
/** Tailwind's output only grows when it knows the class. */
const isUnknown = (name: string) => {
	if (known.has(name) || /^(group|peer)(\/|$)/.test(name)) return false; // group and peer are markers without CSS
	const before = tailwind.build([]).length;
	if (tailwind.build([name]).length === before) return true;
	known.add(name);
	return false;
};
/** "md:hover:p-4" → "p-4". Colons in brackets don't count. */
const withoutVariants = (name: string) => {
	let depth = 0;
	let start = 0;
	[...name].forEach((char, i) => {
		if (char === "[" || char === "(") depth++;
		else if (char === "]" || char === ")") depth--;
		else if (char === ":" && !depth) start = i + 1;
	});
	return name.slice(start).replace(/^!|!$/g, "");
};

const colorHint = (color: string) => {
	const names = roles.filter((role) => generated[THEME].includes(`--color-${role}: ${color.toLowerCase()};`));
	if (names.length === 1) return `It matches \`${names[0]}\`, use that role.`;
	if (names.length) return `Several roles have this value: ${names.join(", ")}. Choose by job, see "Colors" in DESIGN.md.`;
	return 'Choose a role by its job, see "Colors" in DESIGN.md.';
};
/** Tailwind's own colors, like "gray-100". */
const PALETTE = new RegExp(`-(${Object.keys(palette).join("|")})-\\d+(/|$)`);
const STEPS = `The steps are ${spacing.join(", ")}px (see "Layout" in DESIGN.md).`;
const COLOR = /#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{3,4})\b|\b(?:rgba?|hsla?|oklch|oklab|color-mix)\([^;]*\)/gi;

/** `files` is path → content of everything in src, so variables defined elsewhere are known. */
export function validate(files: Record<string, string>): Finding[] {
	const findings: Finding[] = [];
	const variables = new Set<string>();
	for (const content of [...Object.values(files), generated[THEME]])
		for (const [, a, b] of content.matchAll(/(--[\w-]+)["'\]]*\s*:|(?:setProperty\(|variable:)\s*["'](--[\w-]+)/g)) variables.add(a ?? b);

	for (const [file, content] of Object.entries(files)) {
		if (file in generated || file.endsWith(".meta.ts") || SKIP.includes(file)) continue;
		const report = (line: number, rule: string, text: string, message: string) => findings.push({ file, line, rule, text, message });
		const checkVariables = (line: number, text: string) => {
			for (const [, name] of text.matchAll(/(?:\(\s*|getPropertyValue\(["'])(--[\w-]+)/g))
				if (!variables.has(name) && !name.startsWith("--tw-"))
					report(line, "unknown-token", name, `${name} is not defined. The tokens are in DESIGN.md.`);
		};
		if (/\.tsx?$/.test(file)) checkTsx(file, content, report, checkVariables);
		else checkCss(file, content, report, checkVariables);
	}
	for (const file of Object.keys(files))
		if (file.startsWith(ui) && file.endsWith(".tsx") && !(file.replace(".tsx", ".meta.ts") in files))
			findings.push({ file, line: 1, rule: "missing-meta", text: basename(file), message: "Write its rules in a .meta.ts next to it, see component-meta.ts." });
	const showcase = Object.entries(files).filter(([file]) => file.startsWith(SHOWCASE));
	if (showcase.length)
		for (const file of Object.keys(files))
			if (file.startsWith(ui) && file.endsWith(".tsx") && !showcase.some(([, content]) => content.includes(`/ui/${basename(file, ".tsx")}"`)))
				findings.push({ file, line: 1, rule: "not-shown", text: basename(file), message: `Show it in ${SHOWCASE}, people trust that page to be complete.` });
	return findings;
}

type Report = (line: number, rule: string, text: string, message: string) => void;

function checkCss(file: string, content: string, report: Report, checkVariables: (line: number, text: string) => void) {
	const code = content.replace(/\/\*[\s\S]*?\*\/|(?<!:)\/\/.*/g, (comment) => comment.replace(/[^\n]/g, " "));
	code.split("\n").forEach((text, i) => {
		const line = i + 1;
		checkVariables(line, text);
		if (file.endsWith(".scss") && /data-theme|prefers-color-scheme/.test(text))
			report(line, "dark-override", text.trim(), "Dark mode comes from the roles. Use a role that fits in both modes.");
	});
	// "property: value" up to ";" or "}", also over several lines. "#{…}" is Sass, not a block.
	for (const match of code.matchAll(/(?<=^|[{};])(\s*)([\w-]+)\s*:\s*((?:#\{[^}]*\}|[^;{}])+)(?=[;}])/g)) {
		const [, space, property] = match;
		const value = match[3].replace(/\s+/g, " ").trim();
		const line = code.slice(0, match.index + space.length).split("\n").length;
		if (property.startsWith("mask")) continue; // a mask only uses the alpha
		for (const [color] of value.matchAll(COLOR)) report(line, "raw-color", color, colorHint(color));
		if (/^(color|background|border|outline|fill|stroke|box-shadow)/.test(property))
			for (const [color] of value.matchAll(/(?<![\w-])(white|black)(?![\w-])/g))
				report(line, "raw-color", `${property}: ${color}`, colorHint(color === "white" ? "#ffffff" : "#000000"));
		if (/^(padding|margin|gap|row-gap|column-gap|font-size|border-radius)/.test(property) && /\d(px|rem)\b/.test(value))
			report(line, "raw-size", `${property}: ${value}`, `Use a variable: --space-*, --text-* or --radius-*. ${STEPS}`);
	}
}

function checkTsx(file: string, content: string, report: Report, checkVariables: (line: number, text: string) => void) {
	const source = ts.createSourceFile(file, content, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
	const inUi = file.startsWith(ui);
	const lineOf = (node: ts.Node) => source.getLineAndCharacterOfPosition(node.getStart()).line + 1;
	const classTexts = new Map<ts.Node, string>();

	/** Collects the strings in an expression that end up as classes. */
	const collect = (node: ts.Node | undefined): void => {
		if (!node) return;
		if (ts.isStringLiteralLike(node)) classTexts.set(node, node.text);
		else if (ts.isTemplateExpression(node)) {
			classTexts.set(node.head, node.head.text);
			for (const span of node.templateSpans) {
				collect(span.expression);
				classTexts.set(span.literal, span.literal.text);
			}
		} else if (ts.isConditionalExpression(node)) [node.whenTrue, node.whenFalse].forEach(collect);
		else if (ts.isBinaryExpression(node)) {
			if (node.operatorToken.kind === ts.SyntaxKind.PlusToken) collect(node.left);
			collect(node.right);
		} else if (ts.isJsxExpression(node) || ts.isParenthesizedExpression(node)) collect(node.expression);
		else if (ts.isArrayLiteralExpression(node)) node.elements.forEach(collect);
		else if (ts.isCallExpression(node)) {
			const name = node.expression.getText();
			if (name === "cn") node.arguments.forEach(collect);
			else if (name === "cva") {
				collect(node.arguments[0]);
				const variants = property(node.arguments[1], "variants");
				const values = (n: ts.Node): void =>
					ts.isObjectLiteralExpression(n) ? n.properties.forEach((p) => ts.isPropertyAssignment(p) && values(p.initializer)) : collect(n);
				if (variants) values(variants);
			} else if (name.endsWith("Variants")) collect(property(node.arguments[0], "className"));
		}
	};
	const property = (node: ts.Node | undefined, name: string) =>
		node && ts.isObjectLiteralExpression(node)
			? node.properties.find((p): p is ts.PropertyAssignment => ts.isPropertyAssignment(p) && p.name.getText() === name)?.initializer
			: undefined;

	const styles = new Set<string>(); // the names .module.scss files are imported as
	const components = new Set<string>();
	for (const statement of source.statements) {
		if (!ts.isImportDeclaration(statement) || !ts.isStringLiteral(statement.moduleSpecifier)) continue;
		const { name, namedBindings } = statement.importClause ?? {};
		if (name && statement.moduleSpecifier.text.endsWith(".module.scss")) styles.add(name.text);
		if (namedBindings && ts.isNamedImports(namedBindings) && statement.moduleSpecifier.text.includes("/ui/"))
			for (const element of namedBindings.elements) components.add(element.name.text);
	}
	/** A class from a stylesheet can hold anything, and it wins over the component's own classes. */
	const checkStylesheet = (attribute: ts.JsxAttribute) => {
		const tag = attribute.parent.parent.tagName.getText();
		const [, borrowed] = attribute.getText().match(/\b(\w+Variants)\(/) ?? [];
		if (!components.has(tag) && !borrowed) return;
		const find = (node: ts.Node): void => {
			if ((ts.isPropertyAccessExpression(node) || ts.isElementAccessExpression(node)) && styles.has(node.expression.getText()))
				report(lineOf(node), "stylesheet-class", node.getText(), `${borrowed ? `${borrowed}()` : `<${tag}>`} owns its look, and this class would win over it. Put it on an element around or inside, or use a size, a variant or a layout class.`);
			ts.forEachChild(node, find);
		};
		find(attribute);
	};

	/** `buttonVariants(…)` puts a component's look on another element, where the lint rules don't recognize it. */
	const checkBorrowed = (attribute: ts.JsxAttribute) => {
		const [, name] = attribute.getText().match(/\b(\w+)Variants\(/) ?? [];
		const meta = name && metas.find((m) => m.component.toLowerCase() === name.toLowerCase());
		if (!meta || !meta.allowedClasses) return;
		const allowed = meta.allowedClasses.map((pattern) => new RegExp(`^-?${pattern.replaceAll("*", ".+")}$`));
		const before = new Set(classTexts.keys());
		collect(attribute.initializer);
		for (const [node, text] of classTexts)
			if (!before.has(node))
				for (const name of text.split(/\s+/).filter(Boolean))
					if (!allowed.some((pattern) => pattern.test(withoutVariants(name))))
						report(lineOf(node), "restyle", name, `${meta.component} owns its look, also on a link. Allowed here: ${meta.allowedClasses.join(", ")}. Otherwise use a size or variant.`);
	};

	const labels: Record<string, number> = {};
	for (const { component, limits } of metas) if (limits) labels[limits.labelIn ?? component] = limits.maxLabelChars;

	const perView = new Map<string, number>();
	/** `value` is undefined when the code decides it at runtime, then it can't be counted. */
	const countPerView = (node: ts.Node, meta: ComponentMeta, value: string | undefined) => {
		const limit = meta.limits?.maxPerView;
		if (!limit || value !== limit.value) return;
		const count = (perView.get(meta.component) ?? 0) + 1;
		perView.set(meta.component, count);
		// shortcut: counts a file, not a screen. Misses two in different files, and both sides of a condition count.
		if (count > limit.max)
			report(lineOf(node), "max-per-view", `<${meta.component} ${limit.prop}="${value}">`, `Only ${limit.max} per file. ${limit.why} Use ${limit.instead}.`);
	};
	const literal = (node: ts.Node | undefined): string | undefined =>
		node && ts.isJsxExpression(node) ? literal(node.expression) : node && ts.isStringLiteralLike(node) ? node.text : undefined;

	const visit = (node: ts.Node): void => {
		if (ts.isJsxAttribute(node)) {
			const name = node.name.getText();
			if (name === "className") {
				if (!inUi) {
					checkBorrowed(node);
					checkStylesheet(node);
				}
				collect(node.initializer);
			}
			if (name === "style" && !inUi && node.initializer && ts.isJsxExpression(node.initializer)) {
				let value = node.initializer.expression;
				while (value && ts.isAsExpression(value)) value = value.expression;
				// CSS variables are fine, they pass a value to the stylesheet.
				if (value && ts.isObjectLiteralExpression(value))
					for (const p of value.properties)
						if (p.name && !p.name.getText().includes("--"))
							report(lineOf(p), "inline-style", p.name.getText(), "Use a class, or pass a CSS variable to the stylesheet.");
			}
		}
		if (ts.isCallExpression(node) && /^(cn|cva)$/.test(node.expression.getText())) collect(node);
		if ((ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) && !inUi) {
			const tag = node.tagName.getText();
			const own = metas.find((m) => m.component === tag);
			if (own) {
				const attributes = node.attributes.properties;
				const prop = attributes.find((p): p is ts.JsxAttribute => ts.isJsxAttribute(p) && p.name.getText() === own.limits?.maxPerView?.prop);
				countPerView(node, own, prop ? literal(prop.initializer) : attributes.some(ts.isJsxSpreadAttribute) ? undefined : "default");
			}
			const meta = metas.find((m) => m.replaces.includes(tag));
			if (meta) report(lineOf(node), "raw-element", `<${tag}>`, `Use <${meta.component}>, or read when not to in ${meta.component.toLowerCase()}.meta.ts.`);
		}
		if (ts.isCallExpression(node) && !inUi) {
			const own = metas.find((m) => `${m.component.toLowerCase()}Variants` === node.expression.getText());
			const prop = own?.limits?.maxPerView && property(node.arguments[0], own.limits.maxPerView.prop);
			if (own) countPerView(node, own, prop ? literal(prop) : "default");
		}
		if (ts.isJsxElement(node)) {
			const tag = node.openingElement.tagName.getText();
			const label = node.children
				.map((child) => (ts.isJsxText(child) ? child.text : ts.isJsxExpression(child) && child.expression && ts.isStringLiteralLike(child.expression) ? child.expression.text : ""))
				.join("")
				.replace(/\s+/g, " ")
				.trim();
			if (Object.hasOwn(labels, tag) && label.length > labels[tag])
				report(lineOf(node), "label-length", label, `${label.length} characters, <${tag}> allows ${labels[tag]}. Shorten it.`);
		}
		ts.forEachChild(node, visit);
	};
	visit(source);

	const strings = (node: ts.Node): void => {
		const text = ts.isStringLiteralLike(node) || ts.isTemplateHead(node) || ts.isTemplateMiddleOrTemplateTail(node) ? node.text : undefined;
		if (text !== undefined && !ts.isImportDeclaration(node.parent)) {
			const isAttribute = ts.isJsxAttribute(node.parent) && /^(href|id)$/.test(node.parent.name.getText());
			// Outside the component folder the lint rules report colors in classes.
			if (!isAttribute && (inUi || !classTexts.has(node)))
				for (const [color] of text.matchAll(COLOR)) report(lineOf(node), "raw-color", color, colorHint(color));
		}
		if (ts.isCallExpression(node) && node.expression.getText().endsWith("getPropertyValue")) checkVariables(lineOf(node), node.getText());
		ts.forEachChild(node, strings);
	};
	strings(source);

	for (const [node, text] of classTexts)
		for (const name of text.split(/\s+/).filter(Boolean)) {
			const line = lineOf(node);
			const utility = withoutVariants(name);
			checkVariables(line, name);
			if (/(^|:)(not-)?dark:/.test(name)) report(line, "dark-override", name, "Dark mode comes from the roles. Use a role that fits in both modes.");
			else if (roles.some((role) => new RegExp(`-${role}/`).test(utility)))
				report(line, "color-opacity", name, "All colors are solid. Use the next role instead, see DESIGN.md.");
			else if (PALETTE.test(utility)) continue; // the lint rules report it
			else if (isUnknown(name)) report(line, "unknown-class", name, "Tailwind makes no CSS for it. The sizes, radii, shadows and colors are in DESIGN.md.");
			const [, step] = utility.match(/^-?(?:[pm][xytrblse]?|gap(?:-[xy])?|space-[xy])-(\d[\d.]*)$/) ?? [];
			if (!inUi && step && step !== "0" && !spacing.includes(Number(step) * 4))
				report(line, "off-scale", name, `${Number(step) * 4}px is not on the spacing scale. ${STEPS}`);
		}
}

const print = (findings: Finding[]) =>
	findings.map(({ file, line, rule, text, message }) => `${file}:${line} ${rule} ${text}\n  ${message}`).join("\n");

/** Findings the baseline doesn't cover, the baseline with only what is still there, and whether it shrank. */
export function compare(findings: Finding[], baseline: Baseline) {
	const left = structuredClone(baseline);
	const smaller: Baseline = {};
	const fresh: Finding[] = [];
	for (const finding of findings) {
		const { file, rule, text } = finding;
		if (left[file]?.[rule]?.[text]) {
			left[file][rule][text]--;
			add(smaller, finding);
		} else fresh.push(finding);
	}
	const stale = Object.values(left).some((rules) => Object.values(rules).some((texts) => Object.values(texts).some((count) => count > 0)));
	return { fresh, smaller, stale };
}
const add = (baseline: Baseline, { file, rule, text }: Finding) => {
	const texts = ((baseline[file] ??= {})[rule] ??= {});
	texts[text] = (texts[text] ?? 0) + 1;
	return baseline;
};
const save = (baseline: Baseline) => writeFileSync(root + BASELINE, JSON.stringify(baseline, null, "\t") + "\n");

const readSource = () =>
	Object.fromEntries(globSync("src/**/*.{ts,tsx,scss,css}", { cwd: root }).sort().map((file) => [file, read(file)]));

function main() {
	const problems: string[] = [];
	for (const [path, content] of Object.entries(generated))
		if (read(path) !== content) problems.push(`${path} theme-drift\n  It differs from DESIGN.md. Change the token there, then run \`pnpm ds:theme\`.`);

	const all = validate(readSource());
	if (!existsSync(root + BASELINE) && !process.env.CI) save(all.reduce(add, {}));
	const baseline: Baseline = JSON.parse(read(BASELINE));
	const { fresh, smaller, stale } = edited
		? compare(all.filter(({ file }) => file === edited), { [edited]: baseline[edited] ?? {} })
		: compare(all, baseline);
	if (fresh.length) problems.push(print(fresh));
	else if (stale && process.env.CI) problems.push(`${BASELINE} lists findings that are fixed. Run \`pnpm ds:check\` and commit it.`);
	else if (stale) save(edited ? { ...baseline, [edited]: smaller[edited] } : smaller);

	if (hook && edited !== "DESIGN.md" && !(edited && !/\.tsx?$/.test(edited))) {
		const lint = spawnSync("node_modules/.bin/eslint", ["--quiet", "--prune-suppressions", ...(edited ? [edited] : [])], { cwd: root, encoding: "utf8" });
		if (lint.status !== 0) problems.push(lint.stdout + lint.stderr);
	}

	if (!problems.length) return hook || console.log(`Design system: no new findings (${all.length} in the baseline).`);
	console.error(problems.join("\n"));
	process.exitCode = hook ? 2 : 1; // 2 sends the text back to Claude
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
