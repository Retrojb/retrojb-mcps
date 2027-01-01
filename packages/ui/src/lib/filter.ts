/*
 * The combobox matcher moved to `@retrojb/ui-core`, so the native `useComboBox`
 * runs the same ranking. This module keeps the old import path working.
 */
export { comboBoxFilter, highlightSegments } from "@retrojb/ui-core";
export type {
  ComboBoxFilter,
  IComboBoxMatch,
  IHighlightSegment,
  IMatchRange,
} from "@retrojb/ui-core";
