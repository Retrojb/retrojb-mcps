import type { ComponentPropsWithRef, ReactNode } from "react";

import type { AccordionVariants } from "./styles";

/**
 * How many items can be open at once. `multiple` lets any number be open;
 * `single` closes the open item when another opens.
 *
 * @public
 */
type AccordionType = "single" | "multiple";

/**
 * The heading level of an item's header, `2` to `6`. The page keeps its `<h1>`.
 *
 * @public
 */
type AccordionHeadingLevel = 2 | 3 | 4 | 5 | 6;

/**
 * The props of `Accordion`: a native `<div>`'s props, the open state, and the
 * settings every item shares.
 *
 * @public
 */
interface IAccordionProps
  extends
    Omit<ComponentPropsWithRef<"div">, "defaultValue">,
    AccordionVariants {
  /**
   * How many items can be open at once. In both modes pressing an open item's
   * header closes it.
   *
   * @default multiple
   */
  readonly type?: AccordionType;

  /**
   * The values of the open items. Controlled: pass it with `onValueChange`.
   * Leave it `undefined` to let the accordion own the state from
   * `defaultValue`. An array in both modes, holding at most one value when
   * `type` is `single`.
   */
  readonly value?: readonly string[];

  /**
   * The open items on mount, while uncontrolled.
   *
   * @default []
   */
  readonly defaultValue?: readonly string[];

  /** Called with the new open values whenever an item opens or closes. */
  readonly onValueChange?: (value: string[]) => void;

  /**
   * The heading level of every item's header. Pick the level that fits the
   * page's outline (1.3.1). An item can override it.
   *
   * @default 3
   */
  readonly headingLevel?: AccordionHeadingLevel;

  /**
   * Gives each panel `role="region"`, named by its header, so a screen reader
   * can list it as a landmark. Turn it off when there are more than about six
   * items, or inside a `<nav>`, where a landmark per panel is noise.
   *
   * @default true
   */
  readonly panelsAsRegions?: boolean;

  /**
   * A line between items. Turn it off when the items sit in a list that has
   * its own spacing, as `SideNav` does.
   *
   * @default true
   */
  readonly divided?: AccordionVariants["divided"];

  /** The items, as `AccordionItem` elements. */
  readonly children?: ReactNode;
}

/**
 * The props of `AccordionItem`: a header button and the panel it shows.
 *
 * @public
 */
interface IAccordionItemProps extends Omit<
  ComponentPropsWithRef<"div">,
  "title"
> {
  /**
   * Identifies the item within its accordion. It is the value `value` and
   * `onValueChange` hold. Required, because the open state is kept by value.
   */
  readonly value: string;

  /**
   * The header text. It is the button's accessible name, which is why it is
   * required. Do not put a heading or a control in it: it is already both.
   */
  readonly title: ReactNode;

  /** The panel content, shown while the item is open. */
  readonly children?: ReactNode;

  /**
   * Stops the item opening or closing, and takes its header out of the tab
   * order and the arrow-key movement.
   *
   * @default false
   */
  readonly disabled?: boolean;

  /** Overrides the accordion's `headingLevel` for this item. */
  readonly headingLevel?: AccordionHeadingLevel;

  /** Class for the header button. `className` goes to the item wrapper. */
  readonly triggerClassName?: string;

  /** Class for the panel. */
  readonly panelClassName?: string;
}

/** What `Accordion` shares with its items. */
interface IAccordionContextValue {
  readonly openValues: readonly string[];
  readonly setItemOpen: (value: string, open: boolean) => void;
  readonly headingLevel: AccordionHeadingLevel;
  readonly panelsAsRegions: boolean;
  readonly divided: boolean;
}

export type {
  AccordionHeadingLevel,
  AccordionType,
  IAccordionContextValue,
  IAccordionItemProps,
  IAccordionProps,
};
