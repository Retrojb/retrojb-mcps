/*
 * The native layer of the `List` recipe: what React Native needs on top of the
 * shared one in `@retrojb/ui-core`.
 *
 * There are no markers to style, so the list draws its own glyph in a fixed
 * column. The inset the web gets from `ps-6` becomes that column's width, and
 * `ps-0` cancels the shared class so the two do not add up.
 */
import {
  listItemStyles,
  listStyles as listCoreStyles,
  tv,
} from "@retrojb/ui-core";

const listStyles = tv({
  extend: listCoreStyles,
  base: "ps-0 flex flex-col gap-(--space-1)",
});

/** The glyph column: as wide as the web's `ps-6` inset, text-coloured to match `marker:`. */
const markerStyles = tv({
  base: "w-(--space-6) text-foreground-muted",
});

export { listItemStyles, listStyles, markerStyles };
