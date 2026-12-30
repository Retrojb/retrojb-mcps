---
"@retrojb/ui": minor
"@retrojb/tokens": minor
---

Add the `@retrojb/ui/recipes` subpath, which exports `buttonStyle`, `paragraphStyles` and the `tv`, `cn` and `cx` helpers without importing any component, so a renderer with no DOM can reuse them. Fix `@retrojb/ui/hooks`, which pointed at a `dist/hooks/index.js` that was never built and had no `default` export condition; it now exports `useControllableState`, `useFieldIds` and `useIsomorphicLayoutEffect`. Add `check:recipes-entry`, which fails when either subpath reaches a component or an unlisted import.

Split `theme.css` into `theme-tokens.css` (the token mapping) and `theme-motion.css` (the `animate-*` utilities and keyframes). `@retrojb/ui/theme.css` still imports both, so web output is unchanged, and `@retrojb/ui/theme-tokens.css` is new for renderers that cannot run the keyframes.

Add `@retrojb/tokens/native.css`, the same colour tokens as `index.css` written as `@variant light` and `@variant dark` blocks instead of `light-dark()`, which Uniwind cannot convert.

Add `@retrojb/ui/theme-native.css`, native-only overrides for `theme-tokens.css`. It restates the six `--shadow-*` roles without their `var()` fallbacks, which Tailwind's shadow utility turns into an invalid `boxShadow` under Uniwind.

`Button` gains `active:` fills for each intent, repeating its `hover:` fill, so a pressed button changes on touch screens and in React Native, where there is no hover. Every pairing is one the contrast gate already measures.

Add `@retrojb/tokens/density.json`, the three `--space-*` scales as pixel numbers, for apps that set density at runtime.
