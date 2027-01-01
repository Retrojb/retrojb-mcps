# Native icons

How icons are chosen and changed in `@retrojb/ui-native` and the lab app. The
native package has no icon library. Each platform draws its own symbols, so an
icon is a name, or an image source, that the system resolves.

- [Where an icon is set](#where-an-icon-is-set)
- [Change an icon](#change-an-icon)
- [Example: the Edit icon](#example-the-edit-icon)
- [Differences from the web](#differences-from-the-web)
- [Checking the result](#checking-the-result)

## Where an icon is set

| Component              | Prop                                | iOS               | Android                                                         |
| ---------------------- | ----------------------------------- | ----------------- | --------------------------------------------------------------- |
| `DropdownMenu` actions | `icon` on each action               | an SF Symbol name | an image source, for example a `require()`d XML vector drawable |
| `FAB`                  | `icon`                              | an SF Symbol name | an XML vector drawable                                          |
| `TabNavigation`        | `icon.sf` and `icon.md` on each tab | an SF Symbol name | a Material Symbol name                                          |

A string passed where Android expects an image source is ignored, so a menu
action given only an SF Symbol name has no icon on Android. Pass both with
`Icon.select` from `@expo/ui` when the Android icon matters.

## Change an icon

1. Find the symbol. Open Apple's [SF Symbols][sf-symbols] app and search by name
   or by meaning. For Android tabs, search the [Material
   Symbols][material-symbols] catalogue.
2. Use the symbol's exact name, for example `pencil.line`. Names are lower case,
   dotted, and the variants (`.fill`, `.circle`) are part of the name.
3. Put the name in the `icon` prop from the table above.
4. Run `npm run check-types` in `apps/retrojb-native-ui`. The props are typed
   with the SF Symbols 7 names, so a misspelt name fails. `pencil.lin` is
   rejected with "Did you mean pencil.line".
5. Look at it on a simulator. The type check confirms the name exists, not that
   it looks right.

A symbol newer than the device's iOS version draws nothing. The name type covers
SF Symbols 7, so check a symbol's "available since" note in the SF Symbols app
against the oldest iOS the app supports.

## Example: the Edit icon

The lab's Edit items used the SF Symbol `pencil`. They now use `pencil.line`,
the closest match to Lucide's `pencil-line`, which the web components use.

```tsx
// apps/retrojb-native-ui/src/ActionsLab.tsx
const ACTIONS = [
  { id: "edit", label: "Edit", icon: "pencil.line" },
  { id: "pin", label: "Pin", icon: "pin", checked: true },
];
```

The same change is in `OverlayLab.tsx`, where the field is named `image` because
it is passed to the menu directly.

## Differences from the web

- Web icons are Lucide components, imported from `@retrojb/ui/icons`
  (`PencilLine`). Native icons are system symbols. `pencil.line` and Lucide's
  `pencil-line` are similar but not the same drawing, and no shared name maps
  one to the other. Each place that shows an icon in both needs a choice made
  twice.
- A symbol follows the platform: weight, size and colour come from the system
  and from the text around it.
- No Android icon is set for the lab's menus. Adding one means writing a vector
  drawable or picking a Material Symbol exported as one. That is not done.

## Checking the result

- `npm run check-types -w @retrojb/retrojb-native-ui` for the name.
- `node scripts/screenshot.mjs actions light <name>` in the app for the screen.
  The simulator cannot be tapped from the script, so an icon inside a menu that
  opens on press cannot be captured this way. Look at the open menu by hand.

---

author: John Baltes

updated: 2026-12-31

---

[sf-symbols]: https://developer.apple.com/sf-symbols/
[material-symbols]: https://fonts.google.com/icons
