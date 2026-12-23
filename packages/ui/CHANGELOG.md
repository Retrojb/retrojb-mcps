# @retrojb/ui

## 0.6.0

### Minor Changes

- 90aacfa: AppHeader: add `size` to `AppHeaderNavItem`. `lg` is a 48px link with
  the larger label and more padding, for a header whose links are the site's
  main navigation. DropdownMenu and Menu: add `density`. `comfortable` gives
  48px items with more padding and the medium body text, for short menus such as
  an account menu. Both default to the current look.

### Patch Changes

- @retrojb/tokens@0.6.0

## 0.5.0

### Minor Changes

- 3c35650: Add `FAB`, a floating action button pinned to a corner of the
  viewport or of a positioned parent such as a `GraphicCard`'s image. It runs an
  action, toggles with `pressed` / `defaultPressed` / `onPressedChange`
  (`aria-pressed`, for a Favorite button), or opens a `DropdownMenu` when given
  menu items as children. `extended` shows the label beside the icon, and
  `hideFrom` hides it at and above a breakpoint.

### Patch Changes

- @retrojb/tokens@0.5.0

## 0.4.0

### Minor Changes

- 4a3fda1: BREAKING: `Avatar` sizes are now 40px (`sm`), 56px (`md`) and 72px
  (`lg`), each 16px larger than the last, and `elevated` now defaults to `true`
  (the `raised-1` shadow); pass `elevated={false}` for a flat avatar.
  `Skeleton`'s circle sizes follow. `AppHeader`'s examples use `size="sm"`
  (40px), so the bar keeps its height.

  `DropdownMenu` takes `trigger` and `triggerClassName`: custom trigger content,
  such as a decorative `Avatar`, drawn inside the menu's own button and named by
  `label`. The Avatar and AppHeader docs show it opening a user settings menu.
  `Menu` is unchanged; its shared `menuStyles` gains a `customTrigger` slot.

  Add `AvatarEditor`: an avatar that opens a menu to upload, replace or remove a
  photo, with a dialog to crop and zoom it. `onImageChange` receives the cropped
  square as a `File`, or `null` on remove. Controlled with `src`, uncontrolled
  with `defaultSrc`. Files are checked against `accept` and `maxSize` first.

  Fix `Modal`: a closed modal is now `display: none`, instead of sitting
  invisible over the page taking clicks and focus, and a modal closed from code
  (a Cancel button, `open={false}`) now finishes closing. It waited for a
  `transform` transition, but Tailwind 4's `scale-95` transitions `scale`.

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

- 4a3fda1: Add `NumberInput`: a labelled number field with step buttons,
  following the APG Spinbutton pattern. Increase sits above the field and
  decrease below it by default; `layout="inline"` puts them on either side.
  Takes `min`, `max`, `step` and `largeStep`, and reports committed values
  through `value` / `onValueChange` / `defaultValue` as a `number`, or `null`
  for an empty field.
- 4a3fda1: Add `Rating` and `Score`.

  `Rating` lets a user rate something: a row of stars (default, `max` 5), or
  `variant="thumbs"` for a thumbs up / thumbs down pair. Stars are native radios
  in a fieldset and report a number; thumbs are `aria-pressed` buttons and
  report `"up"` or `"down"`. Pressing the chosen star or thumb again clears it
  to `null`, unless `required`.

  `Score` shows a read-only score out of five stars, with partial stars for
  fractions, the number and an optional `count`, as one image named "Rated 4.3
  out of 5".

- 4a3fda1: Add `Tooltip`: a short hint shown beside its trigger on hover or
  keyboard focus, with a nubbin pointing at it, following the APG Tooltip
  pattern. It is neutral by default; `tone` (`info`, `success`, `caution`,
  `danger`) adds a coloured edge, an icon and a spoken tone word. `placement` is
  `top`, `bottom`, `start` or `end`, and the bubble flips and shifts to stay in
  the viewport. It is shown in the top layer with the popover API, stays open
  while hovered, and closes on Escape.

### Patch Changes

- Updated dependencies [4a3fda1]
  - @retrojb/tokens@0.4.0

## 0.3.0

### Minor Changes

- 29b94cf: Add `Accordion` and `AccordionItem`: headings that each show or hide
  a panel, following the APG Accordion pattern. `type` is `multiple` (default)
  or `single`, and `value` is an array of open item values in both modes,
  controllable with `value` and `onValueChange`.

  `SideNavSection` can now be collapsible: pass `collapsible`, `value` and
  `title`. The section holding the `current` link opens on its own. `SideNav`
  holds the open sections for both the pinned column and the drawer, and takes
  `openSections`, `defaultOpenSections` and `onOpenSectionsChange` so an app can
  store them.

