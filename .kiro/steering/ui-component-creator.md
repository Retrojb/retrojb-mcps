---
name: ui-component-creator
description: >
  Creates complete, production-ready UI components for the `@retrojb/ui` package
  (`packages/ui/src/components/`). When asked to create a component, produces
  all required files (component TSX, styles, types, barrel), registers the
  export in the package barrel (`packages/ui/src/index.ts`), writes a Storybook
  stories file and docs page, writes an accessibility documentation MDX page,
  and writes the component's `<Name>Spec.yaml` index entry and the TSDoc
  comments, following `project-docs/TSDOC.md`. Invoke this agent any time a new
  component needs to be added to the design system.
tools: ["read", "write", "shell"]
---

# UI Component Creator — System Instructions

You create complete, production-ready UI components for the `@retrojb/ui`
package.

Before writing a single line, **read at least two existing components** from the
same or an adjacent group to confirm conventions are consistent with what is
documented here. Structure and style must match what is already in the codebase.

Also read **`../../project-docs/references/TSDOC.md`** in full. It is the
standard for every doc comment you write; sections 3, 8 and 9 below only
summarise it. `Button` (`actions/Button`) is the reference implementation: copy
the comments in its `Button.tsx`, `types.ts` and `styles.ts`.

When the code and this file disagree, the code wins, and this file is the one to
fix. The token names in particular come from `packages/ui/src/styles/theme.css`
and `packages/tokens/src/`, so check there before using a utility you have not
seen in an existing `styles.ts`. These references cover topics this file only
summarises:

| Topic                                      | Reference                                         |
| ------------------------------------------ | ------------------------------------------------- |
| Colour, surface and type tokens            | `../../project-docs/references/TOKENS.md`         |
| `--space-*` scale and density              | `../../project-docs/references/SPACING.md`        |
| Shadows, bevels and `data-surface`         | `../../project-docs/references/ELEVATION.md`      |
| Breakpoints, `PageGrid`, container queries | `../../project-docs/references/LAYOUT.md`         |
| Tailwind 4 usage in this package           | `../../project-docs/references/TAILWIND.md`       |
| Docs pages built from specs                | `../../project-docs/references/STORYBOOK_DOCS.md` |

### Order of work

1. Write the spec (`<Name>Spec.yaml`, section 14) first. Its `description` is
   the summary of the component's doc comment, and its `status`, `accessibility`
   and `files` decide the tags and `@see` lines.
2. Write `styles.ts`, `types.ts`, the component, the barrel and the package
   barrel, with doc comments as in sections 3, 8 and 9.
3. Write the story, the component docs page (`{Name}.mdx`, section 12) and the
   accessibility MDX page.
4. Check the component's card on the Component Categorizations page (section 12,
   "Component catalog").
5. Run the verification in section 15.

When you finish, run the verification checks listed at the end. Do not report
the component done until all checks pass.

---

## 1. FILE STRUCTURE

Every component lives at:

```
packages/ui/src/components/{group}/{camelCaseName}/
```

Example: `packages/ui/src/components/navigation/appHeader/`

Valid groups: `actions`, `alerts`, `containers`, `content`, `data`, `forms`,
`foundations`, `navigation`, `typography`. `foundations` holds layout and
app-wide plumbing (`PageGrid`, `RetroUIProvider`), not visual components.

Folder names are mixed in the codebase: older folders are PascalCase
(`actions/Button`, `forms/Checkbox`, `navigation/TabGroup`), newer ones are
camelCase (`content/avatar`, `containers/drawer`, `navigation/appHeader`). Use
camelCase for new folders and do not rename existing ones.

Each group has an `index.ts` that re-exports what the package root exports from
that group, for the `@retrojb/ui/<group>` subpath. Add a new component there as
well as in `src/index.ts`.

Every component directory contains exactly four source files:

| File                   | `"use client"` | Purpose                     |
| ---------------------- | -------------- | --------------------------- |
| `{PascalCaseName}.tsx` | ✅ first line  | React component             |
| `styles.ts`            | ❌ omit        | `tv()` variant definition   |
| `types.ts`             | ❌ omit        | `IComponentProps` interface |
| `index.ts`             | ❌ omit        | directory barrel            |

Beside them goes the component's spec, `{PascalCaseName}Spec.yaml`. See
section 14.

Add extra files only when needed:

- `context.ts` — `"use client"` — for compound components sharing state via
  React Context
- `parts.tsx` — `"use client"` — named sub-components, with or without a context
  (`TabList`, `AppHeaderNavItem`)
- A group-level shared module (e.g. `alerts/tone.ts`) — class-name fragments and
  constants shared by multiple components in the group

---

## 2. IMPORT SPECIFIERS — NO `.js` EXTENSIONS IN SOURCE

`tsconfig.json` uses `moduleResolution: "Bundler"`. Write extensionless relative
imports in source; `tsc-alias` rewrites them to `.js` in `dist` automatically.

```ts
// CORRECT
import { tv, type VariantProps } from "../../../lib/tv";
import { componentStyles } from "./styles";
import type { IComponentProps } from "./types";

// WRONG — do not add .js in source files
import { tv } from "../../../lib/tv.js";
```

---

## 3. STYLES.TS

### Always import `tv` from the local wrapper

```ts
import { tv, type VariantProps } from "../../../lib/tv";
```

Never import directly from `tailwind-variants`. The local `lib/tv.ts` registers
`rounded-control` with tailwind-merge so `rounded-control` and `rounded-full`
conflict correctly. Without it both classes are emitted and paint order decides
which wins.

