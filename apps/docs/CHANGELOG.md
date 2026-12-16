# @retrojb/docs

## 0.0.2

### Patch Changes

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

- 1479ef7: The docs site now uses the design tokens for spacing, type, radii,
  border widths and fonts instead of literal values, and sets itself up the way
  `packages/ui/README.md` documents for any app with its own Tailwind build.

  - `globals.css` imports `@retrojb/tokens` after Tailwind's theme, so the
    tokens' `--radius-xs` and `--radius-sm` (4px and 8px) win over Tailwind's
    (2px and 4px). Radii on the site and in library components here were
    rendering at half size.
  - Brand faces are set through `--font-family-sans` and `--font-family-mono`,
    with the Geist font classes moved to `<html>`, so library components use
    Geist too.
  - Headings use the library's type roles, stepping up one role at `md`, instead
    of viewport-based `clamp()` sizes.
  - The shell layout is mobile first and switches at the shared `lg` breakpoint
    (64rem) instead of a desktop-first `max-width: 60rem` query.
  - At 320px with 200% text, long inline code and long headings now wrap and the
    colour swatches shrink, instead of widening the page.

- 1479ef7: Fix three layout bugs found while building the page grid and cleaning
  up the docs site.

  - `Card`, `GraphicCard` and `InteractiveCard` no longer overflow their
    container. The root is `w-full` and carries the content padding, and without
    a preflight reset its `box-sizing` was `content-box`, so every card was its
    container's width plus padding and border (34px at the default density). The
    root is now `box-border`. Cards in a constrained container render 34px
    narrower than before, which is their intended width.
  - `Table`'s scroll container is now `relative`, so an absolutely positioned
    `sr-only` label inside a cell stays inside the scroll clip instead of
    widening the page.
  - `ComboBox` and `SearchBox` popups clear the browser's default 40px list
    indent (`ps-0`), so options line up with the popup edge.

  The docs site's `table-demo.tsx` lint error is fixed by declaring the column
  meta as a typed constant, which keeps the `meta.align` type check that the
  lint auto-fix would have removed.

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
  - @retrojb/wcag-a11y-scanner@0.2.0

## 0.0.1

### Patch Changes

- f481b49: Add `Table` to `@retrojb/ui`: a composable data table over TanStack
  Table v9.

  The instance is a prop rather than something the component builds. Every
  interesting decision about a table — which features are registered, where the
  sorting state lives, whether filtering happens on the client or a server —
  TanStack already models well, and a wrapper can only obscure it. Build it with
  `useTable` and hand it over:

  ```tsx
  const table = useTable({ features, columns, data });

  <Table table={table} caption="Open invoices" />;
  ```

  That renders the head, the body and, when a column defines one, the foot. When
  a column needs a checkbox or a row needs a click handler, compose the parts
  instead — `Table.Head`, `Table.Body`, `Table.Foot`, `Table.Row`,
  `Table.HeaderCell`, `Table.Cell` and `Table.Empty`, also exported flat as
  `TableHead` and friends. Each renders its children when given any and
  generates itself from the instance when not, so `<Table.Head />` above a
  hand-written body is a normal thing to write, and a hand-written cell is
  indistinguishable from a generated one. Variants are `size`, `align`,
  `bordered`, `striped`, `stickyHeader`, `selected` and `captionHidden`; `align`
  also reads `columnDef.meta.align`, which is the only way a generated cell can
  know about it.

  `@tanstack/react-table` is a **peer** dependency, pinned to `9.2.4`. The
  instance type crosses the package boundary, and two copies in one tree means
  two structurally identical types TypeScript will not accept for each other.

  The component is generic over v9's `TFeatures`, so it cannot know at compile
  time whether sorting or column visibility is registered — it checks at runtime
  instead, because v9 puts feature methods on the shared prototypes. A table
  with `rowSortingFeature` gets sort buttons; the same component with the same
  columns and no sorting feature renders plain header text.

  Accessibility decisions live in the component:

  - `caption` is a **required** prop, the same call `Input` makes about `label`.
    A table with no caption has no accessible name. `captionHidden` applies
    `sr-only` for designs with no room for the text; it still names the table
    and still labels the scroll region.
  - The scroll container is `role="region"` with `tabindex="0"`, named by the
    caption. A horizontally scrolling box that is not focusable cannot be
    scrolled without a pointer (2.1.1), and a table wide enough to scroll is the
    normal case.
  - Sorting is a real `<button>` filling the whole header cell, with `aria-sort`
    on the `<th>` — `"none"` included, so a sortable column is distinguishable
    from a fixed one before activating anything. The direction glyph is
    `aria-hidden`, and exists so direction is not conveyed by colour alone
    (1.4.1).
  - `scope` is chosen from how many columns a cell actually covers, and nested
    columns of uneven depth are merged with `rowSpan` rather than padded with
    empty placeholder cells — a blank `<th>` that is also a sort control is a
    button with no accessible name (4.1.2).
  - `selected` tints a row and sets `data-selected`, and announces nothing: ARIA
    supports `aria-selected` on rows inside a `grid`, not inside a `table`. A
    selectable table needs a checkbox in one of its cells, which is also what
    keeps the state off colour alone.

  `tableStyle()` is exported as a slot function and is callable from a server
  component, for a static table with no instance behind it.

  In `apps/docs`, `check:contrast` gains `focus ring on raised` — the table puts
  a focus ring on its scroll container and on every sort button, both of which
  sit on `--surface-raised` rather than on the page or on `--surface`. It passes
  at 5.98:1 and 7.59:1. Every other pairing the table introduces was already
  checked under another name.

