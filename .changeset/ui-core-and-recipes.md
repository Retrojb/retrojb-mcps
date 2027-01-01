---
"@retrojb/ui": minor
"@retrojb/tokens": minor
"@retrojb/ui-core": minor
---

Fix `@retrojb/ui/hooks`, which pointed at a `dist/hooks/index.js` that was never
built and had no `default` export condition; it now exports
`useControllableState`, `useFieldIds` and `useIsomorphicLayoutEffect`. Add
`check:hooks-entry`, which fails when the subpath reaches a component or an
unlisted import.

Split `theme.css` into `theme-tokens.css` (the token mapping) and
`theme-motion.css` (the `animate-*` utilities and keyframes).
`@retrojb/ui/theme.css` still imports both, so web output is unchanged, and
`@retrojb/ui/theme-tokens.css` is new for renderers that cannot run the
keyframes.

Add `@retrojb/tokens/native.css`, the same colour tokens as `index.css` written
as `@variant light` and `@variant dark` blocks instead of `light-dark()`, which
Uniwind cannot convert.

Add `@retrojb/ui/theme-native.css`, native-only overrides for
`theme-tokens.css`. It restates the six `--shadow-*` roles without their `var()`
fallbacks, which Tailwind's shadow utility turns into an invalid `boxShadow`
under Uniwind.

`Button` gains `active:` fills for each intent, repeating its `hover:` fill (now
kept in its web layer), so a pressed button changes on touch screens and in
React Native, where there is no hover. Every pairing is one the contrast gate
already measures.

Add `@retrojb/tokens/density.json`, the three `--space-*` scales as pixel
numbers, for apps that set density at runtime.

Add `@retrojb/ui-core`, the renderer-neutral core of `@retrojb/ui`: the `tv`
instance and the typography recipes, with no DOM, React or React Native import.
`Button`, `FAB`, `InlineAlert`, `ToastAlert`, `ProgressBar`, `Skeleton`,
`Banner`, `Paragraph`, `PageHeading`, `ProductHeading`, `SectionHeading`,
`SubHeading`, `TitleHeading`, `Emphasis`, `Strong`, `Reference`, `List`, `Code`
and `CodeBlock` now extend their recipe from the core and add only the
browser-only classes (`text-pretty`, `wrap-break-word`, `max-w-prose`,
`marker:`, the focus ring). Their class output and `dist/styles.css` are
unchanged. `HeadingLevel` and `HeadingSize` are now defined in the core and
re-exported. Consumers who scan the library's classes with their own Tailwind
`@source` should add `@retrojb/ui-core/dist` beside `@retrojb/ui/dist`.

Add an optional `native` section to the component spec schema and
`check:native-contract`, which fails when the core recipe, the web recipe and
the spec's `api.variants` disagree, when the core holds a browser-only class, or
when a spec says a native component exists that does not. The typography specs
carry the section.

`FAB` gains `active:` fills for each intent, repeating its `hover:` fill, for
the same reason as `Button`. The generated stylesheet is unchanged, because
`Button` already emits both classes.

The alert recipes (`InlineAlert`, `ToastAlert`, `ProgressBar`, `Skeleton`,
`Banner`) and the shared tone map moved to `@retrojb/ui-core` in the same way,
with the browser-only classes in the web layer. Where a bare `flex` meant a row,
the core recipes now say `flex-row`, because React Native's `flex` is a column;
the generated stylesheet is unchanged. `resolveProgress` and `formatPercent` for
`ProgressBar` are now exported from `@retrojb/ui-core`, and `IProgressBarValue`
is re-exported from `@retrojb/ui`. `InlineAlertLiveness` and `BannerLiveness`
are aliases of the core's `AlertLiveness`. The spec schema gains
`api.computedVariants`.

The containers recipes (`Accordion`, `DynamicContainer`, `Card`, `GraphicCard`,
`InteractiveCard`, `Drawer` and `Modal`) moved to `@retrojb/ui-core` in the same
way, with `@container`, `@md:`, hover, focus, transition and dialog classes in
the web layer. `@retrojb/ui-core` also exports `CONTAINER_BREAKPOINTS`. `Drawer`
and `Modal` take their heading classes from a new `title` slot instead of a
literal in the component, which adds `text-foreground` to that heading. Fix the
card title, which used `text-title-lg`, a class that is not a type role: it set
no size and made tailwind-merge drop `text-foreground`. `size="md"` is now
`text-title-md` and `size="sm"` is `text-title-sm`, so a card title is larger
than the inherited body size. The spec schema gains `api.computedVariants`, and
`check:native-contract` accepts a spec default that the recipe leaves open.

The forms recipes (`Field`, `Input`, `Checkbox`, `CheckboxGroup`, `Radio`, `RadioGroup`, `Toggle`, `SegmentedControl` and `ComboBox`, which `SearchBox` also uses) moved to `@retrojb/ui-core`, with every class that reads an input's own state (`checked:`, `user-invalid:`, `peer-*`, `has-[]`), the grid cell, the cursor, transitions, focus ring and forced-colors in the web layer. The combobox matcher (`comboBoxFilter` and `highlightSegments`) moved to `@retrojb/ui-core` too, and `@retrojb/ui` re-exports it from `lib/filter`. The core adds `flex-row` where a row is meant, with the generated stylesheet unchanged. The spec schema gains `native.files.webStyles`, and `check:native-contract` treats a boolean variant a spec lists as `[true]` as matching.

`FileUpload`, `AvatarEditor` and `Avatar` moved their recipes to `@retrojb/ui-core`. The file checks (`matchesAccept`, `validateFiles`, `formatBytes`), the default words of `FileUpload` and `AvatarEditor`, the avatar editor's default limits and `initialsFor` are now exported from `@retrojb/ui-core`, and the web components import them, so both renderers use one copy. `FileUpload`'s `validateFiles` and `IFileRejection` keep their web signatures. `@retrojb/ui-native` gains optional peer dependencies on `expo-image-picker` and `expo-document-picker`, imported only when a picker opens.

`NumberInput`, `Rating` and `Slider` moved their recipes to `@retrojb/ui-core`, which completes the forms group. The number helpers they share (`decimalsOf`, `parseNumber`, `clampNumber`, `snapToStep` and `percentOf`) are exported from `@retrojb/ui-core`, and the web `NumberInput` and `Slider` import them in place of their local copies, with no change in behaviour.
