/*
 * Two variant definitions, because a toast is two elements with different jobs.
 *
 * `toastRegionStyles` positions the container that holds the stack.
 * `toastAlertStyles` styles one message inside it.
 *
 * They are separate rather than slots of one definition because they are rendered by
 * separate components with separate lifetimes — that split is the whole point of the
 * component and is argued in `ToastRegion.tsx`.
 *
 * Both are directive-free and callable from a server component, though a toast that
 * never changes is a strange thing to want.
 */

import {
  toastAlertStyles as toastAlertCoreStyles,
  toastRegionStyles as toastRegionCoreStyles,
} from "@retrojb/ui-core";
import { tv, type VariantProps } from "../../../lib/tv";
import { ALERT_DISMISS_WEB } from "../tone";

const toastRegionStyles = tv({
  extend: toastRegionCoreStyles,
  // Pinned to the viewport above every sticky bar (`z-40`) and under the dialogs'
  // top layer. The core recipe has the layout and the corner.
  base: "fixed z-50",
});

const toastAlertStyles = tv({
  extend: toastAlertCoreStyles,
  slots: {
    dismiss: ALERT_DISMISS_WEB,
  },
});

export { toastAlertStyles, toastRegionStyles };
// Typed from the core recipe: `extend` with only some slots widens the variant
// types to `string`, and the variants are the same.
export type ToastAlertVariants = VariantProps<typeof toastAlertCoreStyles>;
export type ToastRegionVariants = VariantProps<typeof toastRegionStyles>;