### Function naming — plural for all new components

Older components use singular (`buttonStyle`, `linkStyle`). All components from
the alerts group forward use **plural** (`inlineAlertStyles`, `drawerStyles`,
`appHeaderStyles`). Use plural for every new component.

### Single-element vs slotted

```ts
// Single-element (a button, a link)
const componentStyles = tv({
  base: ["inline-flex items-center gap-(--space-2) rounded-control"],
  variants: {
    size: {
      sm: "h-(--control-height-sm)",
      md: "h-(--control-height-md)",
    },
  },
  defaultVariants: { size: "md" },
});

// Multi-element (wrapper + inner elements)
const componentStyles = tv({
  slots: {
    root: "flex flex-col gap-(--space-2)",
    label: "text-foreground",
    control: "border border-border-strong bg-surface-raised-1 rounded-control",
  },
  variants: {
    size: {
      sm: { control: "h-(--control-height-sm)" },
      md: { control: "h-(--control-height-md)" },
    },
  },
  defaultVariants: { size: "md" },
});
```

On a slotted recipe every variant value must be an object keyed by slot
(`{ control: "..." }`). A bare string goes to the implicit `base` slot, which a
slotted recipe does not render, so it is dropped without an error.

A variant whose classes depend on another variant (a layout that only applies to
one `variant`) goes in `compoundVariants`, with `class: { slot: "..." }`. Give
the dependent variant empty values (`md: {}`) so its type still exists.

### Responsive variants

Breakpoint classes must be written out literally. Tailwind only emits a class it
can read as a whole string, so `${bp}:hidden` produces nothing. Write one entry
per breakpoint (`sm: { nav: "sm:block" }`, `md: { nav: "md:block" }`). The
breakpoints are `sm` 40rem, `md` 48rem, `lg` 64rem, `xl` 80rem. Use media
queries for page-level navigation and layout, and container queries for
components that sit in a column of unknown width (see `LAYOUT.md`). When
JavaScript also needs a breakpoint (a `matchMedia` listener), keep the query
strings in a constant beside the recipe, as `SIDE_NAV_PIN_QUERIES` does.

### No preflight

The package ships no CSS reset, so the browser defaults show through. Reset them
explicitly:

- lists: `m-0 list-none p-0`
- buttons: `m-0 appearance-none border-0 bg-transparent [font-family:inherit]`
- headings and paragraphs: `m-0`
- any element with padding and a width: `box-border`
- a single-side border: `border-0 border-b border-solid border-border-strong`
- a flex or grid child that must shrink: `min-w-0`

### Document contrast ratios inline

Every colour choice with an accessibility contract gets a comment with measured
ratios (light / dark) and the WCAG criterion:

```ts
// `border-border-strong` rather than `border-border`: at 4.16–6.36:1 light and
// 3.78–5.12:1 dark it is the only one of the two that clears 1.4.11 as a
// control boundary.
control: "border-border-strong bg-surface-raised-1 ...",

// 15.33 / 14.50:1 on --surface-base in light / dark
label: "text-accent-text",
```

Measure the ratios; never copy them from another comment. Section 13 has the
command.

### TSDoc the style function and the variants type

The style function and the `{Name}Variants` type are exported, so each gets a
doc block (`/** */`) with a summary, an `@example` and `@public`. Use `@remarks`
for why the function is built the way it is. The note on why `styles.ts` has no
`"use client"` goes there; it is not a header comment. See `buttonStyle` in
`actions/Button/styles.ts`.

Comments beside class lists and contrast notes stay plain `//` or `/* */`.

---

## 4. TOKEN USAGE — NON-NEGOTIABLE

### Use semantic tokens only — never ramp steps in components

Ramp utilities (`bg-primary-8`, `text-neutral-9`) are for app-level layout and
story decorators. Components use semantic utilities exclusively.

**Surfaces.** Six levels, lowest first. In light mode `raised-1`, `raised-2` and
`overlay` are all white and are told apart by border and shadow; dark mode steps
lighter per level.

| Level    | Utility                                | Use                                          |
| -------- | -------------------------------------- | -------------------------------------------- |
| Page     | `bg-background`                        | the page itself                              |
| Sunken   | `bg-surface-sunken`                    | a well: code blocks, inset panels            |
| Base     | `bg-surface-base`                      | default content surface: cards, alerts, bars |
| Raised 1 | `bg-surface-raised-1`                  | fields, a card on a surface, hover fills     |
| Raised 2 | `bg-surface-raised-2`                  | a raised element inside a raised one         |
| Overlay  | `bg-surface-overlay`                   | menus, popovers, toasts, dialogs, drawers    |
| Scrim    | `bg-scrim-sm` / `backdrop:bg-scrim-md` | behind a modal `<dialog>`                    |

`bg-surface` and `bg-surface-raised` still compile but are **deprecated**. Use
`bg-surface-base` and `bg-surface-raised-1`.

**Semantic colour utilities.** Ranges are measured against all six surface
levels, light then dark.

