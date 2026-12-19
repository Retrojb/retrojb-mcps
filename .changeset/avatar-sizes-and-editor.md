---
"@retrojb/ui": minor
---

BREAKING: `Avatar` sizes are now 40px (`sm`), 56px (`md`) and 72px (`lg`), each 16px larger than the last, and `elevated` now defaults to `true` (the `raised-1` shadow); pass `elevated={false}` for a flat avatar. `Skeleton`'s circle sizes follow. `AppHeader`'s examples use `size="sm"` (40px), so the bar keeps its height.

`DropdownMenu` takes `trigger` and `triggerClassName`: custom trigger content, such as a decorative `Avatar`, drawn inside the menu's own button and named by `label`. The Avatar and AppHeader docs show it opening a user settings menu. `Menu` is unchanged; its shared `menuStyles` gains a `customTrigger` slot.

Add `AvatarEditor`: an avatar that opens a menu to upload, replace or remove a photo, with a dialog to crop and zoom it. `onImageChange` receives the cropped square as a `File`, or `null` on remove. Controlled with `src`, uncontrolled with `defaultSrc`. Files are checked against `accept` and `maxSize` first.

Fix `Modal`: a closed modal is now `display: none`, instead of sitting invisible over the page taking clicks and focus, and a modal closed from code (a Cancel button, `open={false}`) now finishes closing. It waited for a `transform` transition, but Tailwind 4's `scale-95` transitions `scale`.
