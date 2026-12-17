# @retrojb/ui: recommendations for garden-buddy

Based on `@retrojb/ui@0.1.0` (the latest release, published 2026-11-04), inspected from the npm tarball and tested in throwaway projects under `/tmp/gt-analysis`.
Items are ordered by how much they block garden-buddy: **P0** blocks adoption, **P1** is needed for the first release, **P2** is quality and maintenance.

## What already works well

These hold up and are worth keeping as they are:

- **Tree-shaking.** A bundle that imports only `Button` is **40.6 KB** minified (esbuild 0.28.2, React external). Almost all of that is `tailwind-variants` (40,228 bytes), with 1,287 bytes from the library itself. TanStack and lucide are not included, because `sideEffects` covers only CSS.
- **Theme tokens.** Components resolve colours through CSS custom properties with fallbacks. The theme follows `prefers-color-scheme` and can be overridden with `data-theme` on `<html>`. garden-buddy can re-skin the palette without rebuilding the library.
- **`ComboBox` / `useComboBox`.** Async `onSearch(query, AbortSignal)`, `debounceMs`, `maxResults`, `renderOption` and `highlightSegments` are exactly what species and cultivar search needs (see §3).
- **Form primitives.** `Input` extends `ComponentPropsWithRef<'input'>` and adds `label`, `description` and `error`. `Checkbox` and `Toggle` use `onCheckedChange`. `SegmentedControl` and `RadioGroup` are controllable, which suits pickers for bed type and event type.
- **Accessibility.** `Icon` requires either a `label` or explicitly decorative use. `ToastRegion` has `live="polite|assertive"`. `InlineAlert` has a liveness setting.

## P0: blocks adoption

### 1. Loosen the exact peer pins

**Problem.** The library declares `react: 19.2.8`, `react-dom: 19.2.8` and `@tanstack/react-table: 9.2.4` as exact peers.

**Evidence** (from fresh npm projects):
- With the app on `react@19.3.1` (current `latest` on npm): `npm i @retrojb/ui` fails with `ERESOLVE unable to resolve dependency tree … Found: react@19.3.1`.
- With the app on `react@^19.2.7`: npm quietly moves the app to 19.2.8. So the library decides the app's React patch version.

**Change.**
```jsonc
"peerDependencies": {
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "@tanstack/react-table": "^9.2.0"
},
"peerDependenciesMeta": {
  "@tanstack/react-table": { "optional": true }
}
```
Keep the exact versions in `devDependencies` so Storybook and tests stay reproducible. Add a CI job that installs the oldest and newest React allowed by the range.

### 2. Make `@tanstack/react-table` an optional peer, or move Table to a subpath - DONE

**Problem.** Only `Table` uses TanStack (`dist/components/data/Table/parts.js` imports `FlexRender`). npm 7+ still installs it, along with `@tanstack/react-store` and `use-sync-external-store`, for every consumer, as `npm ls` shows. garden-buddy has no data tables.

**Change.** Mark it optional (above). Better still, export Table from `@retrojb/ui/table`, so the type-level dependency lives only on that subpath.

### 3. Pass-through content for `Button` (`children`, icons, loading)

**Problem.** `IButtonProps.text: string` is required, and there is no `children`. garden-buddy needs icon buttons (camera, add plant, map tools), buttons with a leading icon ("+ Add event"), and a pending state while a command or upload is running.

**Change.** A backward-compatible extension:
```ts
interface IButtonProps extends ComponentPropsWithRef<'button'>, ButtonVariants {
  text?: string               // kept for compatibility
  children?: ReactNode        // used when text is absent
  startIcon?: LucideIcon
  endIcon?: LucideIcon
  iconOnly?: boolean          // requires aria-label at the type level, as Icon already does
  loading?: boolean           // sets aria-busy, disables, shows a spinner while keeping the width
}
```

### 4. Router integration for `Link` (and `InteractiveCard`)

**Problem.** `Link` always renders a plain `<a>`. With TanStack Router (or React Router), every click would reload the page instead of navigating on the client. The same problem applies to `InteractiveCard`'s link variant.

**Change.** 

- **Context provider.** `<RetroUIProvider linkComponent={RouterLink}>`. Every `Link` and link-mode `InteractiveCard` then uses it.

The provider is the smaller change for consumers. Either way, the library still depends on no router.

## P1: components garden-buddy needs

The garden-tracker screens (see `01-current-state-analysis.md`) and the new design (see `05-target-architecture.md`) use these patterns, which the library does not have yet. garden-tracker built them by hand.

