---
"@retrojb/ui": minor
"@retrojb/tokens": minor
---

Add `Banner`, `Slider` and `PresenceIndicator`.

`Banner` is a full-width site notice with a heading and body text. Below the `md` breakpoint the body collapses under the heading, which opens it like an accordion. It is sticky by default, sits above a sticky `AppHeader` (which now pins at `--retrojb-banner-height`), has a close button (`open` / `onOpenChange`), defaults to `tone="info"`, and with `live` announces itself when it appears.

`Slider` picks one value, or a `[low, high]` range with `range`. Drag a thumb, press the track, or use the keyboard; `formatValue` sets the readout and `aria-valuetext`, such as degrees for a 0-360 rotation.

`PresenceIndicator` shows `online` (green), `offline` (red) or `viewing` (blue) as a dot with a required label.

Tokens: `--information` is now #05496a light and #4abbe9 dark, so it clears 4.5:1 on every surface, and `@retrojb/ui` exposes it as the `information` colour (`bg-information`, `text-information`).
