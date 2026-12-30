/*
 * The shared half of the heading recipes, and the five named ones.
 *
 * SIZE IS NOT LEVEL
 *
 * `size` picks a heading type role; `level` (on the component) picks the
 * outline depth, `<h1>` to `<h6>` on the web and the `heading` role's level on
 * iOS and Android. They are independent on purpose: the outline is what a
 * screen reader user navigates by (1.3.1, 2.4.6), and it must not skip or
 * invert levels because a design wants a heading drawn small or large.
 *
 * The web layer adds `text-balance wrap-break-word`.
 */
import { tv, type VariantProps } from "../../../lib/tv";

const headingStyles = tv({
  base: [
    "m-0 min-w-0",
    // 13.30 / 15.72:1 on --background, 18.95 / 17.22:1 on --surface-base, in light /
    // dark. Clears 1.4.6 (AAA, 7:1) everywhere it can sit.
    "text-foreground",
    // The display face (`--font-family-display`), which defaults to the sans
    // stack, so a heading matches body text until an app sets a display font.
    "font-display",
  ],
  variants: {
    /*
     * The heading type roles, named as the roles themselves so the class a
     * caller reads in devtools (`text-heading-md`) matches the prop they passed.
     * Restricted to the heading roles: body, label and caption roles are not a
     * heading's to take.
     */
    size: {
      display: "text-display",
      "heading-xl": "text-heading-xl",
      "heading-lg": "text-heading-lg",
      "heading-md": "text-heading-md",
      "heading-sm": "text-heading-sm",
      "heading-xs": "text-heading-xs",
    },
  },
  defaultVariants: { size: "heading-md" },
});

/** `PageHeading`'s recipe: `size` defaults to `heading-xl`. */
const pageHeadingStyles = tv({
  extend: headingStyles,
  defaultVariants: { size: "heading-xl" },
});

/** `ProductHeading`'s recipe: `size` defaults to `display`. */
const productHeadingStyles = tv({
  extend: headingStyles,
  defaultVariants: { size: "display" },
});

/** `SectionHeading`'s recipe: `size` defaults to `heading-md`. */
const sectionHeadingStyles = tv({
  extend: headingStyles,
  defaultVariants: { size: "heading-md" },
});

/** `SubHeading`'s recipe: `size` defaults to `heading-sm`. */
const subHeadingStyles = tv({
  extend: headingStyles,
  defaultVariants: { size: "heading-sm" },
});

/** `TitleHeading`'s recipe: `size` defaults to `heading-lg`. */
const titleHeadingStyles = tv({
  extend: headingStyles,
  defaultVariants: { size: "heading-lg" },
});

export {
  headingStyles,
  pageHeadingStyles,
  productHeadingStyles,
  sectionHeadingStyles,
  subHeadingStyles,
  titleHeadingStyles,
};
export type HeadingVariants = VariantProps<typeof headingStyles>;
export type PageHeadingVariants = VariantProps<typeof pageHeadingStyles>;
export type ProductHeadingVariants = VariantProps<typeof productHeadingStyles>;
export type SectionHeadingVariants = VariantProps<typeof sectionHeadingStyles>;
export type SubHeadingVariants = VariantProps<typeof subHeadingStyles>;
export type TitleHeadingVariants = VariantProps<typeof titleHeadingStyles>;
