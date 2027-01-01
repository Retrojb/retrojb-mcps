/*
 * The shared half of the card recipe, for `Card`, `GraphicCard` and
 * `InteractiveCard`. `packages/ui` adds what only a browser understands: the
 * `@container` and the `@md:` orientation switch, `group/card` and the hover
 * underline, the media rules for `<img>` and `<video>`, the stretched `::after`
 * control, the transitions and the dialog check (`in-data-[surface=overlay]`).
 * `packages/ui-native` uses this as it is, measures its own width for the
 * orientation switch, and adds the pressed state.
 *
 * `orientation: "horizontal"` has no class of its own here. It is a row only
 * once the card is wide enough (`CONTAINER_BREAKPOINTS.md`), which the web
 * reads with a container query and the native layer reads from `onLayout`.
 */
import { tv, type VariantProps } from "../../../lib/tv";

const cardStyles = tv({
  slots: {
    /*
     * The box. `--border-strong`, not `--border`: the fill cannot carry the
     * boundary on its own (`--surface-base` against `--background` measures
     * 1.42:1 in light and 1.10:1 in dark), and `--border-strong` on
     * `--background` is 4.17 / 4.42:1, which clears 1.4.11.
     *
     * `w-full min-w-0 h-full`: the card fills its track, a long word cannot
     * push it wider, and cards in a grid row stretch to one height so the
     * footer can pin to the bottom with `mt-auto`.
     */
    root: [
      "relative max-w-[500px]",
      "flex w-full min-w-0 h-full flex-col",
      "rounded-control border border-border-strong",
      "bg-surface-base text-foreground",
    ],
    /*
     * The orientation switch, and the clip for the media corners. The radius
     * is the root's minus its 1px border, so the media corner meets the edge.
     */
    layout: [
      "flex min-w-0 flex-1 flex-col overflow-hidden",
      "rounded-[calc(var(--radius-control)-1px)]",
    ],
    media: "relative shrink-0 overflow-hidden bg-surface-raised-1",
    content: "flex min-w-0 flex-1 flex-col",
    header: "flex min-w-0 flex-col gap-(--space-1)",
    title: "m-0 min-w-0 text-foreground",
    body: "min-w-0 text-foreground-muted",
    footer: "mt-auto flex flex-row flex-wrap items-center gap-(--space-2)",
    // The web's stretched control. Native has no counterpart: the whole card
    // is the `Pressable`.
    action: "",
    // Lifts a nested control above the web's stretched overlay.
    raised: "relative z-10",
  },
  variants: {
    size: {
      sm: {
        content: "gap-(--space-2) p-(--space-3)",
        title: "text-title-sm",
        body: "text-body-md",
      },
      md: {
        content: "gap-(--space-3) p-(--space-4)",
        title: "text-title-md",
        body: "text-body-md",
      },
    },
    orientation: {
      vertical: { layout: "flex-col" },
      horizontal: {},
    },
    mediaRatio: {
      "16/9": { media: "aspect-video" },
      "4/3": { media: "aspect-4/3" },
      "3/2": { media: "aspect-3/2" },
      "1/1": { media: "aspect-square" },
    },
    interactive: {
      true: {},
    },
    disabled: {
      true: { root: "opacity-60" },
    },
    /*
     * Lifts the card off the surface it sits on: the `raised-1` shadow on the
     * `raised-1` fill it pairs with. The border already carries the boundary
     * (1.4.11), and the shadow is decoration.
     */
    elevated: {
      true: { root: "bg-surface-raised-1 shadow-raised-1" },
    },
    /*
     * `InteractiveCard`'s resting elevation. Each level pairs the shadow role
     * with the surface of the same name. `flat` keeps the base fill and no
     * shadow. `--border-strong` still carries the edge: 4.16-6.36:1 light and
     * 3.78-5.12:1 dark across the six surfaces.
     */
    elevation: {
      flat: {},
      "raised-1": { root: "bg-surface-raised-1 shadow-raised-1" },
      "raised-2": { root: "bg-surface-raised-2 shadow-raised-2" },
    },
    // The shadow an elevated interactive card takes on hover. The web draws
    // it with `hover:`; the native layer ignores it.
    hoverElevation: {
      none: {},
      "control-hover": {},
      "raised-1": {},
      "raised-2": {},
      overlay: {},
    },
  },
  defaultVariants: {
    size: "md",
    orientation: "vertical",
    mediaRatio: "16/9",
    interactive: false,
    disabled: false,
    elevated: false,
  },
});

type CardVariants = VariantProps<typeof cardStyles>;

export { cardStyles };
export type { CardVariants };
