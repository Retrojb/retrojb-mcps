# @retrojb/ui-core

The renderer-neutral core of `@retrojb/ui`: the tailwind-variants recipes, their
variant types and the `tv` instance. `@retrojb/ui` (web) and
`@retrojb/ui-native` (React Native) both build on it, so a component's variants,
defaults and shared classes are written once.

The source tree mirrors `packages/ui/src`, so a recipe sits at the same path in
both packages.

## What goes here

- A recipe holds only the classes that mean the same on the web and in React
  Native. A browser-only class (`text-pretty`, `wrap-break-word`, `marker:`,
  `focus-visible:`) goes in the web package's `styles.ts`, which extends the
  recipe from here. A React Native-only class goes in the native package's.
- A variant is declared here whenever either renderer accepts it, with an empty
  class when only one of them renders it. The prop names and defaults then stay
  identical.
- No import of `react`, `react-dom`, `react-native` or a `.tsx` file.
  `npm run check:pure` fails the build otherwise, and `tsconfig.json` has no DOM
  library.

`check:native-contract` in `packages/ui` compares each recipe here with the web
recipe and with the `native` section of the component spec.
