import { tv, type VariantProps } from "../../../lib/tv";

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
  slots: {
    root: "inline-flex flex-col items-start gap-(--space-2)",

    // The menu's button around the avatar. `relative` anchors the badge.
    trigger: "relative",

    /*
     * The camera badge: says the avatar can be changed. Decorative; the
     * button's name says it in words. `--foreground` on `--surface-base`,
     * 18.95 / 17.21:1, inside a `--border-strong` ring, 3.78:1 or more.
     */
    badge: [
      "pointer-events-none absolute -end-(--space-1) -bottom-(--space-1)",
      "box-border grid size-6 place-items-center rounded-circle",
      "border border-solid border-border-strong bg-surface-base text-foreground shadow-control",
    ],

    // 6.26–9.56 / 7.04–9.54:1. Always mounted, so a new message is announced.
    error: "m-0 max-w-72 text-body-sm font-medium text-danger empty:hidden",
    status: "sr-only",

    dialogBody: "flex flex-col gap-(--space-4)",
    hint: "m-0 text-body-sm text-foreground-muted",

    /*
     * The crop stage: square, at most 240px, and the full width of the dialog
     * below that, so it reflows at 320px. `touch-none` hands touch drags to
     * the pan handler instead of scrolling the page. The focus ring is drawn
     * inward because the dialog panel clips overflow.
     */
    stage: [
      "relative mx-auto box-border aspect-square w-full max-w-60 overflow-hidden",
      "cursor-grab touch-none select-none rounded-control bg-surface-sunken",
      "active:cursor-grabbing",
      "-outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus",
    ],
    image: "pointer-events-none absolute max-w-none select-none",

    /*
     * The window. 85% of the stage, centred, so the dimmed margin shows that
     * the picture extends past it.
     */
    mask: [
      "pointer-events-none absolute inset-[7.5%]",
      "shadow-[0_0_0_9999px_var(--color-scrim-md)]",
      "outline-2 outline-surface-overlay outline-solid",
    ],

    zoomRow: "flex items-center gap-(--space-2)",
    // The native range, coloured with `--accent` (6.19–9.45 / 7.60–10.30:1).
    zoom: [
      "h-(--control-height-xs) min-w-0 flex-1 cursor-pointer accent-accent",
      "outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus",
    ],
    actions: "flex flex-wrap justify-end gap-(--space-2)",
  },

  variants: {
    // Matches the avatar, so the window is the shape that will be shown.
    shape: {
      round: { trigger: "rounded-circle", mask: "rounded-circle" },
      square: { trigger: "rounded-md", mask: "rounded-md" },
    },
  },

  defaultVariants: {
    shape: "round",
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
type AvatarEditorVariants = VariantProps<typeof avatarEditorStyles>;

export { avatarEditorStyles };
export type { AvatarEditorVariants };
