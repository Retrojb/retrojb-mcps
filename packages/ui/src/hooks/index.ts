/*
 * The `@retrojb/ui/hooks` subpath: the hooks that do not depend on the DOM.
 *
 * `useComboBox` is left out on purpose. It reads `document` and `HTMLElement`
 * (caret restoration, scrolling the active option into view), so a renderer
 * without a DOM cannot run it. It stays available from the package root.
 */
export {
  useControllableState,
  type IUseControllableStateOptions,
} from "./useControllableState";
export {
  useFieldIds,
  type IUseFieldIdsOptions,
  type IUseFieldIdsResult,
} from "./useFieldIds";
export { useIsomorphicLayoutEffect } from "./useIsomorphicLayoutEffect";
