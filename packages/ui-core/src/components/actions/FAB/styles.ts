/*
 * The shared half of `FAB`'s recipe. Slotted: `root` (positioning, web only)
 * and `button`.
 *
 * `active:` is the touch counterpart of the web layer's `hover:` fill, for the
 * same reason as on `Button`: a phone has no hover, and React Native has none at
 * all, so a pressed FAB would otherwise show no change.
 *
 * `position`, `placement` and `hideFrom` are declared with no class here. On the
 * web they are CSS (`fixed`, logical insets, breakpoint display) that React
 * Native cannot read, so the web layer supplies them. The native layer places
 * the FAB with absolute insets instead, and ignores `hideFrom`, which is a
 * breakpoint. They are declared so both renderers take the same props and
 * defaults.
 */
import { tv, type VariantProps } from "../../../lib/tv";

const fabStyles = tv({
  slots: {
    root: "",
    button: [
      "inline-flex shrink-0 items-center justify-center gap-(--space-2)",
      "border rounded-circle",
      "shadow-overlay",
      "disabled:opacity-60",
    ],
  },

  variants: {
    intent: {
      primary: {
        button:
          "border-transparent bg-accent text-accent-foreground active:bg-accent-hover",
      },
      secondary: {
        button:
          "border-border-strong bg-surface-overlay text-foreground active:bg-surface-base",
      },
    },

    size: {
      md: {
        button:
          "min-h-(--control-height-md) min-w-(--control-height-md) text-label-md",
      },
      lg: {
        button:
          "min-h-(--control-height-lg) min-w-(--control-height-lg) text-label-lg",
      },
    },

    extended: {
      true: {},
      false: { button: "p-0" },
    },

    position: {
      fixed: { root: "" },
      absolute: { root: "" },
    },

    placement: {
      "bottom-end": { root: "" },
      "bottom-start": { root: "" },
      "top-end": { root: "" },
      "top-start": { root: "" },
    },

    hideFrom: {
      sm: { root: "" },
      md: { root: "" },
      lg: { root: "" },
      xl: { root: "" },
    },
  },

  compoundVariants: [
    {
      extended: true,
      size: "md",
      class: { button: "py-0 ps-(--space-3) pe-(--space-4)" },
    },
    {
      extended: true,
      size: "lg",
      class: { button: "py-0 ps-(--space-4) pe-(--space-5)" },
    },
  ],

  defaultVariants: {
    intent: "primary",
    size: "lg",
    extended: false,
    position: "fixed",
    placement: "bottom-end",
  },
});

export { fabStyles };
export type FABVariants = VariantProps<typeof fabStyles>;
