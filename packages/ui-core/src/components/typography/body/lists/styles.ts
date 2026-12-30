/*
 * The shared half of the `List` and `ListItem` recipes.
 *
 * Markers are the browser's job on the web (`list-disc`, `marker:`) and a
 * rendered glyph in React Native, so neither is here. What both renderers
 * share is the inset, the text role, and the colour. `ordered` is declared with
 * no class for the same reason `measure` is on `Paragraph`: both renderers take
 * the prop, and the web layer supplies `list-decimal` or `list-disc`.
 */
import { tv, type VariantProps } from "../../../../lib/tv";

const listStyles = tv({
  base: ["m-0 min-w-0 ps-6", "text-foreground"],
  variants: {
    size: {
      lg: "text-body-lg",
      md: "text-body-md",
      sm: "text-body-sm",
    },
    ordered: {
      true: "",
      false: "",
    },
  },
  defaultVariants: {
    size: "md",
    ordered: false,
  },
});

const listItemStyles = tv({
  base: "min-w-0 ps-(--space-1)",
});

export { listItemStyles, listStyles };
export type ListVariants = VariantProps<typeof listStyles>;
