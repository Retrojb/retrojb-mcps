---
"@retrojb/ui": minor
---

Add `Tooltip`: a short hint shown beside its trigger on hover or keyboard focus, with a nubbin pointing at it, following the APG Tooltip pattern. It is neutral by default; `tone` (`info`, `success`, `caution`, `danger`) adds a coloured edge, an icon and a spoken tone word. `placement` is `top`, `bottom`, `start` or `end`, and the bubble flips and shifts to stay in the viewport. It is shown in the top layer with the popover API, stays open while hovered, and closes on Escape.