| Component | Used for in garden-buddy | garden-tracker equivalent | Notes |
|---|---|---|---|
| **X Dialog** (modal) | New/edit plant, new bed, confirm delete, invite member | `Modal`, `FormModal`, `Alert.alert` | Build on native `<dialog>` with `showModal()`, which gives a focus trap and Esc handling for free. Slots: `Dialog.Title`, `Dialog.Body`, `Dialog.Actions` |
| **X AppShell + SideNav** | Responsive layout: permanent side nav on desktop, drawer on mobile | `CustomDrawerContent`, `PageHeader`, the 768 px breakpoint | Collapsible sections like garden-tracker's `ExpandableDrawerSection` (garden → beds) |
| **Textarea** | Plant notes, event notes | `TextInput multiline` | Same label, description and error API as `Input`, with auto-grow |
| **NumberInput** | Bed width, length and depth in inches. Harvest quantity | `FormField` with `keyboardType="number-pad"` | `inputMode="decimal"`, min/max/step, and an optional unit suffix ("in", "lb") |
| **DateInput** | Planted on, event date | A read-only date label | Wrap native `<input type="date">` first. A custom picker can come later |
| **Calendar / MonthGrid** | Care-log calendar with event dots | `react-native-calendars` | Display-only month grid with `renderDay` and roving-tabindex keyboard navigation |
| **FileInput / ImagePicker** | Take or attach photos | `PhotoPicker` | Wraps `<input type="file" accept="image/*" capture>`, with preview thumbnails and drag and drop on desktop |
| **X Avatar + AvatarGroup** | Profile, "who changed this", members of a shared garden | `Avatar.tsx` | `dist/components/content/avatar/` already ships `styles` and `types` but no component, and it is not exported from `index`. Finish it or remove the folder |
| **PresenceIndicator** | "Alex is viewing Bed 2" for live sharing | none | Avatar plus a status dot. Small to build once Avatar exists |
| **Menu** (dropdown) | Per-plant actions: edit, move, delete | `PlantCard` action buttons | Use the `popover` attribute and `anchor` positioning where supported, with a fallback |
| **Tooltip** | Map tool hints, icon-button labels | none | |
| **Spinner + Skeleton** | Loading the catalog, first sync | `ActivityIndicator` | `ProgressBar` exists but does not cover indeterminate inline loading |
| **EmptyState** | "No plants yet" | `EmptyState.tsx` (dead code), inline versions on every screen | Icon, title, description and an action |
| **Banner** (page-level) | "You are offline", "Storage not persisted", "Update available" | `OfflineBanner` | `InlineAlert` may already cover this if it supports a dismissible, full-width layout |

Garden-specific pieces stay in garden-buddy: the bed map (SVG), the bed-shape editor and the plant-placement tools. The library should only provide primitives they can reuse, such as `Toolbar` with `ToggleButton` for the draw, erase and place tools (as in garden-tracker's `DrawingToolbar`).

## P1: API consistency

| # | Recommendation | Why |
|---|---|---|
| 5 | **One controlled/uncontrolled convention everywhere**: `value`/`defaultValue`/`onValueChange` and `checked`/`defaultChecked`/`onCheckedChange`. ComboBox, SegmentedControl, Checkbox and Toggle already follow it. Make it a rule for every new component (Select, Dialog `open`, Sheet `open`, Tabs) | Consumers learn one pattern, and `useControllableState` is already exported |
| 6 | **Forward `name`, `required` and `form` on every form control**, and support native constraint validation (`:user-invalid` styling) | Plain `<form>` posts and `FormData` work without a form library |
| 7 | **A `Field` wrapper** (label, description, error, ids) used by `Input`, `Textarea`, `Select`, `NumberInput`, `DateInput` and `ComboBox` | Six components otherwise each implement `aria-describedby` and error wiring |
| 8 | **Document the `"use client"` boundary for non-RSC apps.** garden-buddy is a Vite SPA, where the directive is harmless, but say so in the README | Avoids confusion for SPA consumers |

## P2: package quality

| # | Finding | Evidence | Recommendation |
|---|---|---|---|
| 9 | Source maps make up half the package | 322 `.map` files totalling 1.6 MB, against 728 KB of JS, out of 3.0 MB in `dist` | Either ship `src/` so the maps resolve and are useful, or drop the maps from the published package (`"files": ["dist", "!dist/**/*.map"]`) |
| 10 | README is out of date | "Four components so far: Button, Link, Input, Table". `index` exports about 25 | Generate the component list from `index.ts`, or link to Storybook |
| 11 | Half-shipped Avatar | `content/avatar/` has `index`, `styles` and `types` but no component, and it is not exported | Finish it (it is in the P1 table) or remove the folder |
| 12 | `engines.node >= 24` | The setting is advisory for consumers but surfaces as a warning | Fine for the build. Note that it does not limit browser support |
| 13 | No published browser support target | | State the baseline (for example Baseline 2024) so consumers know whether `<dialog>`, `popover` and `:user-invalid` are safe to use |
| 14 | No changelog in the tarball | | Ship `CHANGELOG.md` (the repo already has `check:spec-changesets`) |
| 15 | `tailwind-merge` is a direct dependency, and garden-buddy will also use it | | Keep it as a dependency, but allow the `^3` range so npm can dedupe it with the app's copy |

## Garden-buddy usage notes (no library change needed)

- **Species search with `ComboBox`.** Pass an `onSearch` that queries the local FTS5 catalog first, then falls back to `/api/catalog/search` when online. Use `renderOption` with `highlightSegments` to show "**Tom**ato · *Solanum lycopersicum*". Let users pick "Use 'Cherokee Purple' as a custom variety" from the empty-results slot.
- **Theme.** Override the `--primary-*` and `--secondary-*` ramps in garden-buddy's CSS to get a garden palette. The `secondary` ramp is already green.
- **Icons.** Import them from `@retrojb/ui/icons` (which re-exports `lucide-react`) so the app and the library share one lucide version.

## Suggested order of work in the library

1. Peer ranges and optional TanStack (items 1 and 2). This is a patch release and unblocks installation.
2. `Button` children, icons and loading, plus `Link` router integration (items 3 and 4).
3. `Field`, then `Textarea`, `Select`, `NumberInput` and `DateInput` (item 7 and the P1 table). Together these cover every garden-buddy form.
4. `Dialog`, `Sheet`, `AppShell`/`SideNav` and `Menu`. These cover the app's layout.
5. `Avatar`/`AvatarGroup`/`Presence`, `Spinner`/`Skeleton`, `EmptyState` and `StatusBadge`. These cover sharing and sync feedback.
6. `Calendar` and `FileInput`.
