---
"@retrojb/ui": minor
---

Add `Rating` and `Score`.

`Rating` lets a user rate something: a row of stars (default, `max` 5), or `variant="thumbs"` for a thumbs up / thumbs down pair. Stars are native radios in a fieldset and report a number; thumbs are `aria-pressed` buttons and report `"up"` or `"down"`. Pressing the chosen star or thumb again clears it to `null`, unless `required`.

`Score` shows a read-only score out of five stars, with partial stars for fractions, the number and an optional `count`, as one image named "Rated 4.3 out of 5".
