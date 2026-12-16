# @retrojb/retrojb-storybook

## 0.1.1

### Patch Changes

- 1479ef7: Add `Avatar`: a picture or initials that stands for a person, team or
  account, in a round or square frame.

  `shape` is `round` (the default, for a person) or `square` (slightly rounded
  corners, for a team, organisation or project). `size` is `sm`, `md` or `lg`
  (24, 40 and 64px), and `elevated` adds the `raised-1` shadow. `name` is
  required: it is the accessible name and the source of the initials. A missing
  or failed `src` falls back to the initials, `initials` overrides them, and
  `initials=""` shows a person glyph. The avatar renders as one `role="img"`
  named by `name`; `decorative` hides it from assistive technology when the name
  is written beside it, and a blank `name` does the same. `Avatar`,
  `avatarStyles`, `IAvatarProps` and `AvatarVariants` are exported. Storybook
  gains the `Avatar` stories, docs page and accessibility page.

- 054b3cf: `Button` takes `children`, icons and a `loading` state, and `Link`
  and `InteractiveCard` can navigate through a router.

  **Button**

  - `children` is the label when `text` is absent. Pass one of them, not both.
  - `startIcon` and `endIcon` take a Lucide icon and draw it decoratively.
  - `iconOnly` draws a square button around `startIcon`. The type requires
    `aria-label`, so an unnamed icon button does not compile.
  - `loading` sets `aria-busy`, disables the button, hides the label at the same
    width and draws a spinner. `loadingLabel` (default `(loading)`) is appended
    to the accessible name.

  `IButtonProps` is now a union of `IButtonTextProps`, `IButtonChildrenProps`
  and `IButtonIconOnlyProps`, so an `interface` can no longer `extend` it.
  Existing `<Button text="..." />` calls compile unchanged.

  **Router integration**

  Add `RetroUIProvider` once and register the router's link component. Every
  in-app `Link` and link-mode `InteractiveCard` then renders through it, so a
  click navigates on the client instead of reloading the page:

  ```tsx
  const AppLink = ({ href, ...props }: ILinkComponentProps) => (
    <RouterLink to={href} {...props} />
  );

  <RetroUIProvider linkComponent={AppLink}>{children}</RetroUIProvider>;
  ```

  A URL with a scheme, a bare `#fragment`, `external`, a `target` other than
  `_self` and `download` keep a plain `<a>`. Without the provider nothing
  changes.

- d06ba8b: Add `Chip`, a small toggle button for filter-style selection. It
  renders one native `<button type="button">` with `aria-pressed`, shows a check
  icon when selected, and takes `selected`, `defaultSelected` and
  `onSelectedChange` for controlled and uncontrolled use. Sizes `sm` (24px) and
  `md` (32px). There is no `onRemove` and no `ChipGroup`; wrap a set of chips in
  a named `role="group"`. `Chip`, `chipStyles`, `IChipProps` and `ChipVariants`
  are exported from `@retrojb/ui`. Storybook gains the `Chip` stories, docs page
  and accessibility page.
- d06ba8b: Add a component docs page template
  (`apps/retrojb-storybook/templates/Component.mdx`) and the first page built
  from it, `Button.mdx`. The page takes its summary and prop table from TSDoc
  and its status, guidance, accessibility and exports from `ButtonSpec.yaml`.

  Storybook now reads the library's TSDoc: docgen is `react-docgen-typescript`,
  and `@retrojb/ui` resolves to its source inside Storybook, so every docs page
  shows prop descriptions and unions. Stories run against source instead of the
  built package; `@retrojb/ui/styles.css` still comes from `dist`.

  `Button` stories gain `Intents`, `Sizes`, `FullWidth` and `Disabled`, and
  `Button.stories.ts` is now `Button.stories.tsx`. `Button` props use `@default`
  for defaults, since Storybook's docgen ignores `@defaultValue`.

  The facts row at the top of each docs page (`DocSpecFacts`) now draws status,
  complexity, category and version as `Tag`s, with the status toned: shipped
  success, experimental info, deprecated danger, planned and stub neutral.

- d06ba8b: Add a `<Name>Spec.yaml` index entry for every component, and rename
  two folders and one category so names match the exports.

  No component behaviour changes, and every import from `@retrojb/ui` is
  unchanged.

  - Each spec sits beside its component and is validated against
    `packages/ui/componentSpec.schema.json` by `npm run check:specs`.
  - The `interactions` category is now `actions`. `Button` moves to
    `src/components/actions/Button`, and its story title is `Actions/Button`, so
    the docs URL changes from `/docs/interactions-button--docs` to
    `/docs/actions-button--docs`.
  - `TabGroup` moves from `src/components/navigation/Tabs` to
    `src/components/navigation/TabGroup`. Its story title is
    `Navigation/TabGroup`, so the docs URL changes from `navigation-tabs` to
    `navigation-tabgroup`.
  - The empty `Chip` and `Tag` scaffolds are in `content/chip` and
    `content/tag`.

  Source comments in `styles.ts` that pointed at `interactions/Button/styles.ts`
  now point at `actions/Button/styles.ts`. That touches `BrowserAlert`,
  `InlineAlert`, `ProgressBar`, `DynamicContainer`, `Icon`, `Table`, `Checkbox`,
  `CheckboxGroup`, `ComboBox`, `Input`, `Radio`, `RadioGroup`,
  `SegmentedControl`, `Toggle`, `Link`, `Code`, `CodeBlock`, `List`, `Paragraph`
  and `Reference`, and the `PageHeading`, `ProductHeading`, `SectionHeading`,
  `SubHeading` and `TitleHeading` headings. `Card`, `GraphicCard` and
  `InteractiveCard` are covered by their specs, which describe the new `Button`
  path.

  `Chip` and `Tag` are still planned and not exported.

