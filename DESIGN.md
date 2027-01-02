---
version: alpha
name: Steffen Aichele Portfolio
description: Quiet black, white and gray. The work brings the color.
# Primitives. Only `modes` below may use them: the theme does not contain them, so no class or variable exists.
colors:
  white: "#ffffff"
  black: "#000000"
  neutral: { "50": "#f6f6f6", "200": "#cccccc", "700": "#4d4d4d", "800": "#333333" }
  gray: { "1": "#fcfcfc", "2": "#f9f9f9", "3": "#f0f0f0", "4": "#e8e8e8", "5": "#e0e0e0", "6": "#d9d9d9", "7": "#cecece", "8": "#bbbbbb", "9": "#8d8d8d", "10": "#838383", "11": "#646464", "12": "#202020" }
  gray-dark: { "1": "#111111", "2": "#191919", "3": "#222222", "4": "#2a2a2a", "5": "#313131", "6": "#3a3a3a", "7": "#484848", "8": "#606060", "9": "#6e6e6e", "10": "#7b7b7b", "11": "#b4b4b4", "12": "#eeeeee" }
  blue: { "1": "#fbfdff", "2": "#f4faff", "3": "#e6f4fe", "4": "#d5efff", "5": "#c2e5ff", "6": "#acd8fc", "7": "#8ec8f6", "8": "#5eb1ef", "9": "#0090ff", "10": "#0588f0", "11": "#0d74ce", "12": "#113264" }
  blue-dark: { "1": "#0d1520", "2": "#111927", "3": "#0d2847", "4": "#003362", "5": "#004074", "6": "#104d87", "7": "#205d9e", "8": "#2870bd", "9": "#0090ff", "10": "#3b9eff", "11": "#70b8ff", "12": "#c2e6ff" }
  green: { "1": "#fbfefc", "2": "#f4fbf6", "3": "#e6f6eb", "4": "#d6f1df", "5": "#c4e8d1", "6": "#adddc0", "7": "#8eceaa", "8": "#5bb98b", "9": "#30a46c", "10": "#2b9a66", "11": "#218358", "12": "#193b2d" }
  green-dark: { "1": "#0e1512", "2": "#121b17", "3": "#132d21", "4": "#113b29", "5": "#174933", "6": "#20573e", "7": "#28684a", "8": "#2f7c57", "9": "#30a46c", "10": "#33b074", "11": "#3dd68c", "12": "#b1f1cb" }
  orange: { "1": "#fefcfb", "2": "#fff7ed", "3": "#ffefd6", "4": "#ffdfb5", "5": "#ffd19a", "6": "#ffc182", "7": "#f5ae73", "8": "#ec9455", "9": "#f76b15", "10": "#ef5f00", "11": "#cc4e00", "12": "#582d1d" }
  orange-dark: { "1": "#17120e", "2": "#1e160f", "3": "#331e0b", "4": "#462100", "5": "#562800", "6": "#66350c", "7": "#7e451d", "8": "#a35829", "9": "#f76b15", "10": "#ff801f", "11": "#ffa057", "12": "#ffe0c2" }
  tomato: { "1": "#fffcfc", "2": "#fff8f7", "3": "#feebe7", "4": "#ffdcd3", "5": "#ffcdc2", "6": "#fdbdaf", "7": "#f5a898", "8": "#ec8e7b", "9": "#e54d2e", "10": "#dd4425", "11": "#d13415", "12": "#5c271f" }
  tomato-dark: { "1": "#181111", "2": "#1f1513", "3": "#391714", "4": "#4e1511", "5": "#5e1c16", "6": "#6e2920", "7": "#853a2d", "8": "#ac4d39", "9": "#e54d2e", "10": "#ec6142", "11": "#ff977d", "12": "#fbd3cb" }
