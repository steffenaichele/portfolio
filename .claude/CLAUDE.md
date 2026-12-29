# CLAUDE.md

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

---

## Project Context & Design Workflow

### Tech Stack & Styling
- **Framework:** Next.js (App Router) with TypeScript.
- **Styling:** Strictly use **CSS Modules (`.module.scss`)**. Never use Tailwind CSS, inline styles, or CSS-in-JS.
- **Skill Translation:** Many `/emil-*` skills contain Tailwind CSS examples. Always ignore Tailwind syntax and translate their visual rules, spacing, and motion principles directly into clean SCSS Modules using our project tokens.

### 2-Layer Design Tokens & Dark Mode
- **Semantic Tokens Only:** Never hardcode hex colors, `rgb()`, pixel spacing, or arbitrary font sizes in `.module.scss` files. Always reference our semantic CSS custom properties (Layer 2 tokens) defined in our token stylesheets.
- **Automatic Dark Mode:** Because we use a 2-layer token architecture (Primitives → Semantic Tokens), never write component-specific dark mode overrides unless explicitly asked. Rely on the semantic token switch.

### Figma-to-Code Workflow (Desktop Light Mode Sketches)
When I provide a screenshot or rough layout from Figma (usually desktop-only, light mode):
1. **Treat as Structural & Typographic Reference:** Follow the visual hierarchy, proportions, and layout intent of the screenshot, but snap rough spacing/sizes to our existing token scale.
2. **Responsive Expansion:** Automatically adapt the desktop layout to be cleanly responsive (Mobile, Tablet, Desktop) using our standard breakpoints.
3. **Reuse First:** Before creating a new UI primitive, check `src/app/components/` to reuse existing components.

### Design Memory (`DESIGN.md`)
- Before writing or modifying UI components, check if `DESIGN.md` exists in the project root and follow its rules.
- When I run `/emil-learn-taste` or ask to save design preferences, record those decisions in `DESIGN.md`.

---

## Project Overview

Personal portfolio website for Steffen Aichele (UX/UI Designer and Web Developer) built with Next.js 16, React 19 and SCSS Modules. One route: `/` (work cards, about, CV). No imprint yet.

Launch scope is **English only**. All content is static — no CMS or database.

Package manager is **pnpm** (`pnpm build` also runs the TypeScript check).

## Architecture Overview

### Content Model

- All text is **hardcoded in the components** for now (no i18n library). CV data lives in `src/app/data/cv.ts`.

Work cards: projects live in `src/app/data/projects.ts` (placeholder content for now). `WorkSection` renders a `WorkCard` per project and owns the `<dialog>`; `ProjectModal` is its content (text, looping `Carousel`, previews). A project's first `media` item is also its card image: `flight.ts` flies it into the carousel and back. The "Read case study" links (`/work/<slug>`) 404 until those pages exist.

### i18n
- **Not set up yet.** Once the page content is final, the German version gets added: then introduce an i18n library (the earlier next-intl setup with `messages/en.json`, `src/i18n/` and `useLocale` is in git history), move the hardcoded texts into `messages/en.json`, and add `messages/de.json` plus a language toggle.

## Design System & Styling

### Global SCSS partials (`src/app/styles/`)
`globals.scss` pulls in the partials; `preflight.css` is the reset. Partials:

- `_space.scss` — spacing scale `--space-*`

- `_colors.scss` — raw palette: `--color-{gray,blue,green,orange,tomato}-1…12` and `-a1…12` (switch per mode via `data-theme` / `prefers-color-scheme`), `--color-black-a1…12`, `--color-white-a1…12` (mode-independent). Values from design.interfere.com
- `_tokens.scss` — semantic tokens, named after the Interfere design system (`--color-shell`, `--color-container`, `--color-*-foreground`, `--color-component-*`, `--color-border-*`); purposes in `DESIGN.md`
- `_typography.scss` — `--font-sans`, Areal axis vars, and the `.text-body` text style (sizes from the `--font-size-*` scale)
- `_motion.scss` — durations and easings, named by purpose
- `_radius.scss`, `_shadow.scss` (elevation tokens `--shadow-border|default|large`, as light/dark mixins included by `_tokens.scss`), `_breakpoints.scss`

Component-specific styling goes in the component's own `.module.scss`. Only genuinely shared definitions belong in a global partial.

### Motion
There is **no animation library** (no Framer Motion / `motion` package). Animation is CSS-first:

- Durations and easings are tokens named by **purpose**, not tempo: `--duration-state` (150ms), `--duration-move` (300ms); `--easing-ui`. New cases continue the pattern (`--duration-<purpose>`).
- Components that need a duration in JS **read the CSS custom property** via `getComputedStyle` instead of duplicating the value as a constant.
- JS-driven motion must check `prefers-reduced-motion` itself — CSS `@media (prefers-reduced-motion)` cannot reach inline styles.
- Animate only compositor properties (`transform`, `opacity`, `background-color`); set geometry instantly and apply an inverse transform (FLIP).
- Modals animate in CSS (`WorkSection`, `ProjectModal`; only the card flight and the carousel are JS): `<dialog>` toggles `[open]`, `@starting-style` carries the enter and `dialog:not([open]) &` the exit. The dialog stays rendered until `WorkSection` unmounts its content; don't use a `display` transition for that, Firefox ignores it.

### Typography
- **ABC Areal** (self-hosted variable font, `src/fonts/ABCArealSuperfamilyVariable.woff2`): axes `wght` 400–700, `slnt`, `MONO`, `DRKM`. Loaded in `layout.tsx` as `--areal`; the custom axes are driven by `--font-axis-mono` / `--font-axis-darkmode`.
- **Text styles:** global class `.text-body` in `_typography.scss`, with sizes from the `--font-size-*` scale; line height and letter spacing are literal values. Components apply the class in JSX (`className="text-body"`); add a new style only when a second use appears.
- `opengraph-image.tsx` (generates the social share image) loads `src/fonts/ABCAreal-Regular.woff` on purpose — satori (`next/og`) cannot read woff2 or variable fonts. It is the variable woff2 instanced at wght 400 with fontTools (`instancer`); regenerate it if the font file changes.

## Git Workflow & Branching

**IMPORTANT**: Strict Git Flow:

```
feature/* → develop → main (production)
```

- **main**: production, protected, auto-deploys to Vercel
- **develop**: default working branch; Vercel deployments are off for it (`vercel.json`)
- **NEVER commit directly to main**
- PRs into `main` run the Release Check workflow (build only); Quality Check runs on `develop`

## Accessibility Requirements

WCAG 2.1 AA:
- Modals: use native `<dialog>.showModal()` (focus trap, Escape, focus return); the earlier `useZoomModal` hook is in git history
- `aria-selected` / `aria-controls` on tab UIs, `aria-expanded` on expandable UI
- `aria-label` on icon-only buttons; alt text on all images
- External links announce themselves via an sr-only suffix (`lib/clickable.tsx`, global `.sr-only` class)
- Visible focus states; skip-to-main link in layout

## Important Notes

- **Server Components default**; `"use client"` only for interactivity
- **Static content**: restart the dev server after changing data files
- **SVG**: imported as React components via @svgr/webpack — configured in `turbopack.rules` in next.config.ts
- `pnpm build` runs the TypeScript check, so it catches type errors in files nothing imports yet

## Documentation References

- `DESIGN.md` — design tokens and usage rules
- `.github/workflows/` — CI workflows

---

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.
