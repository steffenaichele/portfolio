# CLAUDE.md

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

---

## Project Context & Design Workflow

### Tech Stack & Styling
- **Framework:** Next.js (App Router) with TypeScript.
- **Styling:** **Tailwind v4** for the design system components (`src/app/components/ui/`, based on shadcn/ui, each with rules in its `<name>.meta.ts`) and simple sections. **CSS Modules (`.module.scss`)** for parts built around their own motion: `WorkSection`, `ProjectModal`, `SectionNav`, the tab pill and the `Feed` on `/design-system`. Both read the same tokens. No inline styles, no CSS-in-JS.
- **Skill Translation:** `/emil-*` skills contain Tailwind examples with Tailwind's default colors and sizes. Keep the principle, use our tokens.

### 2-Layer Design Tokens & Dark Mode
- **Semantic Tokens Only:** Never hardcode hex colors, `rgb()`, pixel spacing, or arbitrary font sizes, neither in `.module.scss` files nor as arbitrary Tailwind values (`p-[13px]`). Use the roles from `DESIGN.md`. All colors are solid: never add opacity (`bg-primary/80`), use the next role.
- **Automatic Dark Mode:** Because we use a 2-layer token architecture (Primitives → Semantic Tokens), never write component-specific dark mode overrides or `dark:` unless explicitly asked. Rely on the semantic token switch.

### Checks
- `pnpm lint` checks classes on components (`@shadcn/lint`), `pnpm ds:check` the rest: SCSS, unknown tokens, the `.meta.ts` rules, a stale theme. Hooks in `.claude/settings.json` run both after an edit and at the end of a turn, CI runs them on `develop`.
- Fix new findings, don't add them to `eslint-suppressions.json` or `ds-baseline.json`. Those hold old ones and may only shrink (`pnpm ds:check` does it itself, for ESLint run `pnpm lint --prune-suppressions`).

### Figma-to-Code Workflow (Desktop Light Mode Sketches)
When I provide a screenshot or rough layout from Figma (usually desktop-only, light mode):
1. **Treat as Structural & Typographic Reference:** Follow the visual hierarchy, proportions, and layout intent of the screenshot, but snap rough spacing/sizes to our existing token scale.
2. **Responsive Expansion:** Automatically adapt the desktop layout to be cleanly responsive (Mobile, Tablet, Desktop) using our standard breakpoints.
3. **Reuse First:** Before creating a new UI primitive, check `src/app/components/` to reuse existing components.

### Inspiration (`inspiration/`)
Screenshots of portfolios and UI elements I like. Git ignores the folder, so searches skip it: list it with `ls`. In a worktree it is missing, look in the main checkout.
- Before designing or restyling UI, look at the screenshots that fit the task (file names are hints) and say which ones you used and what you took from them.
- Take the idea (layout, hierarchy, spacing, motion), not a copy. Tokens and rules from `DESIGN.md` still win, and so does a Figma sketch I provide for the task.
- If the folder is empty or nothing fits, carry on without it.

### Design Memory (`DESIGN.md`)
- `DESIGN.md` is the only source of tokens. After changing its front matter, run `pnpm ds:theme`; never edit `theme.css` or `_breakpoints.scss`.
- Before writing or modifying UI components, check if `DESIGN.md` exists in the project root and follow its rules.
- When I run `/emil-learn-taste` or ask to save design preferences, record those decisions in `DESIGN.md`.

---

## Project Overview

Personal portfolio website for Steffen Aichele (UX/UI Designer and Web Developer) built with Next.js 16, React 19, Tailwind v4 and SCSS Modules. Two routes: `/` (work cards, about, CV) and `/design-system` (every token and component on one page, linked in the footer). No imprint yet.

Launch scope is **English only**. All content is static — no CMS or database.

Package manager is **pnpm** (`pnpm build` also runs the TypeScript check).

## Architecture Overview

### Content Model

- All text is **hardcoded in the components** for now (no i18n library). CV data lives in `src/app/data/cv.ts`.

Work cards: projects live in `src/app/data/projects.ts` (placeholder content for now). `WorkSection` renders a `WorkCard` per project and owns the `<dialog>`; `ProjectModal` is its content (text, looping `Carousel`, previews). A project's first `media` item is also its card image: `flight.ts` flies it into the carousel and back. The "Read case study" links (`/work/<slug>`) 404 until those pages exist.

### i18n
- **Not set up yet.** Once the page content is final, the German version gets added: then introduce an i18n library (the earlier next-intl setup with `messages/en.json`, `src/i18n/` and `useLocale` is in git history), move the hardcoded texts into `messages/en.json`, and add `messages/de.json` plus a language toggle.

## Design System & Styling

### Global styles (`src/app/styles/`)
- `globals.css` — entry: Tailwind (with its reset), the theme, base rules
- `theme.css` and `_breakpoints.scss` — generated from `DESIGN.md` by `scripts/ds-theme.mts`. Colors are `--color-<role>`, named after shadcn/ui's roles. The palette itself is not in the CSS, so only roles can be used.
- Tailwind's default colors, font sizes, radii, shadows and breakpoints are removed: a class outside the system (`bg-gray-100`, `rounded-xl`) does nothing.
- Styles in a `.module.scss` are unlayered, so they win over Tailwind classes on the same element.

Component-specific styling goes in the component. Only genuinely shared definitions belong in `DESIGN.md`.

### Motion
There is **no animation library** (no Framer Motion / `motion` package). Animation is CSS-first:

- Durations and easings are tokens named by **purpose**, not tempo: `--duration-state` (150ms), `--duration-move` (300ms); `--ease-ui`. New cases continue the pattern (`--duration-<purpose>`).
- Components that need a duration in JS **read the CSS custom property** via `getComputedStyle` instead of duplicating the value as a constant.
- JS-driven motion must check `prefers-reduced-motion` itself — CSS `@media (prefers-reduced-motion)` cannot reach inline styles.
- Animate only compositor properties (`transform`, `opacity`, `background-color`); set geometry instantly and apply an inverse transform (FLIP).
- Modals animate in CSS (`WorkSection`, `ProjectModal`; only the card flight and the carousel are JS): `<dialog>` toggles `[open]`, `@starting-style` carries the enter and `dialog:not([open]) &` the exit. The dialog stays rendered until `WorkSection` unmounts its content; don't use a `display` transition for that, Firefox ignores it.

### Typography
- **ABC Areal** (self-hosted variable font, `src/fonts/ABCArealSuperfamilyVariable.woff2`): axes `wght` 400–700, `slnt`, `MONO`, `DRKM`. Loaded in `layout.tsx` as `--areal`; the custom axes are driven by `--font-axis-mono` (`globals.css`) / `--font-axis-darkmode` (per mode, `DESIGN.md`).
- **Text styles:** Tailwind's `text-xs|sm|base|xl|3xl`, each sets size, line height and letter spacing. In SCSS only the size exists, as `var(--text-base)`.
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
- External links announce themselves with "(opens in new window)" in their `aria-label` or as `sr-only` text
- Visible focus states; skip-to-main link in layout

## Important Notes

- **Server Components default**; `"use client"` only for interactivity
- **Static content**: restart the dev server after changing data files
- **SVG**: imported as React components via @svgr/webpack — configured in `turbopack.rules` in next.config.ts
- `pnpm build` runs the TypeScript check, so it catches type errors in files nothing imports yet

## Documentation References

- `DESIGN.md` — design tokens (source of the generated theme) and usage rules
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
