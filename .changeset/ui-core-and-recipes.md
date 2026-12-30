---
"@retrojb/ui": minor
"@retrojb/tokens": minor
"@retrojb/ui-core": minor
---

Fix `@retrojb/ui/hooks`, which pointed at a `dist/hooks/index.js` that was never built and had no `default` export condition; it now exports `useControllableState`, `useFieldIds` and `useIsomorphicLayoutEffect`. Add `check:hooks-entry`, which fails when the subpath reaches a component or an unlisted import.

Split `theme.css` into `theme-tokens.css` (the token mapping) and `theme-motion.css` (the `animate-*` utilities and keyframes). `@retrojb/ui/theme.css` still imports both, so web output is unchanged, and `@retrojb/ui/theme-tokens.css` is new for renderers that cannot run the keyframes.

Add `@retrojb/tokens/native.css`, the same colour tokens as `index.css` written as `@variant light` and `@variant dark` blocks instead of `light-dark()`, which Uniwind cannot convert.

Add `@retrojb/ui/theme-native.css`, native-only overrides for `theme-tokens.css`. It restates the six `--shadow-*` roles without their `var()` fallbacks, which Tailwind's shadow utility turns into an invalid `boxShadow` under Uniwind.

`Button` gains `active:` fills for each intent, repeating its `hover:` fill (now kept in its web layer), so a pressed button changes on touch screens and in React Native, where there is no hover. Every pairing is one the contrast gate already measures.

Add `@retrojb/tokens/density.json`, the three `--space-*` scales as pixel numbers, for apps that set density at runtime.

Add `@retrojb/ui-core`, the renderer-neutral core of `@retrojb/ui`: the `tv` instance and the typography recipes, with no DOM, React or React Native import. `Button`, `FAB`, `InlineAlert`, `ToastAlert`, `ProgressBar`, `Skeleton`, `Banner`, `Paragraph`, `PageHeading`, `ProductHeading`, `SectionHeading`, `SubHeading`, `TitleHeading`, `Emphasis`, `Strong`, `Reference`, `List`, `Code` and `CodeBlock` now extend their recipe from the core and add only the browser-only classes (`text-pretty`, `wrap-break-word`, `max-w-prose`, `marker:`, the focus ring). Their class output and `dist/styles.css` are unchanged. `HeadingLevel` and `HeadingSize` are now defined in the core and re-exported. Consumers who scan the library's classes with their own Tailwind `@source` should add `@retrojb/ui-core/dist` beside `@retrojb/ui/dist`.

Add an optional `native` section to the component spec schema and `check:native-contract`, which fails when the core recipe, the web recipe and the spec's `api.variants` disagree, when the core holds a browser-only class, or when a spec says a native component exists that does not. The typography specs carry the section.

`FAB` gains `active:` fills for each intent, repeating its `hover:` fill, for the same reason as `Button`. The generated stylesheet is unchanged, because `Button` already emits both classes.

The alert recipes (`InlineAlert`, `ToastAlert`, `ProgressBar`, `Skeleton`, `Banner`) and the shared tone map moved to `@retrojb/ui-core` in the same way, with the browser-only classes in the web layer. Where a bare `flex` meant a row, the core recipes now say `flex-row`, because React Native's `flex` is a column; the generated stylesheet is unchanged. `resolveProgress` and `formatPercent` for `ProgressBar` are now exported from `@retrojb/ui-core`, and `IProgressBarValue` is re-exported from `@retrojb/ui`. `InlineAlertLiveness` and `BannerLiveness` are aliases of the core's `AlertLiveness`. The spec schema gains `api.computedVariants`.