# Roles. Both modes must define the same names.
modes:
  light:
    colors:
      background: "{colors.white}"
      foreground: "{colors.black}"
      card: "{colors.neutral.50}"
      card-foreground: "{colors.black}"
      card-panel: "{colors.white}"
      popover: "{colors.white}"
      popover-foreground: "{colors.black}"
      primary: "{colors.black}"
      primary-hover: "{colors.neutral.800}"
      primary-active: "{colors.neutral.700}"
      primary-foreground: "{colors.white}"
      secondary: "{colors.gray.3}"
      secondary-hover: "{colors.gray.4}"
      secondary-active: "{colors.gray.5}"
      secondary-foreground: "{colors.black}"
      accent: "{colors.gray.4}"
      accent-active: "{colors.gray.5}"
      accent-foreground: "{colors.black}"
      muted: "{colors.gray.3}"
      muted-foreground: "{colors.gray.11}"
      paragraph-foreground: "{colors.gray.11}"
      tertiary-foreground: "{colors.gray.9}"
      border: "{colors.gray.4}"
      border-strong: "{colors.gray.6}"
      input: "{colors.gray.9}"
      ring: "{colors.blue.9}"
      destructive: "{colors.tomato.11}"
      disabled: "{colors.gray.3}"
      disabled-foreground: "{colors.gray.8}"
      standout: "{colors.gray.12}"
      standout-hover: "{colors.neutral.800}"
      standout-foreground: "{colors.white}"
      overlay: "rgb(170 170 170 / 60%)"
    shadows:
      sm: "0 0 #0000"
      lg: "0 0 0 0.5px var(--color-border), 0 2px 3px -2px rgb(0 0 0 / 6%), 0 3px 12px -4px rgb(0 0 0 / 10%), 0 4px 16px -8px rgb(0 0 0 / 5%)"
    font-axis-darkmode: 0
  dark:
    colors:
      background: "{colors.black}"
      foreground: "{colors.gray-dark.12}"
      card: "{colors.gray-dark.1}"
      card-foreground: "{colors.gray-dark.12}"
      card-panel: "{colors.gray-dark.2}"
      popover: "{colors.gray-dark.2}"
      popover-foreground: "{colors.gray-dark.12}"
      primary: "{colors.gray-dark.12}"
      primary-hover: "{colors.neutral.200}"
      primary-active: "{colors.gray-dark.11}"
      primary-foreground: "{colors.black}"
      secondary: "{colors.gray-dark.3}"
      secondary-hover: "{colors.gray-dark.4}"
      secondary-active: "{colors.gray-dark.5}"
      secondary-foreground: "{colors.gray-dark.12}"
      accent: "{colors.gray-dark.4}"
      accent-active: "{colors.gray-dark.5}"
      accent-foreground: "{colors.gray-dark.12}"
      muted: "{colors.gray-dark.3}"
      muted-foreground: "{colors.gray-dark.11}"
      paragraph-foreground: "{colors.neutral.200}"
      tertiary-foreground: "{colors.gray-dark.9}"
      border: "{colors.gray-dark.3}"
      border-strong: "{colors.gray-dark.6}"
      input: "{colors.gray-dark.9}"
      ring: "{colors.blue-dark.9}"
      destructive: "{colors.tomato-dark.10}"
      disabled: "{colors.gray-dark.3}"
      disabled-foreground: "{colors.gray-dark.8}"
      standout: "{colors.gray-dark.3}"
      standout-hover: "{colors.gray-dark.4}"
      standout-foreground: "{colors.gray-dark.12}"
      overlay: "rgb(0 0 0 / 65%)"
    shadows:
      sm: "inset 0 0 0 0.5px var(--color-border)"
      lg: "0 0 0 1px var(--color-border), 0 2px 3px -2px rgb(0 0 0 / 15%), 0 3px 8px -2px rgb(0 0 0 / 40%), 0 4px 12px -4px rgb(0 0 0 / 50%)"
    font-axis-darkmode: 1
# Shadows that are the same in both modes.
shadows:
  outline: "0 0 0 1px var(--color-border)"
drop-shadows:
  logo: "0 4px 12px rgb(0 0 0 / 12%)"
