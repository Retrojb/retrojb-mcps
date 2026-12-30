/*
 * The shared half of `Paragraph`'s recipe: the classes that mean the same on
 * the web and in React Native. `packages/ui` extends it with the browser-only
 * ones (`text-pretty`, `wrap-break-word`, `max-w-prose`); `packages/ui-native`
 * uses it as it is.
 *
 * `measure` is declared with no class on purpose. A variant has to exist here
 * for both renderers to accept the same props, but a line-length cap in `ch`
 * has no meaning in React Native, where the screen sets the measure. The web
 * layer supplies the class; the spec's `native` section records the difference.
 */
import { tv, type VariantProps } from "../../../../lib/tv";

const paragraphStyles = tv({
  base: [
    // No preflight on the web, so a `<p>` keeps its UA `1em` block margins.
    "m-0 min-w-0",
  ],
  variants: {
    /*
     * The body roles. All three set a unitless line height of 1.5 or more, which
     * is the 1.4.12 floor, and sizes in `rem`, so browser text zoom scales them
     * (1.4.4).
     */
    size: {
      lg: "text-body-lg",
      md: "text-body-md",
      sm: "text-body-sm",
    },
    tone: {
      // 13.30 / 15.72:1 on --background, 18.95 / 17.22:1 on --surface-base, in light
      // / dark.
      default: "text-foreground",
      // 6.25 / 6.63:1 on --background, 8.91 / 7.26:1 on --surface-base, 9.55 / 6.76:1
      // on --surface-raised-1. Clears 1.4.3 (4.5:1) on every surface and 1.4.6
      // (7:1) on --surface-base in both themes.
      muted: "text-foreground-muted",
    },
    // A readable line length. The web layer adds `max-w-prose` (65ch).
    measure: {
      true: "",
    },
  },
  defaultVariants: {
    size: "md",
    tone: "default",
    measure: false,
  },
});

export { paragraphStyles };
export type ParagraphVariants = VariantProps<typeof paragraphStyles>;
