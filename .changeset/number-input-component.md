---
"@retrojb/ui": minor
---

Add `NumberInput`: a labelled number field with step buttons, following the APG Spinbutton pattern. Increase sits above the field and decrease below it by default; `layout="inline"` puts them on either side. Takes `min`, `max`, `step` and `largeStep`, and reports committed values through `value` / `onValueChange` / `defaultValue` as a `number`, or `null` for an empty field.
