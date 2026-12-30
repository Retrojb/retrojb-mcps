/*
 * The shared half of `Button`'s recipe: the classes that mean the same on the
 * web and in React Native. `packages/ui` extends it with what only a browser
 * understands (`hover:`, the cursor, transitions, the focus ring, `nowrap`);
 * `packages/ui-native` uses it as it is.
 *
 * `active:` stays here, and each intent repeats its web `hover:` fill as an
 * `active:` one. `hover` has no meaning on a touch screen, and React Native has
 * no hover at all, so without `active:` a pressed button on a phone shows no
 * change. Uniwind maps `active:` to a `Pressable`'s pressed state; on the web
 * it gives touch and keyboard (Space or Enter held down) users the feedback a
 * mouse user gets from hover.
 */
import { tv, type VariantProps } from "../../../lib/tv";

const buttonStyle = tv({
  base: [
    // `relative` anchors the spinner a loading button draws over its label.
    "relative inline-flex items-center justify-center gap-(--space-2)",
    "rounded-control border border-transparent",
    // Contrast drops below 4.5:1 here, which 1.4.3 permits for disabled
    // controls. The dimming is one signal; the web adds `cursor-not-allowed`,
    // and the `disabled` attribute takes the button out of the tab order.
    "disabled:opacity-60",
  ],

  variants: {
    intent: {
      // 5.98:1 white on --accent in light, 8.81:1 dark text on the dark-mode
      // accent. Every pairing here is gated by `check:contrast` in apps/docs.
      primary: "bg-accent text-accent-foreground active:bg-accent-hover",

      // `border-border-strong` rather than `border-border`: at 4.26:1 it is the
      // only one of the two that clears 1.4.11 as a control boundary, and the
      // boundary is what makes this readable as a button at all.
      secondary:
        "border-border-strong bg-surface-base text-foreground active:bg-surface-raised-1",

      ghost: "bg-transparent text-accent-text active:bg-surface-base",

      danger: "bg-danger text-danger-foreground active:opacity-90",
    },

    size: {
      // Heights are 32/40/48px (`--control-height-*`), and density does not
      // change them, only the inline padding. All three clear the 24px minimum
      // in 2.5.8 (AA). Only `lg` clears the 44px enhanced target in 2.5.5 (AAA).
      // Weight comes from the `label-*` type role.
      sm: "h-(--control-height-sm) px-(--space-3) text-label-md",
      md: "h-(--control-height-md) px-(--space-4) text-label-md",
      lg: "h-(--control-height-lg) px-(--space-6) text-label-lg",
    },

    fullWidth: {
      true: "w-full",
    },

    /*
     * A resting shadow that drops on press, so the press reads as the button
     * going down; the web layer adds the lift on hover. Off by default: a flat
     * button with its border is the house style, and a shadow is extra depth on
     * top of an edge that already identifies the control (1.4.11).
     * `ghost` has no surface to lift and `disabled` cannot be pressed, so the
     * compound variants below take the shadow off both.
     */
    elevated: {
      true: "shadow-control active:shadow-none",
    },

    /*
     * A square button for a lone icon. The width comes from the compound
     * variants below so it equals the height at every size, which keeps the
     * 24px minimum target in 2.5.8 at `sm` and the 44px target in 2.5.5 at
     * `lg`. `px-0` replaces the size's inline padding, and has to come after
     * `size` for tailwind-merge to keep it.
     */
    iconOnly: {
      true: "shrink-0 px-0",
    },
  },

  compoundVariants: [
    { iconOnly: true, size: "sm", class: "w-(--control-height-sm)" },
    { iconOnly: true, size: "md", class: "w-(--control-height-md)" },
    { iconOnly: true, size: "lg", class: "w-(--control-height-lg)" },
    { elevated: true, intent: "ghost", class: "shadow-none" },
    { elevated: true, class: "disabled:shadow-none" },
  ],

  defaultVariants: {
    intent: "primary",
    size: "md",
    fullWidth: false,
    elevated: false,
    iconOnly: false,
  },
});

export { buttonStyle };
export type ButtonVariants = VariantProps<typeof buttonStyle>;
