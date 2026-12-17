---
"@retrojb/ui": minor
---

`InteractiveCard` is now elevated by default: `shadow-raised-2` on `--surface-raised-2` at rest, and `shadow-control-hover` on hover. Set the levels with the new `elevation` (`flat`, `raised-1`, `raised-2`) and `hoverElevation` (`none`, `control-hover`, `raised-1`, `raised-2`, `overlay`) props. Both shadows are dropped inside `data-surface="overlay"`. Pass `elevation="flat"` for the previous look.

`elevated` on `InteractiveCard` is deprecated: `true` maps to `raised-1` and `false` to `flat`.

Fix every `InteractiveCard` inside a `Card` underlining its title when the outer card was hovered.