- c40bcb5: Add `Drawer`: a panel that slides in from the start or end edge of
  the viewport over a scrim, built on the native `<dialog>` element and
  `showModal()`.

  The platform gives the focus trap, the inert background, Escape-to-close,
  focus restoration and the top layer; the component adds scroll lock, an
  animated close that holds the exit transition before the element leaves the
  top layer (dropped under reduced motion), and backdrop-click dismissal. Name
  it with exactly one of `title` (a visible heading, preferred) or `aria-label`,
  enforced as a compile-time union. Drive it with the controlled pair `open` /
  `onOpenChange` or `defaultOpen` alone; `onOpenChange(false)` fires on every
  close path. `side` is `start` or `end` (logical, so `end` is the right in LTR)
  and `size` is `sm`, `md` or `lg`, floored at 200px and capped at 50vw. With
  `resizable` a handle on the inner edge drags the drawer wider: `size` is the
  starting width and the minimum, and it can grow by half of it. The handle is a
  focusable separator, so arrows, Home and End resize it too; `width` /
  `onWidthChange` control it. Exported as experimental: `Drawer`,
  `drawerStyles`, `IDrawerProps` and `DrawerVariants`. Storybook gains the
  `Drawer` stories and accessibility page.

- 1479ef7: Components adopt the elevation tokens.

  `Button` gains `elevated`: a resting `shadow-control` that lifts to
  `shadow-control-hover` on hover and drops on press. `ghost` and disabled
  buttons ignore it, and the button's transition now includes `box-shadow`.

  `Card`, `GraphicCard` and `InteractiveCard` gain `elevated`: `shadow-raised-1`
  on a `surface-raised-1` fill. Inside any ancestor with
  `data-surface="overlay"` an elevated card drops its shadow and keeps its
  border.

  The overlays always have a shadow, sit on `surface-overlay` and set
  `data-surface="overlay"`: the `ComboBox` and `SearchBox` popup
  (`shadow-overlay`, replacing Tailwind's `shadow-lg`), `ToastAlert`
  (`shadow-overlay`) and `BrowserAlert` (`shadow-modal`). In dark mode the
  overlay surface is a step lighter than before; every text and boundary pairing
  on it still meets WCAG AA, and the accessibility docs carry the new ratios.

  Storybook gains `Button` Elevated, `Card` Elevated and `Card` Inside an
  overlay stories.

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

- c214050: Make the form controls consistent.

  - Add `Field`, a label, helper text and error message wired to one control by
    generated ids. Its `children` is a function that receives `id`,
    `aria-describedby`, `aria-invalid` and `required` to spread onto the
    control. `Field`, `fieldStyles`, `IFieldProps`, `IFieldControlProps` and
    `FieldVariants` are exported. `Input` now renders a `Field`.
  - `Input` gains `onValueChange(value)`, called after `onChange`.
  - `form` is forwarded to the controls inside `ComboBox`, `CheckboxGroup`,
    `RadioGroup` and `SegmentedControl`. `SegmentedControl` gains `required`.
  - `Input`, `ComboBox`, `Checkbox`, `Radio`, `Toggle` and `SegmentedControl`
    show the browser's own validation with the danger border through
    `:user-invalid`. `aria-invalid` still follows `error` only.
  - `BrowserAlert` gains `onOpenChange(open)`, matching `Modal` and `Drawer`.
    `onClose` is deprecated and still called; pass one of the two.
  - `CheckboxGroup`, `ComboBox`, `SearchBox` and the other labelled controls
    share one internal id hook, so a `description` of `false` no longer adds an
    empty paragraph to `aria-describedby` on `Input`, `ComboBox` and
    `SearchBox`.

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

- b9bb732: Storybook now runs its own Tailwind build, and every story uses
  utility classes on the design tokens instead of inline `style` objects.

  The preview's `preview.css` is a Tailwind entry set up as
  `packages/ui/README.md` documents for an app with its own Tailwind build, run
  by a new `postcss.config.mjs`. Before this, a utility in a story only worked
  if a library component happened to use the same one. Raw rem values in the old
  inline styles are now on the space scale, opacity-dimmed text is now
  `text-foreground-muted`, and the typography tokens page samples each role with
  its own `text-<role>` utility.

  Both this build and the docs site's now also scan `packages/ui/src`. A second
  Tailwind stylesheet after `@retrojb/ui/styles.css` could otherwise emit
  `border` after the library's `border-s-4`, which turned every alert's 4px tone
  bar into a 1px border. The `@retrojb/ui` README's setup gains that `@source`
  line and explains it.

- b02e046: Add `Strong` and `Emphasis`, two inline typography components that
  render `<strong>` (importance, in bold) and `<em>` (stress, in italic) inside
  running text. They set only weight and slant and inherit colour, size and line
  height, and `strongStyles` and `emphasisStyles` are callable from a server
  component. The Storybook app gains their docs pages and stories, and the
  typography accessibility page gains a "Strong and Emphasis" section.

  In Storybook docs, markdown `**bold**` and `*italic*` now render as `Strong`
  and `Emphasis` (new `DocStrong` and `DocEmphasis` blocks in the docs
  components).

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

- 054b3cf: Move `Table` to the `@retrojb/ui/table` subpath, and make
  `@tanstack/react-table` an optional peer dependency.

  `Table` is the only component that imports TanStack. Exported from the package
  root, it made every consumer resolve `@tanstack/react-table`, including apps
  that only render a `Button` and have no data tables.

  Breaking: `Table`, `TableHead`, `TableBody`, `TableRow`, `TableHeaderCell`,
  `TableCell`, `TableFoot`, `TableEmpty` and the `ITable*Props` types are no
  longer exported from `@retrojb/ui`. Change the import:

  ```tsx
  // before
  import { Table } from "@retrojb/ui";
  // after
  import { Table } from "@retrojb/ui/table";
  ```

  `tableStyle` and `TableVariants` are still exported from the root, because
  they need nothing from TanStack. Install `@tanstack/react-table` only if you
  import `@retrojb/ui/table`.

- d06ba8b: Add `Tag`, a short, non-interactive label that categorises an item or
  states its status. It renders a `<span>` with `tone` (`neutral`, `info`,
  `success`, `danger`) and `size` (`sm`, `md`) variants, and `tagStyles` is
  callable from a server component. The Storybook app gains the `Tag` docs page,
  stories and accessibility notes.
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

- 27a42ed: Added quick start guide and llm text
- Updated dependencies [1479ef7]
- Updated dependencies [1479ef7]
- Updated dependencies [054b3cf]
- Updated dependencies [d06ba8b]
- Updated dependencies [d06ba8b]
- Updated dependencies [b9bb732]
- Updated dependencies [d06ba8b]
- Updated dependencies [d06ba8b]
- Updated dependencies [c40bcb5]
- Updated dependencies [1479ef7]
- Updated dependencies [1479ef7]
- Updated dependencies [c214050]
- Updated dependencies [1479ef7]
- Updated dependencies [7691876]
- Updated dependencies [1479ef7]
- Updated dependencies [2094a0e]
- Updated dependencies [b02e046]
- Updated dependencies [2094a0e]
- Updated dependencies [054b3cf]
- Updated dependencies [d06ba8b]
- Updated dependencies [2094a0e]
- Updated dependencies [d06ba8b]
  - @retrojb/ui@0.2.0

## 0.1.0

### Minor Changes

- b9c76d6: Add per-component accessibility documentation to Storybook.

  The WCAG reasoning behind each component was only readable as comments in
  `styles.ts`. It is now a docs page per component, under
  `src/stories/<category>/accessibilityDocs`, covering the criteria each
  component satisfies, the measured contrast ratio for every pairing it renders,
  and the aria each one does and does not set:

  - `Interactions/Button/Accessibility`
  - `Navigation/Link/Accessibility`
  - `Forms/Input/Accessibility`

  Ratios are the measured output of
  `npm run check:contrast --workspace=@retrojb/docs`, not transcribed by hand,
  so they stay checkable against the palette the package ships.

  Enables `remark-gfm` in the docs addon. MDX parses CommonMark, where tables
  are not included, so the ratio tables would otherwise have rendered as
  paragraphs of literal `|` characters.

  One claim did not survive being written down: the comment in `Button`'s
  `styles.ts` said the two larger sizes cleared the 44px AAA target in 2.5.5,
  but `md` is 40px. Only `lg` clears it. Corrected in the component comments and
  on the docs site alongside the new pages.

  Tailwind's `@source` list now includes `components/**/*.ts`. The class strings
  moved into `styles.ts` when components became directories, and only automatic
  source detection was still finding them — which holds when the CLI runs from
  the package root and not otherwise.

### Patch Changes

- b9c76d6: Declare `@retrojb/ui` as a dependency and import its stylesheet.

  The stories imported the package without depending on it, which resolved only
  through the hoisted workspace symlink. Turbo therefore had no edge from this
  app to the library and would not build it first, so the stories could run
  against a stale or missing `dist` — which is how a resolution failure in the
  library surfaced here rather than in its own build.

  `.storybook/preview.tsx` now imports `@retrojb/ui/styles.css`, so components
  render with their rules attached and the a11y addon checks contrast against
  the palette the package actually ships.

- Updated dependencies [f481b49]
- Updated dependencies [b9c76d6]
- Updated dependencies [3b03bf8]
- Updated dependencies [b9c76d6]
- Updated dependencies [127366f]
  - @retrojb/ui@0.1.0
