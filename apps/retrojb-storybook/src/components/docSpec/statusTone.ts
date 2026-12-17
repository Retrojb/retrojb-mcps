import type { TagVariants } from "@retrojb/ui";

type TagTone = NonNullable<TagVariants["tone"]>;

/**
 * The tone each component status is drawn in. The word is the signal and the
 * tone reinforces it (1.4.1), so planned and stub share `neutral`: they read
 * differently because they say different words.
 *
 * A status the spec adds later falls back to `neutral` rather than failing.
 */
const STATUS_TONE: Readonly<Record<string, TagTone>> = {
  planned: "neutral",
  stub: "neutral",
  experimental: "info",
  shipped: "success",
  deprecated: "danger",
};

export { STATUS_TONE };
