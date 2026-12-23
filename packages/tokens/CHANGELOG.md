# @retrojb/tokens

## 0.6.0

No changes in this release.

## 0.5.0

No changes in this release.

## 0.4.0

### Minor Changes

- 4a3fda1: Add `Banner`, `Slider` and `PresenceIndicator`.

  `Banner` is a full-width site notice with a heading and body text. Below the
  `md` breakpoint the body collapses under the heading, which opens it like an
  accordion. It is sticky by default, sits above a sticky `AppHeader` (which now
  pins at `--retrojb-banner-height`), has a close button (`open` /
  `onOpenChange`), defaults to `tone="info"`, and with `live` announces itself
  when it appears.

  `Slider` picks one value, or a `[low, high]` range with `range`. Drag a thumb,
  press the track, or use the keyboard; `formatValue` sets the readout and
  `aria-valuetext`, such as degrees for a 0-360 rotation.

  `PresenceIndicator` shows `online` (green), `offline` (red) or `viewing`
  (blue) as a dot with a required label.

  Tokens: `--information` is now #05496a light and #4abbe9 dark, so it clears
  4.5:1 on every surface, and `@retrojb/ui` exposes it as the `information`
  colour (`bg-information`, `text-information`).

## 0.3.0

### Minor Changes

- 40217e6: Add `FileUpload` (with `FileUrlInput`), `KeyInfo` (with
  `KeyInfoList`), `Skeleton` (with `SkeletonGroup`), `DropdownMenu` and `Menu`
  (with `MenuItem`, `MenuCheckboxItem`, `MenuRadioGroup`, `MenuRadioItem`,
  `MenuGroup` and `MenuSeparator`).

  `Input` takes `textArea` to render a `<textarea>` that starts at three lines
  and grows with its text, with `rows` and `maxRows`. Both modes show a
  character count with `maxLength` or `showCount`. `IInputProps` is now a union
  of `IInputFieldProps` and `ITextAreaProps`.

  `@retrojb/tokens` adds `--caution` (`#5c3500` light, `#e8b960` dark), checked
  for 4.5:1 on every surface, and `@retrojb/ui` exposes it as `bg-caution` and
  `text-caution`.

## 0.2.0

### Minor Changes

- 1479ef7: BREAKING: the radius tokens are renamed from `--radius-*` to
  `--border-radius-*` (`--border-radius-none`, `-xs`, `-sm`, `-md`, `-lg`,
  `-circle`), so they no longer share names with Tailwind's own `--radius-xs` to
  `--radius-lg`. The shared names made the result depend on stylesheet order: in
  an app with its own Tailwind build, Tailwind's values won and radii rendered
  at half size.

  `@retrojb/ui`'s `theme.css` now maps Tailwind's `--radius-xs` to `--radius-lg`
  onto the new tokens and adds `rounded-circle`, so `rounded-sm` is 8px wherever
  `theme.css` is imported, whatever the load order. `Code` uses `rounded-xs`,
  and `rounded-circle` is registered with tailwind-merge.

  Migrating: replace `var(--radius-xs)` and the rest with
  `var(--border-radius-xs)`, and move any override of `--radius-*` to
  `--border-radius-*`. Apps that import `@retrojb/ui/theme.css` can keep reading
  `var(--radius-sm)`, which now resolves to the token. Apps that imported
  `@retrojb/tokens` a second time after Tailwind's theme to win the radius
  values can drop that import; the docs site has.

