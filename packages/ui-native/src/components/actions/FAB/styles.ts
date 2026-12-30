/*
 * The native layer of the `FAB` recipe: what React Native needs on top of the
 * shared one in `@retrojb/ui-core`.
 *
 * The web places a FAB with `fixed`, logical insets and a custom property. Here
 * `position` is `absolute` either way (React Native has no `fixed`, and the
 * nearest parent is the screen when the FAB is a direct child of it), and the
 * inset is `--space-4` for both, where the web uses `--space-3` for `absolute`.
 * `hideFrom` is a breakpoint and has no native counterpart.
 */
import { fabStyles as fabCoreStyles, tv } from "@retrojb/ui-core";

const fabStyles = tv({
  extend: fabCoreStyles,
  slots: {
    // Named again so TypeScript knows the slot: the child's `slots` type
    // replaces the parent's rather than merging with it.
    root: "",
    button: "",
  },
  variants: {
    position: {
      fixed: { root: "absolute z-40" },
      absolute: { root: "absolute z-10" },
    },
    placement: {
      "bottom-end": { root: "end-(--space-4) bottom-(--space-4)" },
      "bottom-start": { root: "start-(--space-4) bottom-(--space-4)" },
      "top-end": { root: "end-(--space-4) top-(--space-4)" },
      "top-start": { root: "start-(--space-4) top-(--space-4)" },
    },
  },
});

/** Icon sizes, in points and dp, for the `md` and `lg` buttons. */
const ICON_SIZE = { md: 20, lg: 24 } as const;

export { fabStyles, ICON_SIZE };