- b9c76d6: Give every component the same shape on disk, and fix the build that
  did not follow it.

  A component is now a directory rather than a file: `<Name>.tsx` for the React
  layer, `styles.ts` for the `tv()` definition, `types.ts` for the props
  interface, and an `index.ts` barrel, grouped under
  `components/<group>/<Name>`. `Button` moves to `interactions/`, `Link` to
  `navigation/`, `Input` to `forms/`, and the central `variants.ts` is gone —
  its contents now sit beside the components that use them.

  The variant functions are renamed to match: `link` and `input` become
  `linkStyle` and `inputStyle`, alongside the existing `buttonStyle`. Prop
  interfaces are `IButtonProps`, `ILinkProps` and `IInputProps`. The
  server/client split is unchanged — `styles.ts` carries no `"use client"`, so
  `linkStyle()` is still callable from a server component for the
  `<NextLink className={linkStyle()}>` case.

  Two build fixes came out of this. `tsup`'s entry globs were single-level, so
  nothing under `components/<group>/<Name>/` was compiled — and the failure was
  silent, because `tsc` still emitted the declarations, leaving a `dist` that
  type-checked while `dist/index.js` imported JavaScript that was never written.
  It surfaced only as `Failed to resolve import` in Storybook. The package's
  `moduleResolution` override is also reverted to the `NodeNext` of the shared
  base config, which turns the extensionless and directory imports that hid the
  problem into compile errors.

  `Button` regained the `"use client"` directive it lost, and its `styles.ts`
  now builds on the configured `tv` instance from `lib/tv.ts` rather than
  importing `tailwind-variants` directly, restoring the `radius` conflict rule
  that keeps `<Button className="rounded-full">` working.

- 3b03bf8: Rebuild `@retrojb/ui` as a real component library: Tailwind CSS v4
  for the styling engine, `tailwind-variants` for the variant API, `tsup` for
  the build. Replaces the `create-turbo` placeholder components.

  Ships `Button` (four intents, three sizes), `Link` (inline, standalone and
  muted, with external-link handling) and `Input` (label, description, error and
  invalid state). Each exports its variant function alongside the component, for
  styling an element the package does not own — a router's `<Link>`, a
  `<textarea>` that has to match the inputs beside it.

  The palette is a set of plain custom properties that `@theme` maps into
  Tailwind's `--color-*` namespace, so utilities resolve to `var(--accent)` at
  paint time and an app retints every component by overriding one variable.
  Tokens ship in `@layer theme` and utilities ship unlayered, which is what
  makes an app's own `:root` block win over the defaults while the components
  still win over an app's global element styles. `apps/docs` already declares
  these tokens, so its contrast-checked palette is the one in effect there.

  Accessibility decisions are in the components rather than left to each call
  site: `Input` requires a `label` prop and wires `htmlFor`, `aria-describedby`
  and `aria-invalid` from `useId`; inline links are underlined because colour
  alone would fail 1.4.1 at this contrast; external links announce that they
  open a new tab; all three share one `:focus-visible` outline. Ratios for every
  token pair are recorded in `src/styles/tokens.css`.

  Also fixes ESLint for every package with a `tsup.config.ts`. The file sits
  outside each package's `tsconfig` `include`, and `allowDefaultProject` only
  listed `.js`/`.mjs`/`.cjs`, so `eslint .` failed with "was not found by the
  project service" rather than linting — affecting `wcag-a11y-scanner`,
  `kiro-figma-bridge` and `figma-bridge-plugin`.

- 127366f: Revised underlying configurations, node, cleaned up dependencies
- Updated dependencies [f481b49]
- Updated dependencies [b9c76d6]
- Updated dependencies [3b03bf8]
- Updated dependencies [b9c76d6]
- Updated dependencies [127366f]
  - @retrojb/ui@0.1.0
  - @retrojb/wcag-a11y-scanner@0.0.1
