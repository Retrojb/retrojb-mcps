import {
  avatarEditorStyles as avatarEditorStylesCore,
  type AvatarEditorVariants as AvatarEditorVariantsCore,
} from "@retrojb/ui-core";

import { tv } from "../../../lib/tv";

/**
 * The class recipe behind `AvatarEditor`: the trigger and its badge, the
 * messages under it, and the crop dialog's stage, mask and zoom row.
 *
 * @remarks
 * ### Why it lives outside `AvatarEditor.tsx`
 *
 * `"use client"` marks every export of a module client-only. Kept here, the
 * recipe stays callable from a server component. See `buttonStyle` in
 * `actions/Button/styles.ts`.
 *
 * ### Why the mask is a shadow
 *
 * The crop window is a transparent box the shape of the avatar, with a huge
 * spread shadow in `--scrim-md` around it. The stage clips the shadow, so
 * everything outside the window is dimmed and the window shows exactly what
 * will be saved. A 2px `--surface-overlay` ring marks its edge on any photo.
 *
 * @example
 * ```tsx
 * const slots = avatarEditorStyles({ shape: "round" });
 * <div className={slots.stage()}>...</div>
 * ```
 *
 * @see packages/ui/src/components/forms/avatarEditor/AvatarEditorSpec.yaml
 *
 * @public
 */
const avatarEditorStyles = tv({
  extend: avatarEditorStylesCore,
  slots: {
    dialogBody: "",
    zoomRow: "",

    root: "",

    // The menu's button around the avatar. `relative` anchors the badge.
    trigger: "",

    /*
     * The camera badge: says the avatar can be changed. Decorative; the
     * button's name says it in words. `--foreground` on `--surface-base`,
     * 18.95 / 17.21:1, inside a `--border-strong` ring, 3.78:1 or more.
     */
    badge: ["pointer-events-none", "box-border grid place-items-center"],

    // 6.26–9.56 / 7.04–9.54:1. Always mounted, so a new message is announced.
    error: "empty:hidden",
    status: "sr-only",
    hint: "",

    /*
     * The crop stage: square, at most 240px, and the full width of the dialog
     * below that, so it reflows at 320px. `touch-none` hands touch drags to
     * the pan handler instead of scrolling the page. The focus ring is drawn
     * inward because the dialog panel clips overflow.
     */
    stage: [
      "box-border",
      "cursor-grab touch-none select-none",
      "active:cursor-grabbing",
      "-outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus",
    ],
    image: "pointer-events-none select-none",

    /*
     * The window. 85% of the stage, centred, so the dimmed margin shows that
     * the picture extends past it.
     */
    mask: [
      "pointer-events-none",
      "outline-2 outline-surface-overlay outline-solid",
    ],
    // The native range, coloured with `--accent` (6.19–9.45 / 7.60–10.30:1).
    zoom: [
      "cursor-pointer accent-accent",
      "outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus",
    ],
    actions: "",
  },

  // Every variant is listed, in the core's order, even with no web class. A
  // child's variant keys come first when tv merges, and tailwind-merge keeps
  // the last of two conflicting classes, so another order changes which one
  // survives.
  variants: {
    // Matches the avatar, so the window is the shape that will be shown.
    shape: {
      round: { trigger: "", mask: "" },
      square: { trigger: "", mask: "" },
    },
  },
});

/**
 * The variant props of {@link avatarEditorStyles}: `shape`.
 *
 * @example
 * ```ts
 * const variants: AvatarEditorVariants = { shape: "square" };
 * ```
 *
 * @public
 */
type AvatarEditorVariants = AvatarEditorVariantsCore;

export { avatarEditorStyles };
export type { AvatarEditorVariants };
