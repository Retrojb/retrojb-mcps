/*
 * The variant definition, in its own module beside the component rather than
 * inside it — see the note in `actions/Button/styles.ts`.
 *
 * `inlineAlertStyles` is exported for the case this component does not cover: a
 * server-rendered notice in prose that should look like an alert without being
 * announced as one. Every slot is callable from a server component.
 *
 * The surface, the tone map and the dismiss affordance come from `../tone`, which is
 * where their measured contrast ratios are documented. This file owns only what is
 * specific to an alert that sits in the page flow: the live-region wrapper and the
 * padding scale.
 *
 *
 * ON THE SPACING
 *
 * Padding is written `p-(--space-4)` rather than `p-4`. Both compute to 16px at
 * the default density, but the token form follows `data-density`, and the scale
 * is the one the design system publishes rather than Tailwind's built-in one.
 *
 * It has to be the arbitrary-property form. Tailwind derives `p-<number>` from
 * its single `--spacing` base unit, so a named spacing token cannot join that
 * namespace without colliding: that is why the tokens are `--space-*`, not
 * `--spacing-*`. `p-(--space-4)` emits `padding: var(--space-4)` directly.
 *
 * Note the leading `--`. `p-(space-4)`, without it, compiles to nothing at all
 * and does so silently, which is how the scaffolded version of this file ended up
 * with no padding.
 */

import { inlineAlertStyles as inlineAlertCoreStyles } from "@retrojb/ui-core";
import { tv, type VariantProps } from "../../../lib/tv";
import { ALERT_DISMISS_WEB } from "../tone";

const inlineAlertStyles = tv({
  extend: inlineAlertCoreStyles,
  slots: {
    // The cursor, hover colour, transition and focus ring; the size and colour
    // are in the core recipe.
    dismiss: ALERT_DISMISS_WEB,
  },
});

export { inlineAlertStyles };
// Typed from the core recipe: `extend` with only some slots widens the variant
// types to `string`, and the variants are the same.
export type InlineAlertVariants = VariantProps<typeof inlineAlertCoreStyles>;
