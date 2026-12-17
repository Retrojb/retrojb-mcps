---
"@retrojb/ui": minor
---

Add `AppHeader` and `SideNav`, the app navigation pair.

`AppHeader` (with `AppHeaderNavItem`) is the bar across the top of an app: a logo at the start, links in the centre and a user section at the end. Below `collapseBelow` (default `md`), or always with `variant="compact"`, it shows a menu button, a centred logo and the user section. `sticky` is an opt-in prop.

`SideNav` (with `SideNavSection` and `SideNavItem`) holds the same links in a drawer the menu button opens, and pins them beside the content from `pinnedFrom` up. Pass its `id` to the header's `menuControls`.

Fix `Drawer` staying open, invisible, after a close by backdrop click or by `onOpenChange(false)`. The close waited for a `transform` transition, but the panel slides with the `translate` property, so the dialog was never closed and blocked the page. Escape was not affected.

Fix a closed `Drawer` staying in the tab order. Its `flex` class beat the browser's `dialog:not([open]) { display: none }`, so a closed drawer sat off-screen with its controls still focusable. It is now hidden while closed, and slides in from `@starting-style`.
