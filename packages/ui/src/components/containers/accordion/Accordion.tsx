"use client";

import {
  type KeyboardEvent,
  type ReactElement,
  useCallback,
  useMemo,
  useRef,
} from "react";

import { useControllableState } from "../../../hooks/useControllableState";
import { useIsomorphicLayoutEffect } from "../../../hooks/useIsomorphicLayoutEffect";
import { AccordionContext } from "./context";
import { accordionStyles } from "./styles";
import type { IAccordionContextValue, IAccordionProps } from "./types";

const EMPTY: readonly string[] = [];

/**
 * The enabled header buttons that belong to this accordion, in DOM order. The
 * `closest` check leaves out the headers of an accordion nested in a panel.
 */
const ownTriggers = (root: HTMLElement): HTMLButtonElement[] =>
  Array.from(
    root.querySelectorAll<HTMLButtonElement>("[data-accordion-trigger]"),
  ).filter(
    (trigger) =>
      trigger.closest("[data-accordion-root]") === root && !trigger.disabled,
  );

/**
 * A stack of headings that each show or hide a panel of content (APG Accordion
 * pattern). `type="multiple"` lets several panels be open at once and
 * `type="single"` keeps at most one open; `value` is always an array of open
 * item values.
 *
 * @remarks
 * ### Why `value` is an array in both modes
 *
 * One shape for both types means switching `type` never changes the type of
 * `value`, `defaultValue` or `onValueChange`, and a caller that stores the
 * state (in `localStorage`, in the URL) stores the same thing either way. In
 * `single` mode the array holds at most one value.
 *
 * ### Why the header is a button inside a heading
 *
 * The heading puts each item in a screen reader's heading list, so a long
 * page of items can be skimmed (1.3.1, 2.4.6). The button inside it is what
 * is focused and pressed, and carries `aria-expanded`. A heading with a click
 * handler would be neither focusable nor announced as operable.
 *
 * ### When to use `TabGroup` instead
 *
 * When exactly one panel should show at all times and the headers fit in a
 * row. An accordion can have every item closed.
 *
 * @example
 * ```tsx
 * <Accordion type="single" defaultValue={["billing"]}>
 *   <AccordionItem value="billing" title="Billing">Paid monthly.</AccordionItem>
 *   <AccordionItem value="security" title="Security">Two-factor is on.</AccordionItem>
 * </Accordion>
 * ```
 *
 * @a11y Each item is a heading (`<h3>` by default, set by `headingLevel`)
 * wrapping a native `<button>` named by `title`, with `aria-expanded` and
 * `aria-controls`. The panel is `aria-labelledby` the button, has
 * `role="region"` unless `panelsAsRegions` is off, and is `hidden` while
 * closed, so its content leaves the tab order. Enter and Space toggle an item;
 * Tab moves through headers and open panels in order; Arrow Down and Up move
 * between headers and wrap, and Home and End go to the first and last. The
 * chevron turns as a visible state cue. Focus is a 2px outline at a 2px
 * offset. WCAG 1.3.1, 1.4.1, 1.4.3, 1.4.11, 1.4.12, 2.1.1, 2.3.3, 2.4.3, 2.4.6,
 * 2.4.7, 2.4.13, 2.5.8, 4.1.2.
 *
 * @see packages/ui/src/components/containers/accordion/AccordionSpec.yaml
 * @see apps/retrojb-storybook/src/stories/containers/Accordion.stories.tsx
 * @see apps/retrojb-storybook/src/stories/containers/Accordion.mdx
 * @see apps/retrojb-storybook/src/stories/containers/accessibilityDocs/AccordionAccessibility.mdx
 * @see packages/ui/src/components/navigation/TabGroup/TabGroupSpec.yaml
 *
 * @public
 */
const Accordion = ({
  type = "multiple",
  value,
  defaultValue = EMPTY,
  onValueChange,
  headingLevel = 3,
  panelsAsRegions = true,
  divided,
  className,
  children,
  onKeyDown,
  ...props
}: IAccordionProps): ReactElement => {
  const slots = accordionStyles({ divided });

  const [openValues, setOpenValues] = useControllableState<readonly string[]>({
    value,
    defaultValue,
    onChange:
      onValueChange === undefined
        ? undefined
        : (next) => onValueChange([...next]),
  });

  /*
   * The latest open values, so two toggles in the same tick (two items
   * opening themselves on mount) build on each other instead of on the same
   * stale render. `useControllableState` has no functional updater.
   */
  const latest = useRef(openValues);
  useIsomorphicLayoutEffect(() => {
    latest.current = openValues;
  }, [openValues]);

  const setItemOpen = useCallback(
    (itemValue: string, open: boolean): void => {
      const current = latest.current;
      if (current.includes(itemValue) === open) return;

      let next: readonly string[];
      if (!open) next = current.filter((v) => v !== itemValue);
      else if (type === "single") next = [itemValue];
      else next = [...current, itemValue];

      latest.current = next;
      setOpenValues(next);
    },
    [setOpenValues, type],
  );

  const context = useMemo<IAccordionContextValue>(
    () => ({
      openValues,
      setItemOpen,
      headingLevel,
      panelsAsRegions,
      divided: divided ?? true,
    }),
    [openValues, setItemOpen, headingLevel, panelsAsRegions, divided],
  );

  /*
   * Arrow Down and Up, Home and End between headers, the optional keys in the
   * APG pattern. Handled once on the root and only for this accordion's own
   * headers, so focus in a panel's content and nested accordions are left
   * alone. A modified key or one the caller already handled is not touched.
   */
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    onKeyDown?.(event);
    if (
      event.defaultPrevented ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    )
      return;

    const root = event.currentTarget;
    const target = event.target;
    if (
      !(target instanceof HTMLElement) ||
      !target.hasAttribute("data-accordion-trigger") ||
      target.closest("[data-accordion-root]") !== root
    ) {
      return;
    }

    const triggers = ownTriggers(root);
    const index = triggers.indexOf(target as HTMLButtonElement);
    if (index === -1) return;

    let next: HTMLButtonElement | undefined;
    switch (event.key) {
      case "ArrowDown":
        next = triggers[(index + 1) % triggers.length];
        break;
      case "ArrowUp":
        next = triggers[(index - 1 + triggers.length) % triggers.length];
        break;
      case "Home":
        next = triggers[0];
        break;
      case "End":
        next = triggers[triggers.length - 1];
        break;
      default:
        return;
    }
    event.preventDefault();
    next?.focus();
  };

  return (
    <AccordionContext value={context}>
      <div
        data-accordion-root=""
        className={slots.root({ class: className })}
        onKeyDown={handleKeyDown}
        {...props}
      >
        {children}
      </div>
    </AccordionContext>
  );
};

export { Accordion };