- b9bb732: Add `CodeSnippet`, a code block with chrome: an optional header (file
  name and language), a copy button, and bring-your-own syntax highlighting over
  a keyboard-focusable scroll region.

  Highlighting is bring-your-own: the component ships no language grammars and
  parses nothing. A caller runs its own highlighter, tags each run with one of
  five sentiments (`positive`, `negative`, `special`, `emphasis`, `neutral`),
  and passes the result as `lines`; the component paints each run with the
  matching `text-code-*` colour. `code` is always required and is the single
  source of truth for the copy button, so the clipboard carries the real source
  and never any highlight markup. The copy button is a native `<button>` with a
  visible text label (not an icon alone) and announces its result through an
  `aria-live` region. `CodeSnippet`, `codeSnippetStyles`, `ICodeSnippetProps`,
  `CodeSnippetVariants`, `ICodeToken` and `CodeSentiment` are exported from
  `@retrojb/ui`.

  `@retrojb/tokens` gains the five code-highlight sentiment colours
  (`--code-positive`, `--code-negative`, `--code-special`, `--code-emphasis`,
  `--code-neutral`) in light and dark, each solved for 4.5:1 on
  `--surface-sunken` (the code well). `@retrojb/ui` surfaces them as
  `text-code-*`, `bg-code-*` and `border-code-*` utilities.

- 1479ef7: Add elevation and bevel tokens and their Tailwind utilities.

  `@retrojb/tokens` gains `--elevation-0` to `--elevation-6`, two-layer shadows
  written once in `base.css`, and six roles: `--elevation-control`,
  `--elevation-control-hover`, `--elevation-raised-1`, `--elevation-raised-2`,
  `--elevation-overlay` and `--elevation-modal`. Bevels are `--bevel-sm`,
  `--bevel-md`, `--bevel-lg` and `--bevel-pressed`. Only the colours differ by
  theme (`--elevation-shade-sm`, `-md`, `-lg`, `--bevel-highlight`,
  `--bevel-shade`); dark mode uses black at three to four times the light alpha.

  `@retrojb/ui` registers the roles as `shadow-control`, `shadow-control-hover`,
  `shadow-raised-1`, `shadow-raised-2`, `shadow-overlay` and `shadow-modal`, and
  the bevels as `inset-shadow-bevel-sm`, `-md`, `-lg` and `-pressed`, so a bevel
  and a role stack on one element. Both sets are always emitted in
  `dist/styles.css` and registered with tailwind-merge, and `SHADOW_ROLES` and
  `BEVELS` are exported. No component uses them yet.

  Storybook gains a Foundations / Elevation page. See
  `project-docs/references/ELEVATION.md`.

- 1479ef7: Add the page grid: `PageGrid`, `GridItem` and the grid tokens.

  `@retrojb/tokens` gains `--grid-columns` (12), `--grid-max-width` (80rem),
  `--grid-gutter` and `--grid-margin`. The gutter and margin widen at `md`
  (48rem) and `lg` (64rem) and follow `data-density`, including on nested
  density regions.

  `@retrojb/ui` adds `PageGrid`, the page's twelve-column grid, and `GridItem`,
  which places a region on it with Ant-style `span` and `offset` props, each a
  number or a per-breakpoint object (`{ base: "full", md: 6, lg: 4 }`), plus
  `subgrid`. `GridItem` spans the full row by default and has no `order` prop,
  so visual order is always DOM order. Both are server components.
  `gridItemPlacement`, `gridItemStyles`, `pageGridStyles`, `GRID_BREAKPOINTS`
  and the types are exported. Tailwind's breakpoints are restated as
  `--breakpoint-*` in `theme.css`. The component spec schema accepts the
  `foundations` category.

  Storybook gains a Foundations / Page grid page with a root layout template.
  See `project-docs/references/LAYOUT.md`.

