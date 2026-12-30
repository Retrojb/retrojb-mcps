/*
 * The native layer of the toast recipes: the region is placed with
 * `position: absolute`, where the web uses `fixed`. React Native has no `fixed`,
 * so the region pins to its parent, which is the screen when the region is a
 * direct child of it.
 */
import {
  toastRegionStyles as toastRegionCoreStyles,
  tv,
} from "@retrojb/ui-core";

const toastRegionStyles = tv({
  extend: toastRegionCoreStyles,
  base: "absolute z-50",
});

export { toastRegionStyles };