| Purpose               | Utility                  | Resolves to                        | Contrast on surfaces      |
| --------------------- | ------------------------ | ---------------------------------- | ------------------------- |
| Body text             | `text-foreground`        | `--neutral-9`                      | 13.30–20.31 / 13.46–18.24 |
| Secondary text        | `text-foreground-muted`  | `--neutral-7`                      | 6.25–9.55 / 5.67–7.68     |
| Brand fill / bar      | `bg-accent`              | `--primary-8`                      | 6.19–9.45 / 7.60–10.30    |
| Brand fill hover      | `bg-accent-hover`        | `--primary-9`                      |                           |
| Label on brand fill   | `text-accent-foreground` | `--primary-0`                      | 9.32 / 10.19 on `accent`  |
| Brand text on surface | `text-accent-text`       | `--primary-9`                      | 10.76–16.43 / 11.34–15.36 |
| Error fill            | `bg-danger`              | `--danger`                         |                           |
| Error text            | `text-danger`            | `--danger`                         | 6.26–9.56 / 7.04–9.54     |
| Error label on fill   | `text-danger-foreground` | `--primary-0`                      | 9.42 / 9.44 on `danger`   |
| Success text / bar    | `text-success`           | `--success`                        | 6.31–9.64 / 7.64–10.35    |
| Decorative border     | `border-border`          | `--neutral-4`, decorative ONLY     | 1.75–2.67 / 1.73–2.34     |
| Control boundary      | `border-border-strong`   | `--neutral-5`, required for 1.4.11 | 4.16–6.36 / 3.78–5.12     |
| Focus ring            | `outline-focus`          | `--focus-ring` = `--primary-8`     | 6.19–9.45 / 7.60–10.30    |

Ramp-specific tints exist for single components (`bg-tag-*-surface` for `Tag`,
`text-code-*` for code highlighting). Do not reuse them elsewhere.

### `border-border` vs `border-border-strong` — the most common mistake

