/*
 * The shared half of `Skeleton`'s recipe: the group, the lines and the shape
 * geometry. The sheen is not here. On the web it is a moving gradient
 * (`animate-skeleton-shimmer`, a background image, forced-colors outline); in
 * React Native there is no CSS gradient or keyframe, so the native layer fills
 * the shape with `--surface-sunken` and pulses its opacity.
 *
 * A placeholder is hidden from assistive technology and stands for no content,
 * so it carries no contrast contract (1.4.11 covers graphics needed to
 * understand content; this is not one).
 */
import { tv, type VariantProps } from "../../../lib/tv";

const skeletonStyles = tv({
  slots: {
    // The loading region. `min-w-0` so a placeholder row in a flex parent can shrink.
    group: "relative flex min-w-0 flex-col gap-(--space-3)",
    shape: "shrink-0",
    // The stacked lines of a `text` placeholder. The web makes the last line shorter.
    lines: "flex w-full min-w-0 flex-col gap-(--space-2)",
  },

  variants: {
    shape: {
      // A card, an image, a chart. Size it with `className` or `style`.
      rect: { shape: "h-(--space-10) w-full rounded-control" },
      // An `Avatar`. The sizes match its `sm`, `md` and `lg`.
      circle: { shape: "rounded-full" },
      // One line of body text. The web layer sets the height to `1em`, which
      // follows the surrounding text; the native layer gives it a fixed height.
      text: { shape: "w-full rounded-xs" },
    },

    // Only `circle` uses it. Kept as a separate variant so `size` reads the
    // same as `Avatar`'s.
    size: {
      sm: {},
      md: {},
      lg: {},
    },
  },

  compoundVariants: [
    { shape: "circle", size: "sm", class: { shape: "size-10" } },
    { shape: "circle", size: "md", class: { shape: "size-14" } },
    { shape: "circle", size: "lg", class: { shape: "size-18" } },
  ],

  defaultVariants: {
    shape: "rect",
    size: "md",
  },
});

export { skeletonStyles };
export type SkeletonVariants = VariantProps<typeof skeletonStyles>;