- 2094a0e: Add the `--space-*` scale, density modes and control-height tokens,
  and move every component onto them.

  `@retrojb/tokens` gains `--space-0` to `--space-10` (rem) and
  `--control-height-xs` to `--control-height-lg` (24 to 48px). Set
  `data-density="compact"`, `"comfort"` or `"spacious"` on `<html>` or on any
  element to change the space scale inside it; comfort is the default. Density
  changes spacing only, so control heights and target sizes are unchanged. The
  old `--spacing-*` tokens remain as deprecated aliases and will be removed in a
  later breaking release. See `project-docs/references/SPACING.md`.

  In `@retrojb/ui`, padding, gaps and margins use `--space-*`, control heights
  use `--control-height-*`, and helper-text indents are a `calc()` of the
  control and its gap, so they follow density. Components updated: `Button`,
  `Input`, `ComboBox`, `SearchBox`, `Table`, `SegmentedControl`, `Chip`, `Tag`,
  `TabGroup`, `Checkbox`, `CheckboxGroup`, `Radio`, `RadioGroup`, `Toggle`,
  `Icon`, `ProgressBar`, `InlineAlert`, `ToastAlert`, `BrowserAlert`, `Card`,
  `InteractiveCard`, `GraphicCard`, `DynamicContainer`, `List`, `ListItem`,
  `Code`, `CodeBlock` and `Reference`.

  Visual changes at the default density, from snapping off-scale values to the
  4px scale: `Input`, `ComboBox` and `SearchBox` have an 8px label gap (was 6px)
  and 8px leading padding at `sm` (was 10px). `Table` `sm` cells have 8px inline
  padding (was 10px), `md` cells 12px block padding (was 10px, so rows are 46px,
  were 42px), and the sort icon gap is 8px (was 6px).

  Storybook gains a Density toolbar and a Foundations / Spacing page. The
  InlineAlert, ToastAlert and BrowserAlert stories no longer depend on Tailwind
  classes that were never compiled.

- 2094a0e: Add six surface levels and two scrim tokens.

  `@retrojb/tokens` gains `--surface-sunken`, `--surface-base`,
  `--surface-raised-1`, `--surface-raised-2` and `--surface-overlay`, which sit
  on `--background` to make six levels. In dark mode each level is a step
  lighter; in light mode the three top levels are white and are told apart by
  border. `--surface-sunken` is a step darker than `--surface-base` in both
  themes. `--scrim-sm` and `--scrim-md` tint the page behind an overlay.
  `--surface` and `--surface-raised` remain as deprecated aliases of
  `--surface-base` and `--surface-raised-1`.

  `@retrojb/ui` registers `bg-surface-sunken`, `bg-surface-base`,
  `bg-surface-raised-1`, `bg-surface-raised-2`, `bg-surface-overlay`,
  `bg-scrim-sm` and `bg-scrim-md`, and every component now uses the new names.
  The values are the same, so nothing changes visually except one fix:
  `BrowserAlert`'s backdrop is now `--scrim-md`. It was `--neutral-9` at 60%,
  which is near-white in the dark theme and lightened the page behind the dialog
  instead of dimming it.

  Components renamed to the new surface tokens: `Button`, `BrowserAlert`,
  `InlineAlert`, `ToastAlert`, `ProgressBar`, `Card`, `GraphicCard`,
  `InteractiveCard`, `Chip`, `Icon`, `Tag`, `Table`, `Checkbox`,
  `CheckboxGroup`, `ComboBox`, `Input`, `Radio`, `RadioGroup`,
  `SegmentedControl`, `Toggle`, `TabGroup`, `Code`, `CodeBlock`, `List`,
  `Paragraph`, `Reference` and the heading components.

  `check:contrast` in `@retrojb/docs` now measures text and boundaries on all
  six levels (290 pairings). The docs site and Storybook use the new token
  names.

- 2094a0e: Add `@retrojb/tokens`, a new package holding the design tokens that
  used to live in `packages/ui/src/styles/tokens.css`. No token value changed.

  The sources are `src/base.css`, `src/light.css` and `src/dark.css`. The build
  writes `dist/index.css`, which has both themes with each themed colour
  declared once as `light-dark(light, dark)`, plus `dist/light.css` and
  `dist/dark.css` for apps that ship a single theme. The theme follows the OS,
  and `data-theme="light"` or `data-theme="dark"` on `<html>` still forces one.
  The dark values are no longer written twice.

  `@retrojb/ui` now depends on `@retrojb/tokens` and bundles it into
  `styles.css`, so consumers change nothing. `src/styles/tokens.css` is removed;
  it was not in the package exports. Comments in `InlineAlert` and
  `DynamicContainer` styles now point at the new package.

  `check:contrast` in `@retrojb/docs` reads the two token source files.
  Storybook accessibility docs point at the new file locations.