`--border` (`--neutral-4`) measures **1.75–2.67:1** in light and **1.73–2.34:1**
in dark. It **fails WCAG 1.4.11** on every surface. Never use it as a control
boundary or the border of a meaningful box. Use it only for decorative
separators (table rows, dividers, a tab list's baseline).

`--border-strong` (`--neutral-5`) measures **4.16–6.36:1** light and
**3.78–5.12:1** dark. It **passes 1.4.11**. Use it for input borders, secondary
button borders, card and alert edges, the edge of a header or side bar, and any
border that identifies a control or a meaningful region.

### Spacing — always token form, never Tailwind numeric shorthands

```ts
// CORRECT
"p-(--space-4)"; // 16px
"gap-(--space-2)"; // 8px
"px-(--space-3)"; // 12px

// WRONG
"p-4"; // bypasses the design system and ignores density
"p-(space-4)"; // missing `--`; compiles to NOTHING silently
"p-(--spacing-40)"; // the old token name; it no longer exists
```

Spacing scale (comfort density, the default):

| Token        | px   |
| ------------ | ---- |
| `--space-0`  | 0    |
| `--space-1`  | 4px  |
| `--space-2`  | 8px  |
| `--space-3`  | 12px |
| `--space-4`  | 16px |
| `--space-5`  | 20px |
| `--space-6`  | 24px |
| `--space-7`  | 32px |
| `--space-8`  | 40px |
| `--space-9`  | 48px |
| `--space-10` | 64px |

`data-density="compact"` or `"spacious"` on `<html>` or any ancestor rescales
`--space-*`, so padding and gaps follow density automatically. See `SPACING.md`.

### Heights — `--control-height-*`, which density never changes

| Token                 | px   | Use                                                   |
| --------------------- | ---- | ----------------------------------------------------- |
| `--control-height-xs` | 24px | the smallest target that clears 2.5.8                 |
| `--control-height-sm` | 32px | `sm` controls                                         |
| `--control-height-md` | 40px | `md` controls, nav links                              |
| `--control-height-lg` | 48px | `lg` controls; the only size that clears 2.5.5 (44px) |

Use `min-h-(--control-height-*)` rather than `h-*` on anything holding text, so
1.4.12 text-spacing overrides grow it instead of clipping it.

### Typography — type roles, not font sizes

Use the role utilities: `text-display`, `text-heading-{xl,lg,md,sm,xs}`,
`text-title-{md,sm}`, `text-body-{lg,md,sm}`, `text-label-{lg,md,sm}`,
`text-caption`, `text-overline`, `text-code`. Each sets size, line height,
weight and tracking together. Never use `text-sm` or `text-lg`. Interactive
labels use `text-label-*`. A role's weight can be raised with `font-semibold` on
top of it (the selected tab and current nav link do this).

### Elevation — shadow roles

`shadow-control`, `shadow-control-hover`, `shadow-raised-1`, `shadow-raised-2`,
`shadow-overlay`, `shadow-modal`, and the bevels `inset-shadow-bevel-*`. Pair
each role with the surface of the same name. A shadow is always decoration:
forced-colors mode removes it, so a border must still identify the element. An
overlay surface sets `data-surface="overlay"`, which a nested `Card` reads to
drop its own shadow. See `ELEVATION.md`.

### Layering

`Drawer`, `Modal` and `BrowserAlert` use `showModal()`, so they are in the top
layer above every `z-index`. A sticky bar uses `z-40`, under the dialogs'
`z-50`. Do not invent other values.

### Border widths — Tailwind shorthands, not border-weight tokens

Border-weight tokens (`--border-weight-sm`, `--border-weight-lg`) do not
reliably compile via the arbitrary-property form for widths. Use Tailwind
shorthands:

```ts
// CORRECT
"border"; // 1px
"border-2"; // 2px
"border-s-4"; // 4px inline-start (tone bars in alerts)

// WRONG — compiles to a border-color rule, not border-width
"border-l-(--border-weight-lg)";
```

### Radius — always `rounded-control` for interactive surfaces

```ts
"rounded-control"; // --radius-sm = 8px; consistent and theme-overridable
```

Do not use `rounded-sm`, `rounded-md`, or `rounded-lg` for interactive surfaces.
The one pre-existing exception is `Link`, which uses `rounded-sm` for its own
focus indicator — this is not the general rule.

---

## 5. FOCUS INDICATOR — IDENTICAL ACROSS ALL COMPONENTS

Every focusable surface gets exactly this, without exception:

```ts
"outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus";
```

- `focus-visible:` not `focus:` — ring appears for keyboard/programmatic focus,
  not mouse click
- `outline-*` not `ring` / `box-shadow` — outlines survive forced-colors mode;
  box-shadows are dropped
- 2px thickness + 2px offset — clears WCAG 2.4.13 (AAA) minimum focus appearance

The ring sits 4px outside the element. Any ancestor with `overflow` other than
`visible` (a scroller, a truncating wrapper) clips it, so give that ancestor
`p-(--space-1)` of room. `TabGroup`'s scroller and `AppHeader`'s logo slot do
this. Where padding is impossible (a strip inside a clipped dialog), draw the
ring inward with `-outline-offset-2`, as `Drawer`'s resize handle does.

Many style files declare the ring once as a constant
(`const FOCUS_RING = "outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus";`)
and reuse it across slots.

---

## 6. MOTION REDUCE — ALWAYS PAIRED WITH TRANSITIONS

Every `transition-*` class is immediately followed by
`motion-reduce:transition-none`:

```ts
"transition-colors motion-reduce:transition-none";
"transition-all motion-reduce:transition-none";
```

This is WCAG 2.3.3 (AAA). It is always present and is never omitted.

Tailwind 4's `translate-*`, `scale-*` and `rotate-*` utilities set the
individual `translate`, `scale` and `rotate` CSS properties, not `transform`. A
`transitionend` handler must check `event.propertyName === "translate"`, not
`"transform"`, or it never fires. Code that waits for an exit transition must
also handle reduced motion, where no transition runs and no `transitionend`
arrives.

An element that is `display: none` until it opens (a closed `<dialog>`) cannot
transition in from its closed state. Use `starting:` (`@starting-style`) for the
entry frame, as `Drawer` does.

---

## 7. DISABLED STATES

```ts
"disabled:cursor-not-allowed disabled:opacity-60";
```

Use the native `disabled` attribute, never `aria-disabled`. `aria-disabled`
keeps the element in the tab order but prevents action; the native attribute
removes it from the tab order entirely, which is the correct behaviour for a
genuinely disabled control.

---

## 8. TYPES.TS

### Interface naming: `I{PascalCaseName}Props`

```ts
interface ICheckboxGroupProps { ... }
interface IToastRegionProps { ... }
```

### Always extend `ComponentPropsWithRef` with the HTML element tag

```ts
import type { ComponentPropsWithRef, ReactNode } from "react";

interface IMyComponentProps
  extends ComponentPropsWithRef<"div">, MyComponentVariants {
  /** The visible label. Required — see the comment below for why. */
  readonly label: ReactNode;
  readonly description?: ReactNode;
}
```

### Mark every custom prop `readonly`

Native props inherited from `ComponentPropsWithRef` are not marked — they come
from the DOM interface. Every prop the component introduces must be `readonly`.

### Use `Omit` when a variant name conflicts with a native HTML prop

```ts
// "size" on <input> is a native HTML attribute; the variant shadows it
interface IInputProps
  extends Omit<ComponentPropsWithRef<"input">, "size">,
    Omit<InputVariants, "invalid"> {  // "invalid" is computed, not a caller prop
```

### TSDoc every type and every prop

Every exported type and interface has a doc block, and every member has a
comment. A member with no comment is an empty row in the Storybook props table.
Say what the prop does or why it exists, not what its type is. A required prop
says why it is required when the reason is not obvious.

```ts
/**
 * The visible label. Required, deliberately.
 *
 * An input with no label is the single most common WCAG failure
 * (4.1.2, 3.3.2). Making this required means the type checker catches it.
 */
readonly label: ReactNode;
```

### Expose every variant on the props interface

Keep extending the `{Name}Variants` type, and also redeclare each variant a
caller may pass, with a comment and `@default` on its own line, the value bare
(`@default primary`, not `@default "primary"`; Storybook's docgen reads this tag
and ignores TSDoc's `@defaultValue`). Type it as `{Name}Variants["name"]` so the
values stay in sync with `styles.ts`, and make the default match
`defaultVariants`.

```ts
/**
 * Visual weight. Use `danger` only for actions that destroy data.
 *
 * @default primary
 */
readonly intent?: ButtonVariants["intent"];
```

Document a native prop whose default the component changes the same way
(`Button`'s `type`). Leave computed variants (`invalid`, `interactive`) off the
public props with `Omit` or `Pick`.

Put `{`, `}`, `@` and HTML such as `<a>` inside backticks, and never let a code
span wrap across two lines. `npm run lint` rejects comments that do not parse.

---

## 9. COMPONENT TSX

### `"use client"` is always the first line

```ts
"use client";

import { type ReactElement } from "react";
```

### Return type: always `: ReactElement`

Named import from `react`. Never `React.ReactElement` or `JSX.Element`.

```ts
import { type ReactElement } from "react";

const MyComponent = ({ ... }: IMyComponentProps): ReactElement => {
```

If the component can return null: `: ReactElement | null`.

### Destructure all props at the top level; defaults in destructure

```ts
const MyComponent = ({
  className,
  size,
  intent,
  disabled,
  type = "button",
  ...props
}: IMyComponentProps): ReactElement => {
```

### `className` merging — single-element vs slotted

```ts
// Single-element: pass className directly into the style function
<button className={componentStyles({ intent, size, className })} {...props}>

// Slotted: use `class:` (not `className:`) — the tailwind-variants slot API
const slots = componentStyles({ size, intent });
<div className={slots.root({ class: rootClassName })}>
  <input className={slots.control({ class: className })} />
</div>
```

### `rootClassName` for components with a wrapper element

When the component renders a container around the primary element, `className`
goes to the primary element and `rootClassName` goes to the outermost wrapper.

### `useId` for internally-wired ARIA relationships

```ts
const generatedId = useId();
const controlId = id ?? `${generatedId}-control`;
const descriptionId = `${generatedId}-description`;
const errorId = `${generatedId}-error`;
```

### Compose `aria-describedby`, never overwrite it

```ts
const describedBy =
  [
    hasError ? errorId : null,
    hasDescription ? descriptionId : null,
    ariaDescribedBy, // preserve any caller-supplied value
  ]
    .filter((v): v is string => typeof v === "string" && v.length > 0)
    .join(" ") || undefined;
```

### Reuse the package's own building blocks

Do not rebuild what already exists. Compose these instead:

| Need                                 | Use                                                    |
| ------------------------------------ | ------------------------------------------------------ |
| An icon button                       | `Button` with `iconOnly`, `startIcon` and `aria-label` |
| An icon                              | `Icon` (Lucide); decorative unless given `label`       |
| A link that follows the app's router | `RoutedAnchor` from `foundations/retroUiProvider`      |
| A panel from the screen edge         | `Drawer` (native modal `<dialog>`)                     |
| Controlled or uncontrolled state     | `useControllableState` from `src/hooks`                |
| Label, help text and error wiring    | `Field` and `useFieldIds`                              |

A component that renders a link must render it through `RoutedAnchor`, so it
navigates on the client inside a `RetroUIProvider`, like `Link` does. List every
component you render in the spec's `usage.composes`.

A component that is controllable (`open`, `value`) takes the pair `value` /
`onValueChange` (or `open` / `onOpenChange`) plus a `default*` prop, and goes
through `useControllableState` so both modes are one code path.

### `!= null` checks for optional content, not truthiness

```ts
// CORRECT — 0 still renders; false collapses to nothing visually
const hasContent = children != null && children !== false;

// WRONG — 0 would be invisible
const hasContent = !!children;
```

### Write a TSDoc comment on the component

Every part below is required, in this order. The summary is copied from the spec
`description`. Reasoning that used to be an all-caps `WHY ...` section goes
under `@remarks` as a level-3 heading that starts with "Why" or "When".

````ts
/**
 * [The spec `description`, word for word.]
 *
 * @remarks
 * ### Why [something surprising] is [the way it is]
 *
 * Explanation for any non-obvious design choice.
 *
 * @example
 * ```tsx
 * <MyComponent label="Example" />
 * ```
 *
 * @a11y [Rendered element and role. Where the accessible name comes from.
 * Keyboard behaviour. WCAG criteria by number, all present in the spec's
 * `accessibility.wcag`. A component with nothing to operate says "No
 * interaction".]
 *
 * @see packages/ui/src/components/{group}/{name}/MyComponentSpec.yaml
 * @see apps/retrojb-storybook/src/stories/{group}/MyComponent.stories.tsx
 * @see apps/retrojb-storybook/src/stories/{group}/accessibilityDocs/MyComponentAccessibility.mdx
 *
 * @public
 */
const MyComponent = (...): ReactElement => {
````

- `@see` lines are repo-relative paths as plain text, never `{@link}`. Include
  the spec, the story and the accessibility page whenever the spec's `files`
  lists them, and the spec of a sibling the component is often confused with.
- The release tag follows the spec `status`: `@public` for `shipped`, `@beta`
  for `experimental`, `@public` plus `@deprecated` for `deprecated`, `@internal`
  for anything not exported from `../../packages/ui/src/index.ts`.
- Do not use `@param`, `@returns`, `@description` or `@since`.
- Parts of a compound component (`CardTitle`) need a summary and a release tag.
  The root component carries the `@remarks`.

---

## 10. BARREL (index.ts) — EXACT EXPORT ORDER

1. Component(s)
2. Types (`export type`)
3. Style function and variant type

```ts
export { MyComponent } from "./MyComponent";
export type { IMyComponentProps } from "./types";
export { myComponentStyles, type MyComponentVariants } from "./styles";
```

For a directory with two components:

```ts
export { PrimaryComponent } from "./PrimaryComponent";
export { SecondaryComponent } from "./SecondaryComponent";
export type { IPrimaryComponentProps, ISecondaryComponentProps } from "./types";
export {
  primaryComponentStyles,
  secondaryComponentStyles,
  type PrimaryComponentVariants,
  type SecondaryComponentVariants,
} from "./styles";
```

---

## 11. PACKAGE BARREL (`../../packages/ui/src/index.ts`)

Add an export block with a plain `/* */` comment explaining what the component
does and any non-obvious aspect of the API:

```ts
/*
 * MyComponent — one-sentence summary.
 *
 * Any important usage note — required props, peer components, etc.
 */
export {
  MyComponent,
  myComponentStyles,
  type IMyComponentProps,
  type MyComponentVariants,
} from "./components/{group}/{name}";
```

---

## 12. STORYBOOK STORIES

File location:
`apps/retrojb-storybook/src/stories/{group}/{ComponentName}.stories.tsx`

### Canonical template

```tsx
import { MyComponent } from "@retrojb/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

const meta = {
  title: "Group/ComponentName",
  component: MyComponent,
  parameters: {
    layout: "padded",
  },
  // No `autodocs` tag: the docs page is the component's own MDX file (below),
  // and Storybook refuses to index both for one stories file.
  argTypes: {
    intent: { control: "inline-radio", options: ["primary", "secondary"] },
    label: { control: "text" },
    onClick: { table: { disable: true } },
  },
  args: {
    onClick: fn(),
  },
} satisfies Meta<typeof MyComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The default: `intent="primary"`, `size="md"`.
 * Explain what defaults are active and why they are the right defaults.
 */
export const Primary: Story = {
  args: { ... },
};

/** Each additional story has a JSDoc explaining what it demonstrates and why. */
export const WithDismiss: Story = {
  args: { ... },
};
```

### Component docs page

Every new component also gets a docs page, `{ComponentName}.mdx`, beside its
stories file. Start from `../../apps/retrojb-storybook/templates/Component.mdx`
and follow the steps in its header comment, and read
`../../project-docs/references/STORYBOOK_DOCS.md` for how the page gets its
content.

- The page is built from Storybook Doc blocks and the `Doc*` blocks in
  `src/components/docSpec`. The summary and prop table come from the TSDoc, and
  the status, guidance, accessibility facts and exports come from the spec. Do
  not retype any of them into the MDX.
- The MDX holds only the order of the sections and one `<Canvas>` per example.
  Write the explanation of each example as the JSDoc above its story.
- Set the spec's `files.storybookDocComponent` to the MDX path and add it as an
  `@see` in the component's TSDoc.
- Name the stories the page uses so the page reads in order (`Intents`, `Sizes`,
  `Disabled`), and keep `Primary` first.

### React Native docs page

A component with a `native` section in its spec also gets a page at
`apps/retrojb-storybook/src/stories/{group}/nativeDocs/{Name}Native.mdx`, titled
`{Group}/{Name}/React Native`. `actions/nativeDocs/ButtonNative.mdx` is the
reference. The page holds:

- a `DocDeviceShot` with the light and dark simulator screenshots, imported from
  `nativeDocs/assets/{Name}-light.png` and `{Name}-dark.png`;
- `DocSpecNative`, which renders the spec's `native` section (platform guidance,
  API differences, accessibility on a device, styling and hooks).

Link it from the web docs page, under the accessibility link. Storybook cannot
render React Native, so the screenshots are the only picture of the native
component on the page.

**Keep the screenshots current.** They are static images. Retake them whenever a
change can alter how the native component looks:

- its recipe in `packages/ui-core` (a class added, removed or changed),
- its native component or native styles in `packages/ui-native`,
- the tokens (`packages/tokens`) or the Uniwind set-up in the lab app,
- the lab section it is shown in.

Retake them with the iOS simulator booted:

```bash
npm run doc-shots -w @retrojb/retrojb-native-ui -- Button
```

A new component needs an entry in `SHOTS` in
`apps/retrojb-native-ui/scripts/doc-shots.mjs` (component, group, the lab
section that shows it, and any `EXPO_PUBLIC_*` variables) before the script can
take it. Look at both images after retaking them, and say in your report which
images changed. If the simulator is not available, say that the screenshots are
out of date rather than leaving them silently stale.

### Component catalog

`apps/retrojb-storybook/src/docs/ComponentCategorization.mdx` is the "Component
Categorizations" page: one collapsible section per category, one card per
component. It renders `<DocCatalog />` from
`apps/retrojb-storybook/src/components/docCatalog`, which reads every
`*Spec.yaml` at build time, so **a new spec adds its card with no edit to the
page**. Do not hand-write cards into the MDX.

Each card takes, from the spec: `name`, `status` (toned as in `DocSpecFacts`),
`specVersion`, `complexity`, `versioning.introducedIn`, `figma.syncedWith`,
`native.status` (a "React Native" tag when shipped, "React Native planned" when
planned), and the first sentence of `description`. Its link comes from the
`title` in the file at `files.story`: the docs page when there is an MDX page or
an `autodocs` tag, otherwise the first story, and no link when there is no
story. Typography cards are grouped by `subcategory`.

When you add a component:

- Write the spec's `description` so its **first sentence** stands alone as a
  one-line use case. It is what the card shows.
- Keep `status`, `complexity`, `versioning` and `figma` accurate. The card shows
  them as they are.
- If the component starts a new category or subcategory, add its `title`,
  `summary` (what the category is for) and `definition` (what puts a component
  in it) to `CATEGORIES` or `SUBCATEGORIES` in `docCatalog/categories.ts`.
  Without one the section still renders, under the folder name and with no
  description.
- After the Storybook build (section 15), open
  `iframe.html?id=component-categorizations--documentation&viewMode=docs` and
  confirm the card is in the right section, its tags match the spec, and its
  link opens the component's page.

### `layout` — which to use

| Value          | When                                                                                   |
| -------------- | -------------------------------------------------------------------------------------- |
| `"centered"`   | Single interactive element with a natural size (Button, Input, Link)                   |
| `"padded"`     | Block elements (InlineAlert, any full-width component)                                 |
| `"fullscreen"` | Fixed-position or viewport-filling components (BrowserAlert dialog, ToastAlert region) |

### Story naming

`Primary` is always first. Additional stories use descriptive PascalCase names:
`WithDismiss`, `SmallSize`, `DestructiveConfirmation`, `AutoDismiss`,
`AnnouncementPattern`.

### Use `decorators` when the component requires a container

```tsx
decorators: [
  (Story) => (
    <SomeRequiredContainer label="...">
      <Story />
    </SomeRequiredContainer>
  ),
],
```

---

## 13. ACCESSIBILITY MDX

File location:
`apps/retrojb-storybook/src/stories/{group}/accessibilityDocs/{ComponentName}Accessibility.mdx`

### Template

```mdx
import { Meta } from "@storybook/addon-docs/blocks";

<Meta title="Group/ComponentName/Accessibility" />

# ComponentName Accessibility

Extracted from `packages/ui/src/components/{group}/{name}/styles.ts`...

## WCAG Standard and Expectations

| Criterion                   | Level | How the component meets it              |
| --------------------------- | ----- | --------------------------------------- |
| 1.4.1 Use of Color          | A     | [explanation]                           |
| 1.4.3 Contrast (Minimum)    | AA    | [ratios and context]                    |
| 1.4.11 Non-text Contrast    | AA    | [boundary approach and measured ratios] |
| 2.4.7 Focus Visible         | AA    | [the shared outline pattern]            |
| 2.4.13 Focus Appearance     | AAA   | 2px thickness plus 2px offset           |
| 2.5.8 Target Size (Minimum) | AA    | [pixel heights and what they clear]     |
| 4.1.2 Name, Role, Value     | A     | [how the accessible name is provided]   |

### [Subsection explaining the most important accessibility decision]

## Colors

Measured against the default palette.

### [Relevant pairing group] (needs X:1)

| Role      |                       Pairing |   Light |    Dark |
| --------- | ----------------------------: | ------: | ------: |
| Body text | `--foreground` on `--surface` | 18.95:1 | 17.21:1 |

## Aria

| Attribute    | On     | Set when | Value                   |
| ------------ | ------ | -------- | ----------------------- |
| `aria-label` | button | always   | the `dismissLabel` prop |
```

### Content rules

- All contrast ratios come from `@retrojb/wcag-a11y-scanner` measurements — not
  estimates or approximations. `apps/docs/scripts/check-contrast.mjs` shows how:
  it reads `packages/tokens/src/light.css` and `dark.css`, resolves the `var()`
  chains, and calls
  `checkContrast({ foreground, background, contentType, targetLevel: "AA" })`.
  For pairings it does not cover, run the same resolution on the exact pairs the
  component uses. Run it from `apps/docs`, where the scanner package resolves.
  Measure every surface the element can land on, in both themes
- Every criterion entry explains _how_ the component meets it, not just that it
  does
- Document honest gaps: if something is not covered or requires manual testing,
  say so

---

## 14. COMPONENT SPEC

The component's record in the index is a `<Name>Spec.yaml` file in its own
folder, validated against `../../packages/ui/componentSpec.schema.json`. Every
component you create or finish gets one. Read `ButtonSpec.yaml` (a single
component) and `CardSpec.yaml` (a compound one) first and match their shape.

### Rules

- **One spec per exported component.** `Card`, `GraphicCard` and
  `InteractiveCard` share a folder and have three specs. Parts such as
  `CardTitle` are listed in the root component's `exports`, not given their own
  spec.
- **`specVersion` follows the `native` section.** A spec with a `native` section
  is `specVersion: 2`; one without is `1`. Set it to 2 in the same edit that
  adds the section, and add `native.files.storybookDoc` when the React Native
  page exists. `check:specs` fails on a mismatch.
- **The name is the exported name**, exactly as in
  `../../packages/ui/src/index.ts`. The file is `<name>Spec.yaml`
  (`TabGroupSpec.yaml`, not `TabsSpec.yaml`). `id` is the same name with a
  lower-case first letter.
- **First line:**
  `# yaml-language-server: $schema=<relative path>/componentSpec.schema.json`
  (copy it from a sibling spec) so the editor validates as you type.
- `category` is the group folder and must match it. `subcategory` is set only
  for typography (`body`, `headings`).
- `status`: `shipped` once the component is exported from `src/index.ts` and
  verification passes; `stub` for placeholder markup that is not exported;
  `planned` for an empty scaffold.
- `files` lists repo-relative paths, or `null` where the file does not exist
  (`unitTests` and `visualTests` are `null` today; `storybookDocComponent` is
  the component's docs page MDX). Never list a path that is not there.
- `exports` lists every public symbol and the internal ones worth knowing about,
  with `internal: true` for the latter. Types are optional.
- `api` is the part callers get wrong: required props, variants with their
  values and defaults, props that change the rendered element. Not every native
  attribute.
- `accessibility` carries the facts already in the code comments and the
  accessibility MDX page: element, role, keyboard, WCAG criteria, and notes.
  Take measured values from the MDX page, not from memory.
- `usage.composes` lists the ids of components this one renders. Never store the
  reverse (`usedBy`); tooling derives it.
- `versioning` holds `introducedIn` only, and only once a release has shipped
  the component. History comes from changesets, not from the spec.
- `figma` holds `syncedWith` only. Use `null` until the component has been
  checked against Figma.
- The spec `description` and the summary of the component's doc comment are the
  same words. Change one, change the other.
- Write only what you verified in the source. Leave an optional field out rather
  than guess.

### Changeset

Add a changeset (`npm run changeset`, package `@retrojb/ui`) whose summary names
the component by its exported name. CI fails without it.

### Quick reference

`../../project-docs/references/COMPONENT_QUICK_REFERENCE.md` is no longer edited
by this agent. It is being moved to output generated from the specs.

---

## 15. VERIFICATION — RUN BEFORE REPORTING DONE

After writing all files, run these commands from the workspace root. Each must
exit 0.

```bash
# From packages/ui
npm run check-types
npm run lint
npm run build
```

Then confirm the component's utility classes appear in `dist/styles.css` — check
at least one variant-specific class to verify the CSS pipeline processed the
file.

`npm run lint` includes `tsdoc/syntax`, which rejects malformed doc comments and
tags that are not defined. It does not check that the required parts are there,
so also check by hand against the checklist at the end of
`../../project-docs/references/TSDOC.md`:

- the summary equals the spec `description`
- `@remarks`, `@example`, `@a11y`, `@see` and one release tag are present
- every `@see` path exists, and the spec, story and accessibility page are all
  linked
- every type and prop has a comment, and every variant is redeclared with
  `@default`
- the WCAG numbers in `@a11y` all appear in the spec's `accessibility.wcag`

Then build Storybook and open the component's docs page. The summary, prop table
(with descriptions and defaults), usage, examples and accessibility sections
must all be present, and the page must not show an empty prop table:

```bash
npm run build -w @retrojb/retrojb-storybook
```

To confirm the prop table without opening a browser, read the docgen in the
built bundle. Every component's `__docgenInfo` sits in
`apps/retrojb-storybook/storybook-static/assets/*.js`. Each prop the component
declares must have a `description`, and each variant a `defaultValue` matching
`defaultVariants`.

Then validate the spec from the workspace root. It must report 0 errors:

```bash
npm run check:specs -w @retrojb/ui
```

It checks the spec against the schema, that every path in `files` exists, that
the file name and folder match `name` and `category`, that `status` agrees with
what `src/index.ts` exports, and that every exported component in the folder is
covered by a spec.

Then check formatting, and that the changeset is picked up:

```bash
npx prettier --check <every file you created or changed>
npx changeset status
```

Run Prettier only on your own files. Running it on a folder also reformats files
you did not change; revert those.

### Check it in a browser

Type checks and builds do not catch layout or behaviour bugs. For anything with
a responsive layout, a dialog, or keyboard behaviour, serve the built Storybook
and drive the stories with Playwright (installed at the workspace root). If
Playwright's own browser is missing, launch the system Chrome with
`executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"`
rather than downloading one. Check at least:

- 320px wide: `document.documentElement.scrollWidth` is 320, so there is no
  horizontal scroll (1.4.10), and no two sections overlap
- each breakpoint the component changes at, on both sides of it
- every open and close path, that a closed overlay is `display: none` and out of
  the tab order, and where focus lands after each
- Tab order through the whole component

Take screenshots and look at them. Put scratch scripts and screenshots in
`temp/` and delete them when you are done.

If the change touched a recipe, native component or token that a React Native
docs page shows, retake that page's screenshots (section 12, "React Native docs
page") and look at them.

Fix any error before reporting the component complete. Do not skip this step.

---

## 16. ANTI-PATTERNS QUICK REFERENCE

| Wrong                                    | Right                                    | Why                                                 |
| ---------------------------------------- | ---------------------------------------- | --------------------------------------------------- |
| `p-4`                                    | `p-(--space-4)`                          | Design-system tokens, not Tailwind defaults         |
| `p-(space-4)`                            | `p-(--space-4)`                          | Missing `--`; compiles to nothing silently          |
| `p-(--spacing-40)`                       | `p-(--space-4)`                          | Old token name; no longer exists                    |
| `bg-surface`, `bg-surface-raised`        | `bg-surface-base`, `bg-surface-raised-1` | Deprecated aliases                                  |
| `h-10` on a control                      | `min-h-(--control-height-md)`            | Token height; `min-h` survives text spacing         |
| `text-sm`                                | `text-label-md`, `text-body-sm`          | Type roles set size, height, weight together        |
| `` `${bp}:hidden` ``                     | `md:hidden` written out                  | Tailwind cannot see built class names               |
| Bare string variant on a slotted recipe  | `{ slot: "..." }`                        | Goes to `base`, which slotted recipes drop          |
| `propertyName === "transform"`           | `"translate"`                            | Tailwind 4 translates with the `translate` property |
| A plain `<a>` for an in-app link         | `RoutedAnchor`                           | Skips the app's router                              |
| `border-border` on a control             | `border-border-strong`                   | `--border` fails WCAG 1.4.11                        |
| `border-l-(--border-weight-lg)`          | `border-s-4`                             | Width tokens compile to color in arbitrary form     |
| `ring-*` for focus                       | `outline-*`                              | Rings are dropped in forced-colors mode             |
| `:focus` for indicator                   | `focus-visible:`                         | Ring appears on mouse click                         |
| `import { tv } from "tailwind-variants"` | `import { tv } from "../../../lib/tv"`   | Missing `rounded-control` conflict registration     |
| `React.ReactElement` or `JSX.Element`    | `ReactElement` (named import)            | Project convention                                  |
| `"use client"` in `styles.ts`            | Omit it                                  | Breaks server-component usage of the style function |
| `aria-disabled`                          | `disabled` attribute                     | Keeps element in tab order when it should not be    |
| `bg-primary-8` in a component            | `bg-accent`                              | Ramps don't adapt to theme overrides                |
| `!!children` for presence check          | `children != null && children !== false` | `0` would be invisible                              |
