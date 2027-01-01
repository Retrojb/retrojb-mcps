/*
 * The shared half of `DynamicContainer`'s recipe. The viewport mode is a media
 * query (`sm:`), which React Native answers from the window width. The
 * container mode is not shared: it needs `@container`, which Uniwind 1.14.1
 * does not answer (checked on the iOS simulator), so the web layer writes
 * `@sm:` and the native layer measures the nearest container and adds the row
 * classes itself. See `containerBreakpoints.ts`.
 */
import { tv, type VariantProps } from "../../../lib/tv";

const dynamicContainerStyles = tv({
  base: ["flex min-w-0", "m-0 p-0"],
  variants: {
    direction: {
      /*
       * Wrapping only once it is a row. A column has nothing to wrap, and
       * `flex-wrap` on a column with a constrained height would start a second
       * column, which is never what a stacked layout means.
       */
      responsive: "",
      vertical: "flex-col",
      horizontal: "flex-row flex-wrap",
    },
    responsiveTo: {
      viewport: "",
      container: "",
    },
    /*
     * Steps on the spacing scale in `@retrojb/tokens`. One value for both
     * axes: a wrapped row's second line should sit as far from the first as
     * the items sit from each other.
     */
    gap: {
      none: "gap-(--space-0)",
      xs: "gap-(--space-1)", // 4px
      sm: "gap-(--space-2)", // 8px
      md: "gap-(--space-3)", // 12px
      lg: "gap-(--space-4)", // 16px
      xl: "gap-(--space-6)", // 24px
    },
    align: {
      start: "items-start",
      center: "items-center",
      end: "items-end",
      baseline: "items-baseline",
      stretch: "items-stretch",
    },
  },
  compoundVariants: [
    {
      direction: "responsive",
      responsiveTo: "viewport",
      class: "flex-col sm:flex-row sm:flex-wrap",
    },
    {
      direction: "responsive",
      responsiveTo: "container",
      class: "flex-col",
    },
  ],
  defaultVariants: {
    direction: "responsive",
    responsiveTo: "viewport",
    gap: "md",
    align: "stretch",
  },
});

type DynamicContainerVariants = VariantProps<typeof dynamicContainerStyles>;

export { dynamicContainerStyles };
export type { DynamicContainerVariants };
