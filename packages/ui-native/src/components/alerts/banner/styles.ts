/*
 * The native layer of the `Banner` recipe: the disclosure row is a `Pressable`
 * and gets the press fill. The row layout is a `View` inside it (see `Banner.tsx`).
 */
import { bannerStyles as bannerCoreStyles, tv } from "@retrojb/ui-core";

const bannerStyles = tv({
  extend: bannerCoreStyles,
  slots: { toggle: "active:bg-surface-raised-1" },
});

export { bannerStyles };
