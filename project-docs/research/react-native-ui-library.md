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
- [ui-core and the native spec section](#ui-core-and-the-native-spec-section)
- [Decisions](#decisions)
- [Still open](#still-open)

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
type roles. The sheet surface is the system material, not `surface-overlay`.

Decision: `containerColor` uses the `surface-overlay` token, so the sheet
matches every other overlay surface in both themes. The value has to be read in
JavaScript, which Uniwind offers through `useCSSVariable`. That is not built or
checked yet (see [Still open](#still-open)).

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

### Customisation tracker

What each part of the native menus can and cannot do, so a later iteration can
pick up the open rows. "Possible" and "Not possible" come from the Expo UI docs
([ContextMenu][expo-ui-contextmenu], [Menu][expo-ui-menu], [drop-in
Menu][expo-ui-menu-dropin]). "Not tried" means nobody has run it, in the
simulator or otherwise.

| Area    | Customisation                                             | Status                                           | Notes                                                                                                                                                                                   |
| ------- | --------------------------------------------------------- | ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Items   | Label text                                                | Possible                                         |                                                                                                                                                                                         |
| Items   | Icon                                                      | Possible                                         | SF Symbol name on iOS. Android needs an image source, not a name.                                                                                                                       |
| Items   | Destructive style, disabled, hidden                       | Possible                                         | `hidden` is a `MenuView` attribute.                                                                                                                                                     |
| Items   | Sections and dividers                                     | Possible                                         | Android draws only the divider, with no section header.                                                                                                                                 |
| Items   | Checkmark for a selected item                             | Possible                                         | `Toggle` in SwiftUI, `state: 'on'` in `MenuView`.                                                                                                                                       |
| Items   | Submenus and nested menus                                 | Possible                                         |                                                                                                                                                                                         |
| Items   | Picker inside a menu                                      | Possible                                         | SwiftUI only.                                                                                                                                                                           |
| Items   | Row of icon buttons (`ControlGroup`)                      | Possible                                         | SwiftUI `Menu` only. No `MenuView` equivalent.                                                                                                                                          |
| Items   | Per-item colour                                           | iOS: not possible. Android: possible             | iOS draws items with the system menu UI, which ignores colour. Compose `DropdownMenuItem` takes `elementColors` (text, icons), and selectable items take `colors`.                      |
| Items   | A custom React Native view as an item                     | Not possible                                     | The docs list only Expo UI items: `Button`, `Toggle`, `Picker`, `Section`, `Divider`, menus.                                                                                            |
| Trigger | Any React Native view                                     | Possible                                         | `RNHostView` in SwiftUI, direct children in `MenuView`. Our `Button` can be the trigger.                                                                                                |
| Trigger | System button style (`glass`, `borderedProminent`)        | Possible                                         | iOS, through the `buttonStyle` modifier on `Menu`.                                                                                                                                      |
| Trigger | Icon-only label                                           | Possible                                         | `labelStyle('iconOnly')`, iOS.                                                                                                                                                          |
| Trigger | Tap runs an action, long press opens the menu             | Possible                                         | SwiftUI `Menu` `onPrimaryAction`. `MenuView` has no such prop.                                                                                                                          |
| Trigger | Our own pressed state and haptic on a `Pressable` trigger | Not tried                                        | The Compose `DropdownMenu` takes a React Native trigger through `RNHostView`, with a `Pressable` handling the press. Only the drop-in `MenuView` wrapper claims the gesture on Android. |
| Preview | Custom content above the menu                             | Possible                                         | `ContextMenu.Preview`, iOS only, long press only.                                                                                                                                       |
| Popup   | Background, corner radius, shadow, font                   | iOS: not possible. Android: possible except font | iOS is system drawn, with no props in the docs. Compose `DropdownMenu` takes `color`, `cornerRadius` and `shadowElevation`. Font is not documented either way.                          |
| Popup   | Open it from code                                         | iOS: not possible. Android: possible             | iOS has no API. Compose `DropdownMenu` is controlled by `expanded`, and the drop-in `MenuView` has `ref.show()`.                                                                        |
| Popup   | Open and close callbacks                                  | iOS: not possible. Android: possible             | Not on iOS. Android has `onDismissRequest` on `DropdownMenu`, and `onOpenMenu` and `onCloseMenu` on `MenuView`.                                                                         |
| Popup   | Dark mode follows the app theme                           | Not tried                                        | `MenuView` has `colorScheme` on Android only. For iOS, check `Host` `colorScheme`.                                                                                                      |
| Popup   | Accessibility with VoiceOver and TalkBack                 | Not tried                                        | Also Dynamic Type and right-to-left.                                                                                                                                                    |
| Popup   | Haptic on selecting an action                             | Not tried                                        | The system menu may already play one.                                                                                                                                                   |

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

### Decided direction

`ui-native` gets a `Menu` that takes an `actions` array shaped like `MenuView`'s
(`id`, `title`, `image`, `attributes`, `state`, `subactions`, `displayInline`),
with our own control as the trigger. The item list, not the SwiftUI tree, is the
contract, and it is what the native spec describes. iOS-only extras (preview,
control group, glass trigger) live in a platform file and do not appear in the
shared type.

### FAB

The native `FAB` uses SwiftUI `Menu` on iOS. A tap runs the main action and a
long press opens the menu, through `onPrimaryAction`. This differs from the web
`FAB`, where menu mode opens the menu on a tap, so the difference belongs in the
`native` section of `FABSpec.yaml`.

`MenuView` cannot do this on its own: its props are `actions`, `children`,
`onPressAction`, `shouldOpenOnLongPress` and a few more, with no primary action.
It opens on a tap or on a long press, not both. So the FAB's iOS file calls the
SwiftUI `Menu` directly, the same iOS-only route as the preview and glass
extras.

Android matches iOS, using the Compose primitives directly. The [Compose
DropdownMenu][expo-ui-compose-dropdownmenu] is controlled by an `expanded` flag,
so the FAB owns the state: a tap runs the main action, and a long press sets
`expanded` to `true`. The docs give two ways to get the long press. One is a
`combinedClickable` modifier with `onClick` and `onLongClick` on a Compose
trigger ([Modifiers][expo-ui-compose-modifiers]), which is the documented
"Long-press trigger" example. The other is our own React Native `FAB` as the
trigger, wrapped in `RNHostView`, with a `Pressable` handling the press and long
press. The second keeps the shared recipe, pressed state and haptic, and is the
one to try first. The drop-in `MenuView` is not used for the FAB, because its
wrapper claims the gesture; its docs point to the lower-level `DropdownMenu` for
separate tap and long-press actions.

The Android menu can also take more of our tokens than iOS: `color`,
`cornerRadius` and `shadowElevation` on the popup, and `elementColors` on items.

## ui-core and the native spec section

Options A and C, built for the typography group. Written 2026-12-29.

`@retrojb/ui-core` holds the `tv` instance and the typography recipes, in a tree
that mirrors `packages/ui/src`. A core recipe contains only classes that mean
the same on both renderers. The web `styles.ts` extends it with the browser-only
ones (`tv({ extend })`), so a variant and its default are written once. The web
class output for all 68 typography combinations and `dist/styles.css` were
byte-identical before and after.

A variant that only one renderer draws is still declared in the core, with an
empty class (`measure`, `ordered`), so the props and defaults match. The spec's
`native.api.differences` must then say what the other renderer does with it.

Findings from running it on the iOS simulator:

- `text-code` is `0.9em`, and Uniwind throws "Maximum call stack size exceeded"
  when a `Text` uses it. `theme-native.css` sets `--text-code: 0.9rem`.
- `--font-mono` starts with `ui-monospace`, which React Native does not know, so
  code drew in the proportional font. `--font-mono: Menlo` fixes iOS. Android is
  not set: an `@variant android` block around `@theme` compiled without error
  but, as first written, the monospace font did not take effect on iOS, so it
  was removed. Android needs its own check.
- A nested `Text` draws the fill of inline `Code` but not its border, radius or
  padding. This is recorded in `CodeSpec.yaml`.
- `splitTextClasses` now also moves `font-*`, `leading-*`, `tracking-*` and text
  decorations to the `Text`, because a `View` ignores them.
- React Native's `role="heading"` has no level, so the native headings accept
  `level` and ignore it.

`check:native-contract` (in `packages/ui`) fails when the core recipe, the web
recipe and the spec's `api.variants` disagree, when the core holds a
browser-only class, when a variant with no core class is not explained, or when
a spec lists a native component that is not exported. I broke a core recipe on
purpose to confirm it fails. `CodeSnippet` is `planned` because its copy button
needs a clipboard module.

Not verified: VoiceOver and TalkBack behaviour, the largest accessibility text
sizes, and anything on Android.

### Actions group

Written 2026-12-29. `Button` and `FAB` recipes moved to `@retrojb/ui-core`, with
the web `hover:`, cursor, transition and focus-ring classes in the web layer.
Web output for 608 variant combinations and `dist/styles.css` are unchanged. The
`@retrojb/ui/recipes` subpath, which only existed for the prototype, was
removed, and `check:recipes-entry` became `check:hooks-entry`. The history above
still links to `packages/ui/src/recipes.ts`, which no longer exists.

- The native `Button` now has 0 of 35 classes without a compiled style. It had 9
  of 51 before, all of them the web-only `hover:` and `focus-visible:` ones.
- Apple asks for a 44 pt hit region and Android for 48 dp, and the `sm` and `md`
  heights are 32 and 40. The native `Button` adds a vertical `hitSlop` for both.
  This is not measured on a device.
- `Button`'s spec said `fullWidth` defaults to false while the recipe had no
  default. The contract check found it, and the recipe now sets it.
- `FAB`, `Menu` and `DropdownMenu` were `planned` here and are built in the next
  section.

### Menu and FAB

Written 2026-12-29. Built on `@expo/ui` 58.2.1.

- `Menu` is `MenuView` with an `actions` array of
  `{ id, label, icon, intent, checked, disabled, hidden, actions, inline }`, and
  one `onAction(id)`. `DropdownMenu` is a `Button` that opens a `Menu`, as on
  the web. The popup is system drawn, so their specs have
  `independence.styling: independent` and no core recipe. Decision 7 asked for
  iOS-only extras in a platform file; none is needed yet, because `MenuView`
  already splits by platform.
- `FAB` has three modes. Action and toggle are a React Native `Pressable` on the
  core recipe. Menu mode has one file per platform. `FABMenu.ios.tsx` is a
  SwiftUI `Menu` with `onPrimaryAction` whose label is a React Native view
  hosted through `RNHostView`, so the recipe still draws the button.
  `FABMenu.android.tsx` is a controlled Compose `DropdownMenu` with a
  `Pressable` trigger: `onPress` for the main action and `onLongPress` for the
  menu. `FABMenu.tsx` is the `MenuView` fallback, where a tap opens the menu.
- Icons use the universal `Icon` from `@expo/ui`: an SF Symbol name on iOS and
  an XML drawable on Android. It is a SwiftUI or Compose view, so it needs a
  `Host` and a colour value, read with `useCSSVariable` from the same token as
  the text class. This settles the icon story for `Button`'s `startIcon` too,
  which is not built.
- Rendered on the iOS simulator: both menu triggers, an action FAB, a toggle
  FAB, and an extended menu FAB hosted inside the SwiftUI `Menu`. The Android
  files type-check and bundle.
- Not verified: any tap or long press, the menu popups, whether the hosted FAB
  face lets the SwiftUI `Menu` take the press, whether `Button`'s haptic and
  pressed fill play inside `MenuView`, and everything on Android.
- Android's menu has no checkmark and flattens nested actions, because it uses
  `DropdownMenuItem` and not `DropdownMenuPopup`.
- `FAB`'s core recipe gained `active:` fills. The generated stylesheet did not
  change, because `Button` already emits the same classes.
- The contract check now lets a spec declare
  `independence.styling: independent`, which skips the recipe comparison and
  keeps the file, export and import checks.

### Alerts group

Written 2026-12-30. The recipes for `InlineAlert`, `ToastAlert`, `ProgressBar`,
`Skeleton` and `Banner`, and the tone map, moved to `@retrojb/ui-core`. Native
components exist for all six alerts. The web class sets differ only where a core
recipe says `flex-row` for a row, and `dist/styles.css` is byte-identical.

- A bare `flex` is a row on the web and a column in React Native. The first
  screenshot of `InlineAlert` showed the dismiss button under the text, so the
  core recipes now write `flex-row` wherever a row is meant. The same happened
  to the `Banner` toggle: `flex-row` on a `Pressable` was not applied, so the
  row is a `View` inside it. The reason is not understood.
- `ProgressBar`'s fill is `text-*` plus `bg-current` on the web. React Native
  has no `currentColor`, so the native layer adds `bg-*` per tone.
- `Skeleton` pulses its opacity, because there is no CSS gradient or keyframe.
  The indeterminate bar, the pulse and the skeleton stop under Reduce Motion,
  through `useReducedMotion`.
- `BrowserAlert` is `Alert.alert` from React Native, so it is independent of any
  recipe. The system draws it, and only `danger` shows, as a destructive button.
- iOS has no live regions, so a string message is spoken with
  `announceForAccessibility`. Android uses `accessibilityLiveRegion`.
- `resolveProgress` and `formatPercent` are now shared code in the core, with
  four unit tests.
- Rendered on the iOS simulator in light and dark: four tones with dismiss
  buttons, the banner, determinate and indeterminate bars, skeletons and a
  toast.
- Not verified: the announcements, the system alert, the pulse and the
  indeterminate animation in motion, Reduce Motion, VoiceOver, TalkBack, and
  everything on Android.

### Containers group

Written 2026-12-30. The recipes for `Accordion`, `DynamicContainer`, the card
family, `Drawer` and `Modal` moved to `@retrojb/ui-core`. Native components
exist for all seven. The generated web stylesheet differs by one rule: a bare
`.-inset-px` that was only ever mentioned in a comment of the old card recipe.
The class sets differ by `flex-row` on the card footer, and by `border-0` on a
divided accordion item, which was redundant.

- **Container queries do not work in Uniwind 1.14.1.** A box inside a 360 pt
  `@container` stayed in its narrow style under `@xs:` on the iOS simulator. The
  first probe used `@md:` and was inconclusive, because `@md` is 28rem (448 pt)
  and no phone held upright is that wide. The native card and `DynamicContainer`
  measure with `onLayout` and compare against `CONTAINER_BREAKPOINTS` from the
  core. The measured card switches to a row at 480 pt (seen on the simulator),
  so a horizontal card stays vertical on a phone held upright. That follows the
  web's 28rem.
- **`text-title-lg` is not a type role.** The core and web card recipe used it
  for the title. It set no size, and tailwind-merge read it as a colour, so it
  also dropped `text-foreground`. The web hid this because the title inherits
  the card's colour. A native `Text` inherits nothing and drew black in dark
  mode. Fixed in the core: `size="md"` is `text-title-md` and `size="sm"` is
  `text-title-sm`, which is what the type scale in the tokens file says for
  component titles. The web card title now has a size it did not have before.
- **`h-full` on a card stretched it** inside a parent with no height, so the
  native root says `h-auto`.
- **A pressable parent hides its children from a screen reader.** The
  interactive card cannot be one `Pressable` with the actions inside, as the web
  stretched link allows. The pressable region is the media and text, and the
  actions sit under it. In a horizontal card the actions run under the media
  too.
- **Text children arrive as arrays.** `Presses: {count}` is
  `["Presses: ", "1"]`, so `typeof children === "string"` is false and React
  Native throws when the strings are not in a `Text`. `isTextContent` checks
  every child.
- **A card in a sheet drops its shadow** through `OverlaySurfaceContext`, which
  the sheet sets. It is the native version of `in-data-[surface=overlay]`.
- **Sheets.** `Drawer` and `Modal` use Expo UI's `BottomSheet`, with
  `containerColor` read from `--color-surface-overlay` through `useCSSVariable`.
  That closes the first item in [Still open](#still-open): the colour shows in
  dark mode. `Drawer` `size` maps to snap points: `sm` half, `md` half and full,
  `lg` full. `Modal` has no snap points and opened at about half the screen on
  iOS, so it does not size to its content. `contentPadding={0}` gave a content
  area narrower on one side, so it is left unset.
- **The spec prose is scanned by Tailwind.** `*Spec.yaml` sits under `src`, so a
  class name written in a spec description became a generated rule. One alert
  spec did this and was reworded.
- Not verified: `dismissOnBackdropClick` on iOS, `aria-label` on a sheet with a
  screen reader, VoiceOver and TalkBack on the accordion and cards, a card's
  pressed fill, the press count, and everything on Android. The `Modal` and
  `Drawer` were seen presented on iOS only.

### Forms group

Written 2026-12-30. The recipes for `Field`, `Input`, `Checkbox`,
`CheckboxGroup`, `Radio`, `RadioGroup`, `Toggle`, `SegmentedControl` and
`ComboBox` moved to `@retrojb/ui-core`, and native components exist for those
and for `SearchBox`. `numberInput`, `rating` and `slider` came last (see Number,
rating and slider), and `avatarEditor` and `fileUpload` are under Pickers. The
web class sets of the nine recipes are identical over 513 variant combinations,
apart from `flex-row` added to the core where a row is meant, and the generated
stylesheet differs only by the `.-inset-px` rule noted under containers.

- **How the split was done.** A script partitioned each class string into the
  classes that mean the same in React Native and the ones that need a browser,
  wrote the first to the core and the second to the web file, and kept the
  comments in both. The comments about web-only behaviour are now in the core
  too, and some are out of place there.
- **Most of these recipes are input state.** `checked:`, `indeterminate:`,
  `user-invalid:`, `peer-*`, `has-[]`, `col-start-1` and `forced-colors:` are
  how the web draws a checkbox on a native `<input>`. The core keeps the box,
  the border, the sizes and the text. The native component draws the checked
  fill, the mark, the disabled dimming and the focus border itself, as classes
  it adds from state.
- **Order matters when a recipe extends another.** A child's variant keys come
  first when tailwind-variants merges, and tailwind-merge keeps the later of two
  conflicting classes. The first split dropped `leading-normal` from a textarea
  because `size` moved after `multiline`. The web layer now lists every variant,
  in the core's order, even with no web class.
- **`w-fit` and `justify-self-start` are not supported by Uniwind**, so they
  moved to the web layer. `check:bundle` found both.
- **`hidden` is a state, not a style.** The radio dot was `hidden` until
  `peer-checked:block`. In the core it would have hidden the dot always, so it
  is web-only.
- **iOS ignores `numberOfLines` for a multiline field's height.** The native
  textarea sets a minimum height from the row count and a 20 pt line.
- **Native `ComboBox` and `useComboBox`.** The filter moved to the core, where
  both hooks use it. The native hook keeps the state and the races: remote
  search with a debounce, an abort and an out-of-order guard, the result cap,
  the typed text against the committed value, the blur behaviours, and the
  debounced status message. It leaves out the keyboard contract, `autocomplete`
  `both`, the hidden input and the DOM reads. The list sits in the page flow
  under the field, because a touch outside a parent's bounds is not delivered on
  Android. A blur waits 150 ms before closing the list, and a press on an option
  cancels the wait, because pressing an option blurs the input first. The hook
  is tested through server rendering for its first-render state (8 tests); the
  blur wait, the search race and the announcements are not tested.
- **The HIG disagrees with the web `Toggle` on iOS.** It says to use the switch
  style only in a list row, and a toggle-like button elsewhere. The combo box
  and the checkbox are macOS controls with no iOS counterpart. These are drawn
  by the library. Decision 17: keep them as web-parity controls.
- **Not verified:** a press on any control (the simulator cannot be tapped), the
  announcements, the blur wait, VoiceOver and TalkBack, `Intl.Collator` in the
  filter on Hermes, and everything on Android.

### Number, rating and slider

Written 2026-12-31. These complete the forms group: all fifteen form components
now have a native counterpart.

- **Shared with the web:** parsing typed text, rounding and clamping to the
  step's decimals, snapping a dragged value to the step, and the position as a
  percentage. `clampNumber` does not snap: with step 1 a typed 2.5 becomes 3.
- **`NumberInput`.** A draft string is held until blur or the return key, then
  parsed and clamped, as on the web. A held button repeats after 400 ms and then
  every 60 ms. The stacked buttons needed `self-stretch`, because `w-full`
  inside a parent with no width resolved to the button's own width.
- **`Rating`.** Stars are text glyphs in `radio` pressables. The thumbs are up
  and down triangles, not thumbs, because this package has no icon set.
- **`Slider`.** A `PanResponder` on the rail measures the rail in window
  coordinates when a touch starts and moves the nearest thumb, with a 48 pt
  control in place of the web's 24 px. Each thumb is an `adjustable` element, so
  VoiceOver changes it by a step with its own swipe.
- **The same two layout gaps as before.** `row` and `header` slots written as a
  bare `flex` stacked their children in a column, until `flex-row` was added to
  the core.
- **Not verified:** a drag on the slider, a press on any control, the repeating
  button, the range slider and the disabled slider (off screen in the
  screenshot), VoiceOver and TalkBack, and everything on Android.

### Tab navigation

Written 2026-12-31. The first navigation component is native only: the web
`TabGroup`, `SideNav` and `AppHeader` are not ported.

- **Choice.** The options were Expo UI's SwiftUI `TabView` with a Compose
  `NavigationBar`, `expo-router/native-tabs`, or tabs the library draws. Expo UI
  has no content switching on Android and untested React Native children inside
  SwiftUI tabs, so the app uses `expo-router/native-tabs` (decision 19). It adds
  `expo-router`, `react-native-screens`, `react-native-safe-area-context`,
  `expo-linking` and `expo-constants` to the app.
- **`TabNavigation`.** It takes the tabs as data (`name`, `label`, `icon` with
  an SF Symbol and a Material Symbol, and optional badge) and draws `NativeTabs`
  with the selected and muted colours from the tokens. `NativeTabs` reads its
  `Trigger` children by type, so a wrapper component around a `Trigger` would
  not be seen.
- **Entry point.** `TabNavigation` imports `expo-router`, an optional peer, so
  it is exported from `@retrojb/ui-native/navigation` and not the package entry
  point. `package.json` gained an `exports` map for that.
- **The lab.** Five tabs: Actions (buttons, menu and FAB), Alerts, Containers
  (containers, overlays), Forms, and More (paragraph, typography, shadows,
  density, probes). There are 11 sections, not 14. `EXPO_PUBLIC_SECTION` still
  selects a section, and the layout opens the tab that holds it, because the
  screenshot script cannot tap.
- **Seen on the iOS simulator:** the system tab bar in light and dark, the
  selected tab, and three tabs opening from `EXPO_PUBLIC_SECTION`. The bar
  floats over the page, so each page has 112 pt of bottom padding.
- **Not verified:** pressing a tab, Android, VoiceOver and TalkBack, the Android
  selected indicator colour, and `sidebarAdaptable` on iPad. There is no spec or
  unit test yet, because the contract and the spec checks assume a web
  counterpart.

### Pickers

Written 2026-12-31. `FileUpload`, `AvatarEditor` and the `Avatar` they need (a
content component, migrated only because the editor draws one) have core recipes
and native components.

- **What the picker options were, and the choice.** `expo-image-picker` for the
  photo library, with its crop screen through `allowsEditing`, and
  `expo-document-picker` for files. Both are in Expo Go. A custom crop screen
  was the third option and was not built.
- **Shared with the web:** the type, size and count checks, the byte formatter,
  the default words, the avatar editor's default accept list and size limit, and
  the initials rule. `validateFiles` is generic over `{ name, type, size }`,
  because a phone has no `File`. `validateFileUrl` stays in the web package,
  because it needs `URL`.
- **The pickers load lazily.** A static import of `expo-image-picker` would make
  every app that uses this package install it. They are imported when a picker
  opens, and both are optional peer dependencies.
- **The crop differs from the web.** The system screen replaces the crop and
  zoom dialog. On iOS its rectangle is always a square, and on Android the shape
  can be oval. `outputSize` and `outputType` do not apply, because the system
  chooses the output.
- **No drag and drop.** The `dropzone` variant is a dashed frame round the
  button.
- **An asset may have no MIME type.** The picker can return none, which would
  fail an `image/png` accept list, so `mimeFromName` fills it from the extension
  for images. Unit-tested.
- **Not verified:** opening either picker, choosing a file, the crop screen, the
  permission prompts, the menu on the avatar, the announcements and everything
  on Android. The simulator cannot be driven to pick a file, so only the resting
  states were seen.

## Decisions

Answers to the questions this research raised, as given on 2026-12-29 and
2026-12-30.

| #   | Question                                                        | Decision                                                                                                                                                                               |
| --- | --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Web-only classes in shared recipes: keep, or a web-only layer?  | Move them into a web-only layer. Option A needs this first.                                                                                                                            |
| 2   | Free Uniwind or Pro?                                            | Free.                                                                                                                                                                                  |
| 3   | Which components go first?                                      | Migrate the atoms. `Drawer` becomes a native bottom sheet, probably shared with `ComboBox`.                                                                                            |
| 4   | How should `useComboBox` split?                                 | Keep the existing DOM hook in `@retrojb/ui` and write a native one in `@retrojb/ui-native`.                                                                                            |
| 5   | What goes in the spec's `native` section?                       | API signature differences, accessibility criteria, and whether the component uses independent hooks or styling. Platform guidance comes first, WCAG second.                            |
| 6   | Which colour should the bottom sheet surface use?               | `containerColor` uses the `surface-overlay` token from the theme.                                                                                                                      |
| 7   | What shape should the native menu API take?                     | Follow `MenuView`: an `actions` array, with iOS-only extras in a platform file.                                                                                                        |
| 8   | How do we handle what `ContextMenu` cannot customise?           | Track it. The [customisation tracker](#customisation-tracker) marks what is possible, not possible and not tried, for later iterations.                                                |
| 9   | What opens on a FAB?                                            | SwiftUI `Menu` with `onPrimaryAction`: tap runs the main action, long press opens the menu. It goes into the native `FAB`.                                                             |
| 10  | Select menus                                                    | A token-styled trigger over the shared `Menu`, with a checkmark on the selected action, rather than the universal `Picker`.                                                            |
| 11  | How does the FAB behave on Android?                             | The same as iOS: a tap runs the main action and a long press opens the menu. It uses the Compose primitives directly (controlled `DropdownMenu` with our own trigger), not `MenuView`. |
| 12  | Where do shared recipes live?                                   | `@retrojb/ui-core`, with the web `styles.ts` extending each recipe with browser-only classes. Typography is moved first.                                                               |
| 13  | How do containers answer container queries?                     | Uniwind does not, so the native card and `DynamicContainer` measure with `onLayout` and compare with `CONTAINER_BREAKPOINTS` in the core. Tested first, as agreed.                     |
| 14  | What are `Drawer` and `Modal` on a phone?                       | Both are the Expo UI bottom sheet. `Drawer` `size` picks snap points, `side` is ignored, and `resizable` is deferred. `Modal` `size` is ignored.                                       |
| 15  | How does the native `ComboBox` list open?                       | In the page flow under the field, not floating, and not in the bottom sheet. Touches outside a parent are lost on Android, and a sheet would cover the field while typing.             |
| 16  | Does `useComboBox` share code between web and native?           | Only the filter, which moved to the core. The two hooks are independent, as decision 4 says.                                                                                           |
| 17  | Should `Toggle`, `Checkbox` and `ComboBox` follow iOS patterns? | No. They stay web-parity controls drawn by the library, even though the HIG limits the switch to list rows and treats the checkbox and combo box as macOS controls.                    |
| 18  | How are `FileUpload` and `AvatarEditor` built?                  | With `expo-image-picker` and `expo-document-picker`, loaded when a picker opens. The system crop screen replaces the web crop dialog.                                                  |
| 19  | How are tabs built?                                             | `expo-router/native-tabs`, through `TabNavigation` in `@retrojb/ui-native/navigation`, with file-based routes in the lab app. Native only: the web components are not ported.          |

## Still open

1. **Reading the overlay colour for the sheet.** Built for `Drawer` and `Modal`,
   and the colour was seen in dark mode on iOS. The light-mode sheet was white.
   Not checked on Android.
2. **FAB long press on Android.** Decision 11 settles the direction. What is
   unchecked: whether a `Pressable`'s `onLongPress` inside `RNHostView` reaches
   the controlled `DropdownMenu` (the docs show `onPress` there, and
   `combinedClickable` on a Compose trigger), where the popup anchors under a
   FAB pinned to a corner, and whether TalkBack announces the long-press action.
3. **Native `Menu` type.** The exact `actions` type, how icons are named across
   platforms (SF Symbol name on iOS, image source on Android), and whether the
   trigger keeps our pressed state and haptic on Android.
4. **The `native` section of the spec.** Decision 5 names the contents. The
   schema change, and a CI check that native variant keys and defaults match the
   web spec, are not written.
5. **The tracker's "not tried" rows.** Dark mode in the popup, VoiceOver and
   TalkBack, Dynamic Type, right-to-left, and a haptic on selecting an action.
6. **Drawer mapping.** `size` chooses the snap points (decision 14). Still open:
   whether that mapping is right for the product, and what iOS does for
   `dismissOnBackdropClick`.
7. **Menus and sheets on Android** were not run. All Android notes in this
   document come from the Expo docs.

---

author: John Baltes

updated: 2026-12-31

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
- [Expo UI Compose DropdownMenu][expo-ui-compose-dropdownmenu], read 2026-12-29
- [Expo UI Compose Modifiers][expo-ui-compose-modifiers], read 2026-12-29
- [Expo UI Compose FloatingActionButton][expo-ui-compose-fab], read 2026-12-29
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
[expo-ui-compose-dropdownmenu]:
  https://docs.expo.dev/versions/latest/sdk/ui/jetpack-compose/dropdownmenu/
[expo-ui-compose-modifiers]:
  https://docs.expo.dev/versions/latest/sdk/ui/jetpack-compose/modifiers/
[expo-ui-compose-fab]:
  https://docs.expo.dev/versions/latest/sdk/ui/jetpack-compose/floatingactionbutton/
[ui-native]: ../../packages/ui-native
[native-app]: ../../apps/retrojb-native-ui
