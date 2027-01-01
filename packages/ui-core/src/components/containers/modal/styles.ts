/*
 * The shared half of `Modal`'s recipe: the panel and the title. The web keeps
 * the dialog (centred box, scrim, scale transition, max width by `size`). On a
 * phone `Modal` is a bottom sheet at the platform's default height, so
 * `size` is accepted and ignored.
 */
import { tv, type VariantProps } from "../../../lib/tv";

const modalStyles = tv({
  slots: {
    dialog: "",
    panel: "flex min-h-0 min-w-0 w-full flex-1 flex-col p-(--space-5)",
    title: "text-heading-sm mb-(--space-3) text-foreground",
  },
  variants: {
    size: {
      sm: {},
      md: {},
      lg: {},
    },
  },
  defaultVariants: {
    size: "md",
  },
});

type ModalVariants = VariantProps<typeof modalStyles>;

export { modalStyles };
export type { ModalVariants };
