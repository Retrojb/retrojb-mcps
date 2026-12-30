# @retrojb/ui-native

React Native counterpart of `@retrojb/ui`, styled with Uniwind. Private and a
prototype: it builds on the recipes in `@retrojb/ui-core`, in a source tree that
mirrors `packages/ui/src`, and adds no native dependency to `@retrojb/ui`.

Research and decisions: `project-docs/research/react-native-ui-library.md`.

## What is here

- The typography group and `Button`, each on its recipe in `@retrojb/ui-core`. A
  spec's `native` section says what differs from the web component.
- `splitTextClasses`, which moves `text-*` classes from the pressable onto the
  `Text`, because React Native does not inherit text styles.
- `global.css`, the Uniwind entry used by `generate-artifacts`. The real entry
  is in `apps/retrojb-native-ui/src/global.css`.
- `scripts/audit-classes.mjs`, a static report of recipe classes React Native
  may not honour.

## Commands

```sh
npm run build -w @retrojb/ui         # the subpaths read from dist
npm run check-types -w @retrojb/ui-native
npm test -w @retrojb/ui-native
npm run audit:classes -w @retrojb/ui-native
npx uniwind generate-artifacts --css ./global.css --dts ./uniwind-types.d.ts
```

## What is not verified

Metro bundles the app and the compiled stylesheet has been read (see the
research doc), but nothing has run on a simulator or device. Not yet known:

- What each style renders as, and whether React Native applies `cursor-*`,
  `transition-*` and `outline-*`.
- Dark mode. It is blocked: the token files use `light-dark()`, which Uniwind
  compiles to `#000000`.
- Press feedback. The recipe has `hover:` fills only, and Uniwind drops them.
- VoiceOver and TalkBack behaviour.

Run the Expo app in `apps/retrojb-native-ui` to look at these.
