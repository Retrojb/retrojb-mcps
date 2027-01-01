/*
 * The variant definition, in its own module beside the component rather than
 * inside it — see the note in `actions/Button/styles.ts`.
 *
 * One element, so a base class list rather than slots. `dynamicContainerStyles()`
 * is callable from a server component, which is the point of exporting it: a
 * server-rendered `<ul>` of links can take the same stack-then-row layout without
 * becoming a client module.
 *
 *
 * WHY THE VIEWPORT `sm:` BREAKPOINT AND NOT A CONTAINER QUERY
 *
 * The default `direction="responsive"` switches from a column to a row at the
 * Tailwind `sm` breakpoint (40rem of *viewport*), because that is the behaviour
 * asked for: the layout follows the page breakpoints the rest of an app is
 * already built around, and it works with no ancestor set up for it.
 *
 * A container query is the better tool when the same group can land in a wide
 * main column and a narrow sidebar on one page, which is why `Card` uses one for
 * its orientation. It is opt-in here through `responsiveTo="container"`. That
 * mode reads the nearest ancestor marked `@container` (a `Card` root already is
 * one) and switches at `@sm`, 24rem of that ancestor's width. With no such
 * ancestor the query never matches and the container simply stays a column —
 * which is the safe failure, since a column never overflows.
 *
 * The element cannot be its own query container: a container query styles a
 * container's descendants, never the container itself.
 *
 *
 * NO PREFLIGHT
 *
 * This package ships none, so a `<ul>` or `<ol>` root would keep its UA margin,
 * padding and markers. `m-0 p-0 list-none` removes them and is a no-op on a
 * `<div>`. `list-style` inherits, so the `<li>` children lose their markers too.
 */
import {
  dynamicContainerStyles as dynamicContainerCoreStyles,
  type DynamicContainerVariants as DynamicContainerCoreVariants,
} from "@retrojb/ui-core";

import { tv } from "../../../lib/tv";

const dynamicContainerStyles = tv({
  extend: dynamicContainerCoreStyles,
  // The reset a `<ul>` needs: no preflight keeps its markers.
  base: "list-none",
  compoundVariants: [
    {
      direction: "responsive",
      responsiveTo: "container",
      class: "@sm:flex-row @sm:flex-wrap",
    },
  ],
});

export { dynamicContainerStyles };
export type DynamicContainerVariants = DynamicContainerCoreVariants;
