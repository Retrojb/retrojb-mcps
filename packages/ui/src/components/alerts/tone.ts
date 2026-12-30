/*
 * The parts every alert shares. The tone map, the surface and the labels live in
 * `@retrojb/ui-core` (see its `components/alerts/tone.ts` for the measured
 * contrast ratios), so the native alerts use the same ones. This file re-exports
 * them under the paths the alert recipes already import, and adds the part of the
 * dismiss button that only a browser understands.
 *
 * No `"use client"`, so all of it stays callable from a server component.
 */
export {
  ALERT_SURFACE,
  ALERT_TONE,
  ALERT_TONE_LABELS,
  toneVariants,
  type AlertTone,
} from "@retrojb/ui-core";

/**
 * What a browser adds to the dismiss button in `@retrojb/ui-core`: the cursor,
 * the hover colour, the transition and the focus indicator.
 */
const ALERT_DISMISS_WEB = [
  "cursor-pointer select-none hover:text-foreground",
  "transition-colors motion-reduce:transition-none",
  "outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus",
];

export { ALERT_DISMISS_WEB };
