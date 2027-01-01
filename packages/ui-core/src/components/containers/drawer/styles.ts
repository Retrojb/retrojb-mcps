/*
 * The shared half of `Drawer`'s recipe. Almost all of the web recipe is the
 * dialog: the fixed position, the slide, the scrim and the resize handle, which
 * `packages/ui` keeps. What both renderers share is the panel and the title.
 * On a phone `Drawer` is a bottom sheet, so `side` is accepted and ignored,
 * and `size` chooses the snap points rather than a width.
 *
 * `dialog` and `handle` are declared empty so the web layer can fill them
 * without widening the variant types.
 */
import { tv, type VariantProps } from "../../../lib/tv";

const drawerStyles = tv({
  slots: {
    dialog: "",
    panel: "flex min-h-0 min-w-0 w-full flex-1 flex-col p-(--space-4)",
    // A real heading on the web, a header-role `Text` on a phone.
    title: "text-heading-sm mb-(--space-3) text-foreground",
    handle: "",
  },
  variants: {
    side: {
      start: {},
      end: {},
    },
    size: {
      sm: {},
      md: {},
      lg: {},
    },
  },
  defaultVariants: {
    side: "end",
    size: "md",
  },
});

type DrawerVariants = VariantProps<typeof drawerStyles>;

export { drawerStyles };
export type { DrawerVariants };
