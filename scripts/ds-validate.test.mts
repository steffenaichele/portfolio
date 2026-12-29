import assert from "node:assert/strict";
import { test } from "node:test";
import { compare, validate } from "./ds-validate.mts";

const PAGE = "src/app/page.tsx";
const UI = "src/app/components/ui/x.tsx";
const SCSS = "src/app/x.module.scss";
const IMPORTS = 'import s from "./x.module.scss"; import { Button } from "./components/ui/button"; ';
/** The rules a piece of code breaks. */
const rules = (file: string, code: string) =>
	validate({ [file]: code, [UI.replace(".tsx", ".meta.ts")]: "" }).map(({ rule, text }) => `${rule} ${text}`);

const mistakes: [string, string, string][] = [
	[PAGE, '<p className="dark:bg-card" />', "dark-override dark:bg-card"],
	[PAGE, '<p className="hover:bg-primary/80" />', "color-opacity hover:bg-primary/80"],
	[PAGE, '<p className="rounded-xl" />', "unknown-class rounded-xl"],
	[PAGE, '<p className={open ? "shadow-md" : ""} />', "unknown-class shadow-md"],
	[PAGE, '<p className="md:hover:p-3.25" />', "off-scale md:hover:p-3.25"],
	[PAGE, '<p className="gap-50" />', "off-scale gap-50"],
	[PAGE, '<Link className={buttonVariants({ className: "min-h-20" })} />', "restyle min-h-20"],
	[PAGE, '<p className="bg-(--color-gray-3)" />', "unknown-token --color-gray-3"],
	[PAGE, "<button>x</button>", "raw-element <button>"],
	[PAGE, "<Button>Save all of these changes</Button>", "label-length Save all of these changes"],
	[PAGE, '<TabsTrigger value="a">Certificates!</TabsTrigger>', "label-length Certificates!"],
	[PAGE, '<Link className={buttonVariants({ size: "lg", className: "p-4" })} />', "restyle p-4"],
	[PAGE, '<Link className={buttonVariants() + " p-4"} />', "restyle p-4"],
	[PAGE, "<p style={{ padding: 4 }} />", "inline-style padding"],
	[PAGE, "<><Button>Save</Button><Button>Send</Button></>", 'max-per-view <Button variant="default">'],
	[PAGE, '<><Button variant="default">Save</Button><Link className={buttonVariants({ size: "lg" })} /></>', 'max-per-view <Button variant="default">'],
	[PAGE, `${IMPORTS}<Button className={s.wide}>Save</Button>`, "stylesheet-class s.wide"],
	[PAGE, `${IMPORTS}<Button className={cn("mt-4", open && s["wide"])}>Save</Button>`, 'stylesheet-class s["wide"]'],
	[PAGE, `${IMPORTS}<Link className={\`\${buttonVariants()} \${s.wide}\`} />`, "stylesheet-class s.wide"],
	[PAGE, 'const color = "#123456";', "raw-color #123456"],
	[UI, '<p className="text-[#ff0000]" />', "raw-color #ff0000"],
	[UI, 'cva("", { variants: { size: { a: "rounded-xl" } } })', "unknown-class rounded-xl"],
	[SCSS, ".a { \n color: #123456;\n}", "raw-color #123456"],
	[SCSS, ".a {\n background: white;\n}", "raw-color background: white"],
	[SCSS, ".a {\n color: var(--color-gray-3);\n}", "unknown-token --color-gray-3"],
	[SCSS, ".a {\n padding: 13px;\n}", "raw-size padding: 13px"],
	[SCSS, ".a { gap: 13px }", "raw-size gap: 13px"],
	[SCSS, ".a {\n box-shadow:\n  0 0 var(--space-4),\n  0 1px 2px rgb(0 0 0 / 10%);\n}", "raw-color rgb(0 0 0 / 10%)"],
	[SCSS, '.a {\n :root[data-theme="dark"] & {\n}}', 'dark-override :root[data-theme="dark"] & {'],
];
for (const [file, code, expected] of mistakes)
	test(`finds ${expected} in ${file}`, () => assert.deepEqual(rules(file, code), [expected]));

test("accepts correct code", () => {
	assert.deepEqual(
		rules(
			PAGE,
			`<Button size="lg" className="mt-4 w-1/2 md:w-full">Save</Button>;
			<Link href="#cafe" className={buttonVariants({ variant: "secondary", className: "m-4 self-center" })} />;
			<p className="group -mt-2 rounded-full border-dashed bg-card p-4 text-sm/6 duration-(--duration-move)" style={{ "--ratio": 2 } as CSSProperties} />;
			<TabsTrigger value="a">Experience</TabsTrigger>;
			${IMPORTS}<div className={s.wide}><Button variant="secondary">Skip</Button><Button variant={look}>Next</Button></div>;`,
		),
		[],
	);
	assert.deepEqual(rules(SCSS, "// #fff padding: 13px\n.a {\n --x: 1;\n opacity: var(--x);\n padding: 0 var(--space-16);\n mask-image: linear-gradient(black, transparent);\n}"), []);
});

test("leaves to the lint rules what they report", () =>
	assert.deepEqual(rules(PAGE, '<p className="bg-pink-500 text-[#ff0000]" />'), []));

test("a component needs a meta file", () =>
	assert.deepEqual(validate({ [UI]: "" }).map(({ rule }) => rule), ["missing-meta"]));

test("the design system page shows every component", () => {
	const files = { [UI]: "", [UI.replace(".tsx", ".meta.ts")]: "", "src/app/design-system/page.tsx": "" };
	assert.deepEqual(validate(files).map(({ rule }) => rule), ["not-shown"]);
	files["src/app/design-system/page.tsx"] = 'import { X } from "../components/ui/x";';
	assert.deepEqual(validate(files), []);
});

test("baseline: old findings stay quiet, a second one doesn't, a fixed one makes it smaller", () => {
	const old = { file: PAGE, line: 1, rule: "r", text: "t", message: "" };
	const baseline = { [PAGE]: { r: { t: 1 } } };
	assert.deepEqual(compare([{ ...old, line: 9 }], baseline), { fresh: [], smaller: baseline, stale: false });
	assert.equal(compare([old, old], baseline).fresh.length, 1);
	assert.deepEqual(compare([], baseline), { fresh: [], smaller: {}, stale: true });
});
