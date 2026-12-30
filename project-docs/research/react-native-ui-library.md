# React Native version of @retrojb/ui

Options for building a React Native library alongside `@retrojb/ui` without
letting the two drift apart, the decision taken, and what a prototype of the
cheapest option showed.

- [Context](#context)
- [What can be shared](#what-can-be-shared)
- [Options](#options)
- [Decision](#decision)
- [Prototype of option B](#prototype-of-option-b)
- [Metro results from the Expo app](#metro-results-from-the-expo-app)
- [Native token file and simulator run](#native-token-file-and-simulator-run)
- [Shadows, press feedback, haptics and density](#shadows-press-feedback-haptics-and-density)
- [Bottom sheet for Drawer](#bottom-sheet-for-drawer)
- [Menus for FAB and small select](#menus-for-fab-and-small-select)
- [Open questions](#open-questions)

## Context

The goal is a React Native component set that reuses the existing Tailwind
styling and `tailwind-variants` recipes through [Uniwind][uniwind-classes]. The
hard part is not writing the native components. It is stopping the two sets from
diverging over time.

Constraints:

- No native dependencies in the existing `@retrojb/ui` package.
- Hooks and styles should be shared where possible.
- The component specs (`*Spec.yaml`, validated by [the schema][spec-schema])
  already hold metadata, API and browser accessibility facts.

## What can be shared

Counts come from greps over `packages/ui/src` and are approximate.

| Layer      | Shareable                                                                                | Notes                                                                                                                                              |
| ---------- | ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tokens     | Mostly. They are CSS custom properties, which Uniwind reads through Tailwind 4 `@theme`. | `data-density` and `data-surface` are DOM attribute selectors. Uniwind has scoped themes and scoped variables as a possible replacement, untested. |
| Hooks      | `useControllableState`, `useFieldIds`, `useIsomorphicLayoutEffect`                       | `useComboBox` (40KB) is the only hook that touches `document` or `HTMLElement`.                                                                    |
| Recipes    | 55 `styles.ts` files are plain strings built on `tv()`.                                  | About 34 contain classes with no native equivalent (`hover:`, `backdrop:`, `starting:`, `group-*`, container queries).                             |
| Prop types | Variant types, via `VariantProps`.                                                       | Props interfaces extend `ComponentPropsWithRef<"button">` and need a native equivalent.                                                            |
| Renderers  | No.                                                                                      | About 34 of 61 components use DOM elements or APIs (`<dialog>`, `<table>`, `<input>`, portals).                                                    |

Uniwind's documentation says unsupported classes (`hover:*`, `before:*`,
`after:*`, backdrop filters, columns) are ignored, and that `group-*` has no
effect on the free version and works on Pro ([supported
classNames][uniwind-classes]).

## Options

### A. Extract a pure core package

Create `@retrojb/ui-core` with hooks, `lib/tv.ts`, recipes, variant types and
the spec schema, with `react` as its only peer. `@retrojb/ui` and
`@retrojb/ui-native` both depend on it.

- Drift protection: strong. One home for recipes, variant names, defaults and
  hook behaviour.
- Native dependencies in `ui`: none.
- Cost: highest. Moves 55 style files and the hooks, and changes tsup, exports
  and changeset setup. Forces a decision on web-only classes in shared recipes.

### B. Keep `ui` as the source and add subpath exports

Add `@retrojb/ui/recipes` and a working `@retrojb/ui/hooks`. `ui-native` imports
from those and never from the package root.

- Drift protection: same as A for recipes and hooks.
- Native dependencies in `ui`: none, as long as the subpaths import nothing
  web-only. That needs a check, which the prototype adds.
- Cost: low.
- Risk: native depends on web internals, so a web refactor can break native.

### C. Make the spec the contract and check it in CI

Add a `native` section to the component spec schema (status, element,
accessibility role, minimum target). Extend `check:specs` to fail when a native
component's variant keys, defaults or required props differ from the spec. Add a
native accessibility page per component covering VoiceOver, TalkBack and
44pt/48dp targets.

- Drift protection: detects drift. It is the only option that covers the parts
  that cannot be shared, the renderers and their accessibility behaviour.
- Native dependencies in `ui`: none.
- Cost: moderate. A schema change and one script.

### D. Write once in React Native and use react-native-web

Rebuild components on `View` and `Pressable` and render web through
react-native-web. Least drift, but it replaces the existing web library and
loses native `<dialog>`, `<table>`, container queries and the WCAG work already
done. Ruled out.

## Decision

Go with **A and C**. Prototype **B** first, because it is the cheapest way to
learn what a shared recipe looks like under Uniwind before moving 55 files.

`packages/ui-core` and `packages/ui-native` were already scaffolded as empty
packages. The prototype lives in `ui-native` and leaves `ui-core` alone.

## Prototype of option B

Changes, all additive:

| Path                                            | Change                                                                                                    |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [`packages/ui/src/recipes.ts`][recipes-ts]      | New entry. Re-exports `buttonStyle`, `paragraphStyles`, `tv`, `cn`, `cx` straight from `styles.ts` files. |
| [`packages/ui/src/hooks/index.ts`][hooks-index] | New. Exports the three DOM-free hooks.                                                                    |
| [`check-recipes-entry.mjs`][check-script]       | New. Walks the built import graph from both subpaths and fails on a component or an unlisted import.      |
| `packages/ui/package.json`, `tsup.config.ts`    | `./recipes` export, `src/recipes.ts` entry, `check:recipes-entry` script.                                 |
| [`packages/ui-native`][ui-native]               | `Button`, `Paragraph`, `splitTextClasses`, Uniwind `global.css`, class audit script, tests.               |
| `.changeset/ui-recipes-subpath.md`              | Minor bump for `@retrojb/ui`.                                                                             |

### Verified

- `@retrojb/ui` `check-types`, `lint`, `build` and `check:specs` pass (61 specs,
  0 errors).
- `check:recipes-entry` passes on the real build (8 modules reachable) and fails
  when `dist/recipes.js` is made to re-export `Button.js`. I ran that negative
  case once by hand.
- `ui-native` type-checks with `lib: ["ES2023"]` and no DOM types. A scratch
  file using `document` failed with TS2584, so the DOM is genuinely unavailable.
- `npx uniwind generate-artifacts` produced `uniwind-types.d.ts`, which is what
  gives `className` its type on `Pressable` and `Text`
  ([generate-artifacts][uniwind-artifacts]).
- `splitTextClasses` has 3 passing tests.
- The recipes import and run under plain Node:
  `buttonStyle({ intent: "secondary", size: "lg" })` returns the same string the
  web component uses.

### Findings

1. **`@retrojb/ui/hooks` was already broken.** `package.json` pointed at
   `dist/hooks/index.js`, but `src/hooks/index.ts` did not exist, and the export
   used a `module` condition that Node and Metro do not read. Fixed as part of
   the prototype.
2. **Text styles do not inherit.** `buttonStyle` puts `text-accent-foreground`
   and `text-label-md` on the same element as the background and height. On web
   the label inherits them. On native a `Pressable` cannot pass them to its
   `Text`, so the native `Button` splits the class string with
   `splitTextClasses`. This is a structural difference, and it will recur in
   every recipe that styles a container and its text together. Option A should
   define slots (`root`, `label`) rather than relying on a split.
3. **No press feedback.** The recipe has `hover:bg-*` fills and `active:` only
   for the elevated shadow. Native has no hover, so a pressed native `Button`
   currently shows no change. This needs `active:` classes in the recipe, which
   is a drift risk if added only for native.
4. **Audit of web-only classes.** Over every variant combination, `Button` emits
   47 distinct classes and `Paragraph` 10. `audit-classes.mjs` sorts them into
   `unsupported`, `web-only`, `css-var` and `plain` from Uniwind's page and my
   judgement. It is a review list, not a measurement. The Metro run below
   measures what compiled and corrects it.
5. **Dependency friction.** React Native 0.89.1 needs React `^19.3.0`. The repo
   moved to React 19.3.1, and Expo SDK 58 pins React Native 0.88.2, so that is
   the version now used. With `apps/docs` and `apps/retrojb-storybook` still on
   React 19.2.8, npm hoisted React 19.2.8 and React Native 0.87.1 to the root
   and nested the 19.3.1 and 0.88.2 copies, and Uniwind's `className` types then
   augmented the wrong `react-native` (TS2322 on every `className`). All
   workspaces now use React and React DOM 19.3.1.
6. **`useIsomorphicLayoutEffect`** tests `typeof window === "undefined"`. React
   Native defines `window`, so it picks `useLayoutEffect`, which is fine, but
   the name no longer describes it.

### Not verified

Answered by the Metro run below: whether the CSS compiles, whether `(--token)`
classes resolve, and how Uniwind treats web-only classes. Unknown:

- How `data-density` and `data-surface` map to Uniwind scoped themes.
- Native accessibility with VoiceOver and TalkBack.
- Whether Uniwind Pro is needed (`group-*`, native engine). The free version is
  assumed.

Also not touched: `ui`'s `exports["./actions"].types` has a `dist/dist/` typo
that predates this work.

## Metro results from the Expo app

[`apps/retrojb-native-ui`][native-app] is an Expo SDK 58 app that imports
`@retrojb/ui-native`, `@retrojb/tokens` and `@retrojb/ui/theme.css` through
`src/global.css`. `npm run check:bundle` runs `expo export` (Metro, iOS, no
bytecode) and reads the compiled Uniwind stylesheet out of the bundle. Run on
2026-12-23 with Uniwind 1.14.1.

| Result                                                 | Detail                                                                                                                                                                                                                                 |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Bundles                                                | 826 modules, no failure.                                                                                                                                                                                                               |
| **Every colour token compiles to `#000000`**           | 51 errors, `Color Processor - Failed to convert color`, all on `light-dark(...)`. The 51 are the ramps, surfaces, scrims, status and code colours. Uniwind logs an error and emits black, so the app builds and every colour is wrong. |
| `(--token)` classes compile                            | `h-(--control-height-md)`, `p-(--space-4)` and `gap-(--space-2)` produce styles. `rem` tokens are converted to numbers (`--control-height-md` is 40).                                                                                  |
| Type roles compile                                     | `text-label-md` resolves size, line height, weight and tracking from the `--type-*` tokens.                                                                                                                                            |
| `hover:` and `focus-visible:` classes produce no style | 9 of `Button`'s 47 classes: 7 `hover:` forms and 2 `focus-visible:outline-*`. Nothing else is missing, and `Paragraph` has none.                                                                                                       |
| Web-only utilities compile                             | `cursor-pointer`, `select-none`, `transition-colors`, `outline-offset-2`, `whitespace-nowrap`, `text-pretty` and `wrap-break-word` all have entries. Whether React Native honours them is not known.                                   |
| `calc()` errors                                        | 2 errors, `Invalid calc, you can't mix % with other units`. They come from the `translateX(calc(-100% * ...))` keyframes of the web progress bar in `theme.css`.                                                                       |

What this means:

1. **The token files cannot be imported as they are.** `@retrojb/tokens` uses
   `light-dark()`, `color-scheme`, `data-theme` and width media queries. Uniwind
   themes work through `@variant light` and `@variant dark` blocks, so native
   needs a generated token file with that shape. The tokens build already
   generates `dist/*.css` from `src/`, so a native target belongs there. This
   supports the `ui-core` plan in option A.
2. **`theme.css` mixes tokens and web-only CSS.** The progress bar keyframes are
   in the same file that maps tokens to Tailwind utilities. A shared theme file
   should carry only the mapping.
3. **Uniwind fails silently for colours.** Black is a plausible colour, so
   nothing crashes. `check:bundle` exits 1 on any colour that compiled to
   `#000000`, so CI can catch it.
4. **The earlier class audit was too pessimistic about web-only utilities and
   right about variants.** They compile. Only the `hover:` and `focus-visible:`
   variants are dropped.

Still not verified, because it needs a simulator or device: what each probe row
renders, whether React Native applies `cursor`, `transition-*` and `outline-*`,
dark mode switching (blocked by the colour issue), and VoiceOver and TalkBack.

## Native token file and simulator run

Acting on the Metro results, 2026-12-29:

| Change                                                           | Effect                                                                                                                                                                                     |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `@retrojb/tokens/native.css` (new build target)                  | Same 51 themed colours as `index.css`, written as `@variant light` and `@variant dark` inside `@layer theme { :root }`. Uses the form in [Uniwind's Global CSS guide][uniwind-global-css]. |
| `theme.css` split into `theme-tokens.css` and `theme-motion.css` | `theme.css` imports both, and `dist/styles.css` kept the same size (101,044 bytes) with two declarations moved. Native imports only `theme-tokens.css`.                                    |
| App `@source` lists recipe files, not `ui/dist`                  | The remaining two `calc()` errors came from `w-[calc(100%-2rem)]` and `w-[calc(100%+...)]` in web-only recipes that Tailwind found by scanning the whole directory.                        |

`npm run check:bundle` now reports no Uniwind errors and no `#000000` tokens.
The compiled bundle contains both `#5b3673` (light `--primary-8`) and `#d3b2ec`
(dark).

Run on an iPhone simulator (iOS 27.3, Expo Go 58.0.9): the app renders `Button`
for every intent, size and state, `Paragraph` for every size and tone, and both
themes. Light and dark each show the expected palette: purple primary on grey in
light, light purple primary on near-black in dark. Disabled dims, and the `lg`
button is taller than `sm`.

Observed but not yet resolved:

1. **Elevated shows no shadow.** Resolved on 2026-12-29, see the next section.
2. **No press feedback.** Resolved on 2026-12-29 with `active:` classes, see the
   next section.
3. **`ghost` buttons show no boundary,** as on web, which is intended.
4. **The Probes section was below the first screen** and was not read. The check
   script covers what it would show for compilation, not for rendering.
5. **Density is set at runtime.** Resolved on 2026-12-29, see the next section.
   `data-surface` is still not mapped.
6. **Appearance changes.** One `xcrun simctl ui appearance` change left the
   simulator on its wallpaper until the device was rebooted. That was the
   simulator, not the app, and it recovered after a reboot.

## Shadows, press feedback, haptics and density

Work on 2026-12-29, checked on the iOS simulator with a screenshot per section
(`apps/retrojb-native-ui/scripts/screenshot.mjs`).

### Why `shadow-control` drew nothing

React Native has a spec-compliant `boxShadow` style, so the platform is not the
limit ([Shadow Props][rn-shadow-props]). A shadow lab with six candidates showed
that an inline `boxShadow`, `shadow-md` and an arbitrary
`shadow-[0_4px_8px_#07050733]` all draw, and `shadow-control` and `shadow-modal`
do not.

The compiled bundle explains it. `theme-tokens.css` writes each role as
`var(--elevation-control, <fallback>)`. Tailwind's `shadow-*` utility reads the
value as a shadow list and splits the fallback at its commas, so the compiled
`--tw-shadow` is `<elevation string> 1 2 #0705071f, 0 1 3 #07050714`, which is
not a valid `boxShadow`. The fix is `@retrojb/ui/theme-native.css`, which
restates the six roles as `var(--elevation-control)` with no fallback. Both
roles now draw, and the `Elevated` button shows a soft shadow. The web theme is
unchanged.

### Press feedback and haptics

`buttonStyle` now repeats each intent's `hover:` fill as `active:`. Uniwind
compiles `active:` to a match on the `Pressable`'s `isPressed`, which the bundle
check confirms for all four fills. Web gets a pressed state too, with the same
fills the contrast gate already measured. The native `Button` takes a `haptic`
prop (default `light`, `false` to turn off) and plays it through `expo-haptics`
when a press completes, not on touch down, so starting a scroll over a button
does not buzz. The mapping from kind to call has 3 unit tests.

Not verified: how the pressed state looks and how the haptic feels. The
simulator cannot be tapped from a script and does not produce haptics.

### Density at app level

The tokens build writes `dist/density.json` with the three `--space-*` scales in
pixels, matching `density.css`. `ui-native` exports `setDensity`, which calls
`Uniwind.updateCSSVariables` for the `light` and `dark` themes
([updateCSSVariables][uniwind-update-vars]), and `DensityScope`, a wrapper over
`ScopedVariables` for one subtree ([Scoped Variables][uniwind-scoped-vars]).
Starting the app at `spacious` widened the unscoped buttons, and three scoped
cards kept their own scales. Control heights do not change, as on web.
`setDensity` ignores custom themes other than `light` and `dark`.

## Bottom sheet for Drawer

Yes, with a mapping caveat. The web `Drawer` is a panel from the start or end
edge (`side`, `size`, `resizable`, `width`), not from the bottom, so a phone
needs a deliberate substitution rather than a port.

Expo UI has a [universal BottomSheet][expo-ui-universal-bottomsheet] for
Android, iOS and web, included in Expo Go. Its props: `isPresented`,
`onDismiss`, `snapPoints` (`'half'`, `'full'`, and `{ fraction }` or
`{ height }` on iOS and web only), `showDragIndicator`, `containerColor`,
`contentPadding`, plus `scrimColor`, `shouldDismissOnBackPress` and
`shouldDismissOnClickOutside` on Android only. The iOS-only [SwiftUI
BottomSheet][expo-ui-swiftui-bottomsheet] adds detent selection,
`interactiveDismissDisabled`, background interaction and a material background.

Checked on the simulator: the universal sheet presents at the half detent, and
its React Native children render with our classes, including a `Button` and the
type roles. The sheet surface is the system material, not `surface-overlay`, so
a token-matched surface needs `containerColor` read from the theme.

| Web `Drawer`                          | Native mapping                                                           |
| ------------------------------------- | ------------------------------------------------------------------------ |
| `open`, `defaultOpen`, `onOpenChange` | `isPresented` and `onDismiss`, through the shared `useControllableState` |
| `title` or `aria-label`               | A visible heading in the content and an accessibility label              |
| `dismissOnBackdropClick`              | `shouldDismissOnClickOutside`, Android only; iOS behaviour not checked   |
| `side`, `size`, `resizable`, `width`  | No equivalent. `size` could pick `snapPoints`.                           |

Constraints from the docs: on iOS a second sheet must be nested inside the
first, and on Android `{ fraction }` and `{ height }` snap to the nearest of
half or full. `@gorhom/bottom-sheet` is another option and was not researched
here.

## Menus for FAB and small select

### What `ContextMenu` is

The SwiftUI [ContextMenu][expo-ui-contextmenu] is iOS and tvOS only, opens on
long press, and its docs send single-tap menus to [`Menu`][expo-ui-menu]. A FAB
and a small select are tap interactions, so `Menu` is the match. `Menu` has
`onPrimaryAction`: a tap runs the primary action and a long press opens the
menu, which suits a FAB with secondary actions.

### What can be customised

| Part         | Can change                                                                                                                                                                           |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Items        | Label, SF Symbol, `role="destructive"`, `disabled(true)`, `Section`, `Divider`, `Toggle` with a checkmark, `Picker` as a submenu, nested menus, a `ControlGroup` row (Menu only)     |
| Trigger      | Any React Native view through `RNHostView`, so our own `Button` can be the FAB. `buttonStyle` includes `borderedProminent`, `glass` and `glassProminent`; `labelStyle('iconOnly')`.  |
| Preview      | `ContextMenu.Preview` takes React Native content                                                                                                                                     |
| Not possible | Per-item colours on iOS (the menu is drawn by the system, which ignores them), the popup's background, radius and font, opening it from code on iOS, open and close callbacks on iOS |

The last row comes from the [drop-in `MenuView` docs][expo-ui-menu-dropin],
which state the iOS limits.

### Cross-platform

`@expo/ui/swift-ui` does not exist on Android. The drop-in `MenuView` from
`@expo/ui/community/menu` wraps SwiftUI `Menu` or `ContextMenu` on iOS and a
Compose `DropdownMenu` on Android, behind one data-driven `actions` array (id,
title, image, `destructive`, `disabled`, `hidden`, `state` for a checkmark,
`subactions`, `displayInline`), with `shouldOpenOnLongPress` for the long-press
form. Two gotchas: on Android the wrapper claims the gesture, so an `onPress` on
a `Pressable` trigger does not fire, and `titleColor` and `colorScheme` are
Android only. For a small select, the [universal Picker][expo-ui-picker] takes
`selectedValue`, `onValueChange` and `Picker.Item` children with a `menu`
appearance, but draws the platform's own control, so a token-styled trigger over
`MenuView` with a checkmark on the selected action gives more control.

Checked on the simulator: `MenuView` with our styled `View` as the trigger
renders. Not checked: the popup opening, because the simulator cannot be tapped.

Suggested shape for `ui-native`: a `Menu` that takes an `actions` array like
`MenuView`, with our `Button` or `Input`-like trigger as children, so the spec's
item list (not the SwiftUI tree) is the contract, and iOS-only extras (preview,
control group, glass) stay behind a platform file.

## Open questions

1. Should web-only classes stay in shared recipes and rely on Uniwind ignoring
   them, or move into a web-only layer? A needs this answered first. 2. We
   should move these into a web only layer.
2. Free Uniwind or Pro? 3. Free
3. Which components go first after `Button` and `Paragraph`? Atoms like `Link`,
   `Input` and typography share cleanly. `Drawer`, `Table` and `ComboBox` are
   mostly rewrites. 4. Migrate atoms, the `Drawer` we will create a native
   bottom sheet (which will probably be shared with `Combobox`)
4. How should `useComboBox` split into shared state and web-only DOM wiring? 5.
   No keep the existing DOM hook in `retrojb/ui` and create a native one in
   `@retrojb/ui-native`
5. What should the `native` section of the spec contain, and should native
   accessibility criteria use WCAG numbers or platform guidance? 6. It should
   contain it's API signature differences, its accessibility criteria, if it
   uses independent hooks or styling. Should use platform guidance first.

---

author: John Baltes

updated: 2026-12-29

---

## References / Citations

- [Uniwind supported classNames][uniwind-classes], read 2026-12-23
- [Uniwind generate-artifacts][uniwind-artifacts], read 2026-12-23
- [Uniwind Global CSS][uniwind-global-css], read 2026-12-29
- [Uniwind updateCSSVariables][uniwind-update-vars], read 2026-12-29
- [Uniwind Scoped Variables][uniwind-scoped-vars], read 2026-12-29
- [React Native Shadow Props][rn-shadow-props], read 2026-12-29
- [Expo UI universal BottomSheet][expo-ui-universal-bottomsheet], read
  2026-12-29
- [Expo UI SwiftUI BottomSheet][expo-ui-swiftui-bottomsheet], read 2026-12-29
- [Expo UI SwiftUI ContextMenu][expo-ui-contextmenu], read 2026-12-29
- [Expo UI SwiftUI Menu][expo-ui-menu], read 2026-12-29
- [Expo UI drop-in Menu][expo-ui-menu-dropin], read 2026-12-29
- [Expo UI universal Picker][expo-ui-picker], read 2026-12-29
- [Component spec schema][spec-schema]

[uniwind-classes]: https://docs.uniwind.dev/class-names
[uniwind-artifacts]: https://docs.uniwind.dev/api/generate-artifacts
[spec-schema]: ../../packages/ui/componentSpec.schema.json
[recipes-ts]: ../../packages/ui/src/recipes.ts
[hooks-index]: ../../packages/ui/src/hooks/index.ts
[check-script]: ../../packages/ui/scripts/check-recipes-entry.mjs
[uniwind-global-css]: https://docs.uniwind.dev/theming/global-css
[uniwind-update-vars]: https://docs.uniwind.dev/theming/update-css-variables
[uniwind-scoped-vars]: https://docs.uniwind.dev/api/scoped-variables
[rn-shadow-props]: https://reactnative.dev/docs/shadow-props
[expo-ui-universal-bottomsheet]:
  https://docs.expo.dev/versions/latest/sdk/ui/universal/bottomsheet/
[expo-ui-swiftui-bottomsheet]:
  https://docs.expo.dev/versions/latest/sdk/ui/swift-ui/bottomsheet/
[expo-ui-contextmenu]:
  https://docs.expo.dev/versions/latest/sdk/ui/swift-ui/contextmenu/
[expo-ui-menu]: https://docs.expo.dev/versions/latest/sdk/ui/swift-ui/menu/
[expo-ui-menu-dropin]:
  https://docs.expo.dev/versions/latest/sdk/ui/drop-in-replacements/menu/
[expo-ui-picker]: https://docs.expo.dev/versions/latest/sdk/ui/universal/picker/
[ui-native]: ../../packages/ui-native
[native-app]: ../../apps/retrojb-native-ui
