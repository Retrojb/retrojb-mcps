---
"@retrojb/ui": minor
---

Add `Accordion` and `AccordionItem`: headings that each show or hide a panel, following the APG Accordion pattern. `type` is `multiple` (default) or `single`, and `value` is an array of open item values in both modes, controllable with `value` and `onValueChange`.

`SideNavSection` can now be collapsible: pass `collapsible`, `value` and `title`. The section holding the `current` link opens on its own. `SideNav` holds the open sections for both the pinned column and the drawer, and takes `openSections`, `defaultOpenSections` and `onOpenSectionsChange` so an app can store them.