typography:
  xs: { fontSize: 0.75rem, lineHeight: 1.3, letterSpacing: 0em }
  sm: { fontSize: 0.8125rem, lineHeight: 1.4, letterSpacing: -0.01em }
  base: { fontSize: 0.9375rem, lineHeight: 1.47, letterSpacing: -0.02em }
  xl: { fontSize: 1.25rem, lineHeight: 1.2, letterSpacing: -0.02em }
  3xl: { fontSize: 2rem, lineHeight: 1.05, letterSpacing: -0.02em }
fonts:
  sans: "var(--areal), sans-serif"
  mono: "var(--departure-mono), ui-monospace, monospace"
font-weights: { normal: 450, medium: 450 }
rounded: { sm: 4px, md: 6px, lg: 8px, 2xl: 16px }
spacing: { "4": 4px, "6": 6px, "8": 8px, "12": 12px, "16": 16px, "20": 20px, "24": 24px, "32": 32px, "40": 40px, "56": 56px, "160": 160px }
breakpoints: { sm: 540px, md: 768px, lg: 1024px, xl: 1280px }
motion:
  duration: { state: 150ms, move: 300ms }
  ease: { ui: "cubic-bezier(0.23, 1, 0.32, 1)" }
---

# Design system

This file is the only source of tokens. Change a value above, then run `pnpm ds:theme`. It writes `src/app/styles/theme.css` and `_breakpoints.scss`; never edit those by hand.

## Overview