- d2df4e7: Add `AppHeader` and `SideNav`, the app navigation pair.

  `AppHeader` (with `AppHeaderNavItem`) is the bar across the top of an app: a
  logo at the start, links in the centre and a user section at the end. Below
  `collapseBelow` (default `md`), or always with `variant="compact"`, it shows a
  menu button, a centred logo and the user section. `sticky` is an opt-in prop.

  `SideNav` (with `SideNavSection` and `SideNavItem`) holds the same links in a
  drawer the menu button opens, and pins them beside the content from
  `pinnedFrom` up. Pass its `id` to the header's `menuControls`.

  Fix `Drawer` staying open, invisible, after a close by backdrop click or by
  `onOpenChange(false)`. The close waited for a `transform` transition, but the
  panel slides with the `translate` property, so the dialog was never closed and
  blocked the page. Escape was not affected.

  Fix a closed `Drawer` staying in the tab order. Its `flex` class beat the
  browser's `dialog:not([open]) { display: none }`, so a closed drawer sat
  off-screen with its controls still focusable. It is now hidden while closed,
  and slides in from `@starting-style`.

- 40217e6: Add a `caution` tone to `InlineAlert`, `ToastAlert`, `BrowserAlert`,
  `ProgressBar` and `Icon`, using the `--caution` token. Its default label is
  "Caution". `AlertTone` now includes `caution`.

  `ComboBox` and `SearchBox` draw their toggle, clear and search affordances
  with Lucide's `ChevronDown`, `X` and `Search` icons instead of text glyphs and
  a hand-drawn SVG. The chevron turns up while the listbox is open. The
  affordance buttons also drop the browser's default border and fill.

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

- 5a11bb4: `InteractiveCard` is now elevated by default: `shadow-raised-2` on
  `--surface-raised-2` at rest, and `shadow-control-hover` on hover. Set the
  levels with the new `elevation` (`flat`, `raised-1`, `raised-2`) and
  `hoverElevation` (`none`, `control-hover`, `raised-1`, `raised-2`, `overlay`)
  props. Both shadows are dropped inside `data-surface="overlay"`. Pass
  `elevation="flat"` for the previous look.

  `elevated` on `InteractiveCard` is deprecated: `true` maps to `raised-1` and
  `false` to `flat`.

  Fix every `InteractiveCard` inside a `Card` underlining its title when the
  outer card was hovered.

### Patch Changes

- Updated dependencies [40217e6]
  - @retrojb/tokens@0.3.0

## 0.2.0

### Minor Changes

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

- 7691876: Add `Modal`: a centered dialog over a scrim for capturing a small
  amount of input, such as a login or sign-up form, built on the native
  `<dialog>` element and `showModal()`.

  The platform gives the focus trap, the inert background, Escape-to-close,
  focus restoration and the top layer; the component adds scroll lock, an
  animated close that holds the exit transition before the element leaves the
  top layer (dropped under reduced motion), and backdrop-click dismissal. Name
  it with exactly one of `title` (a visible heading, preferred) or `aria-label`,
  enforced as a compile-time union. Drive it with the controlled pair `open` /
  `onOpenChange` or `defaultOpen` alone; `onOpenChange(false)` fires on every
  close path. `size` is `sm`, `md` or `lg` (320, 420 and 560px maximum width).
  It keeps the implicit `dialog` role; use `BrowserAlert` for a confirmation.
  Exported as experimental: `Modal`, `modalStyles`, `IModalProps` and
  `ModalVariants`.

  `Link`: reformat the anchor's props across lines. No behaviour change.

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

### Patch Changes

- d06ba8b: `Button` now follows the TSDoc standard in
  `../project-docs/references/TSDOC.md`. Every prop of `IButtonProps` has a
  description, and `intent`, `size`, `fullWidth` and `type` are redeclared with
  their defaults so editors and Storybook show them. The custom props (`text`,
  `intent`, `size`, `fullWidth`) are now `readonly`, which is a type-only change
  and does not affect callers. The note on why `buttonStyle` lives outside the
  client module moved from a file header into the function's doc comment.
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

- d06ba8b: Add TSDoc linting with `eslint-plugin-tsdoc` and a custom `@a11y` tag
  (`packages/ui/tsdoc.json`). The standard is in
  `../project-docs/references/TSDOC.md`.

  Two comments failed the new check and were fixed, with no change to behaviour:
  `BrowserAlert` props no longer use the undefined `@description` tag, and a
  `ProductHeading` code span that wrapped across two lines is rewrapped.

- Updated dependencies [1479ef7]
- Updated dependencies [b9bb732]
- Updated dependencies [1479ef7]
- Updated dependencies [1479ef7]
- Updated dependencies [2094a0e]
- Updated dependencies [2094a0e]
- Updated dependencies [2094a0e]
  - @retrojb/tokens@0.2.0

## 0.1.0

### Minor Changes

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

### Patch Changes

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

- 127366f: Revised underlying configurations, node, cleaned up dependencies