A quiet portfolio: white or black page, flat gray cards, black text plus one gray. The images and demos bring the color.
Color roles use shadcn/ui's names, so its components fit without renaming. The values are the portfolio's own, based on [Interfere](https://design.interfere.com/colors).

## Colors

In a Tailwind class, role `x` is `bg-x`, `text-x` or `border-x`. In SCSS it is `var(--color-x)`.
Pick the surface first, then the text on it, then the line around it. Text on a fill uses the `-foreground` role of that fill.

All roles are solid except `overlay`. Never add opacity to a color (`bg-primary/80`): the result depends on what is behind it. Use the next role instead.
Dark mode comes from the roles. Never write `dark:` or a dark override in a component.

Gray steps have fixed jobs, so neighbours never end up the same: 1–2 surfaces, 3–5 fills, 6–7 strong lines, 8–9 faint text and field borders, 11–12 text.

### Surfaces

- **background**: The page.
  - Use: `html`, full-screen views.
- **card**, **card-foreground**: Flat box on the page.
  - Use: CV cards, the project modal's text panel, demo tiles.
- **card-panel**: Quiet panel inside a card. Text on it is `foreground`.
  - Use: Roles list in a CV card, the demo prototypes.
- **popover**, **popover-foreground**: Surface that floats above the page.
  - Use: Menus like the mobile navigation, popovers, small dialogs.
- **standout**, **standout-foreground**: Dark in both modes, for small things that must stay visible on an image.
  - Use: Play button on a video, tooltips.
- **standout-hover**: Hover state of `standout`.
  - Use: The play button under the pointer.
- **overlay**: Dims the page behind the project modal. The only transparent color, because the page has to stay visible.
  - Use: Behind a modal, nothing else.

### Fills

- **primary**, **primary-foreground**: The strongest fill, black in light and white in dark.
  - Use: The main action, the hover pill in tabs, the active link in the header (as text), a selected day.
- **primary-hover**, **primary-active**: Hover and pressed state of `primary`. `primary-active` is also the resting pill in the previews.
  - Use: Primary button, a toggle that is on.
- **secondary**, **secondary-foreground**: Resting fill of a quiet control.
  - Use: Secondary button, stepper, avatar and logo placeholder.
- **secondary-hover**, **secondary-active**: Hover and pressed state of `secondary`.
  - Use: Secondary button, a toggle that is off.
- **accent**, **accent-foreground**: Hover fill of something that has no fill at rest.
  - Use: Transparent button, menu items, the pill in the header's navigation.
- **accent-active**: Pressed state of `accent`.
  - Use: Transparent button.
- **muted**: Fill that is not a control.
  - Use: Progress track, tab list, skeleton.
- **disabled**, **disabled-foreground**: Fill and text of any disabled control. Replaces shadcn's `opacity-50`.
  - Use: Buttons and toggles that can't be used right now.

### Text

- **foreground**: The strongest text.
  - Use: Titles, body text, icons.
- **paragraph-foreground**: Longer running text. Same as `muted-foreground` in light mode, brighter in dark.
  - Use: CV descriptions, the project summary.
- **muted-foreground**: Supporting text that still has to be read.
  - Use: Dates, client names, fact labels, the label of a transparent button.
- **tertiary-foreground**: Faint text at 24px and larger, and decoration.
  - Use: Inactive tabs from 540px up. Below that they are 20px and use `muted-foreground`.
  - Avoid: Small text. It has 3.3:1 on the page and needs 4.5:1, use `muted-foreground`.
- **destructive**: Something went wrong.
  - Use: Error text and icons.

### Lines

- **border**: Standard hairline.
  - Use: Around cards, images and panels.
- **border-strong**: Line that has to be noticed.
  - Use: Dashed divider between CV roles.
- **input**: Border of a form field. Reaches 3:1 on `background`, `card` and `card-panel`, because it is all that shows where the field is.
  - Use: Text fields and selects.
- **ring**: Keyboard focus outline.
  - Use: Every control on `:focus-visible`, 2px wide.

Contrast: `foreground`, `paragraph-foreground` and `muted-foreground` reach 4.5:1 on every surface and fill. `destructive` (4.5:1) and `ring` (3:1) do on `background`, `card` and `card-panel`, but not on `secondary` or `accent`.

## Typography

- Fonts: `font-sans` (ABC Areal), `font-mono` (Departure Mono, for dates and the feed on `/design-system`).
- Weight is 450 everywhere. Areal at 500 fills in at small sizes and looks soft. `font-normal` and `font-medium` are both 450, so shadcn's classes land on it.
- Each class sets size, line height and letter spacing. In SCSS only the size exists, as `var(--text-x)`.

- **text-xs** (12px): Meta text, such as the footer.
- **text-sm** (13px): Buttons, dates, facts.
- **text-base** (15px): Body text, card titles.
- **text-xl** (20px): Item titles, and `text-3xl` on small screens.
- **text-3xl** (32px): Tabs, the modal title.

## Layout

- Spacing in Tailwind is the default scale, 1 unit is 4px. Use only these steps: `1` 4px, `1.5` 6px, `2` 8px, `3` 12px, `4` 16px, `5` 20px, `6` 24px, `8` 32px, `10` 40px, `14` 56px, `40` 160px.
- The same steps in SCSS are named by pixels: `var(--space-16)` equals `p-4`.
- Sizes (width, height, icons) and page layout offsets are not part of the scale.
- 56px is the page's padding and the gap between CV entries, where the logos hang over the cards. 160px is the gap between work cards. Don't use them for anything smaller.
- One gap is larger than the scale on purpose: 320px between the page's sections. Don't use it elsewhere.
- The first work card sits in the middle of the viewport, each card's image in the middle of its square.
- Breakpoints: `sm` 540, `md` 768, `lg` 1024, `xl` 1280px. In SCSS `@use` `styles/breakpoints` and write `bp.$breakpoint-md`.
- Every layout must work on mobile, tablet and desktop.

## Elevation & Depth

- **shadow-outline**: 1px line that takes no space. Use for the edge of a panel or image.
- **shadow-sm**: Resting card. Nothing in light mode, where the fill does the work, a hairline in dark.
- **shadow-lg**: Raised image or logo, the open mobile menu.
- **drop-shadow-logo**: Only the logo in the header.

## Shapes

- **rounded-sm** (4px): Logos, smallest buttons, a panel inside a card from 768px up.
- **rounded-md** (6px): Controls up to 28px high.
- **rounded-lg** (8px): Larger controls, panels, media.
- **rounded-2xl** (16px): Cards, the open mobile menu.
- Nested corners are concentric: the outer radius minus the padding between them. With as much padding as radius or more, any corner fits.

## Motion

- `--duration-state` (150ms): Hover, color, press. Tailwind's `transition-*` classes already use it, together with `--ease-ui`.
- `--duration-move` (300ms): Sliding pills, closing the mobile menu. It opens in 400ms, both with `cubic-bezier(0.4, 0, 0.2, 1)`, set in `SectionNav.module.scss`.
- The project modal has three timings of its own (500, 350 and 200ms, see below), set in `WorkSection.module.scss`. Don't use them elsewhere.
- The feed on `/design-system` loops in 50s and linear, set in `Feed.module.scss`. It pauses on hover and focus and stands still with reduced motion.
- Animate `transform` and `opacity`. The mobile menu is an exception: its empty background grows through `bottom`, scaling would distort the corners. Respect `prefers-reduced-motion`.

## Components

Reusable components live in `src/app/components/ui/`, styled with Tailwind: Button, Card, Progress, Tabs, Toggle. Before using one, read its `<name>.meta.ts` (when not to use it, limits, an example). Everything else in `src/app/components/` is page code that uses them. Check both before creating a new one.
`/design-system` shows every token and component as the browser renders it. Add new components there, `pnpm ds:check` reports missing ones.
That page reads its token descriptions from this file (`- **name**: text`, then `  - Use: …`), and the build fails if one is missing.
SCSS Modules stay for what is built around its own motion: `WorkSection`, `ProjectModal`, the pill in `ui/tabs`, `SectionNav` and the feed on `/design-system`.

### Header

- Fixed, with a progressive blur behind it and no fill. A soft patch in `background` behind the links and buttons keeps them readable on an image. Only its links and buttons take clicks, the page under it stays clickable.
- The logo is always centered. From 1024px the navigation sits right: Button's `nav` variant with one pill gliding behind it. The active section is only a text color.
- Below 1024px a menu button opens the navigation over the page. The header's row itself becomes the panel, 8px from the screen's edges, and grows down to fit the links. Nothing slides in, and the blur stays as it is. Closing shrinks it back into the row, then it fades. A click outside closes it.
- "Contact" copies the email address and says "Copied" for 2s.
- Only the home page has this navigation. `/design-system` has its own, and the header there is just the logo and the theme toggle.

### CV entries (decided with a prototype)

- Below 768px the logo sits inline and the padding is tighter.
- Not chosen: plain timeline, card and timeline mix, collapsible rows, role-first index, git graph.

### Work card (decided with a prototype)

- The image without a box, title and client on one line below it.
- On hover a tray grows out from behind the card, 8px past it on every side: `muted`, `accent` on press, `rounded-lg`. It moves nothing.
- The image never moves, because it flies into the modal from where it is.
- Not chosen: more project images fanned out behind the cover (got in the way of the flight), a tray that is always there, text only on hover, flipping through the images with the pointer, a text index.

### Project modal (decided with a prototype)

- Text container left, looping vertical carousel in the middle, previews with one moving pill right. The previous and next items peek in by 48px.
- The card's image flies into the first carousel item: 500ms in, 350ms back, `cubic-bezier(0.32, 0.72, 0, 1)`. The rest enters in steps of `--duration-state`: text container, peeking items, controls. The page's blur and the text container leave with the card, everything else fades out in 200ms.
- "Read case study" is the only primary button. Buttons in a demo are `secondary`.
- Below 1280px the previews lose their titles. In portrait the media is on top (24px peek, arrows only) and the text is a sheet below.
- Not chosen: bottom drawer, horizontal carousel, numbered index.

## Open gaps in the code

- Off-scale spacing: 10px padding (default button).
- `CvItem` sets the letter spacing of the dates by hand (`tracking-[-1px]`), there is no token for it.
- `opengraph-image.tsx` keeps raw hex on purpose: its renderer cannot read CSS variables.
