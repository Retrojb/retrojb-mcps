"use client";

import {
  type FocusEvent,
  type KeyboardEvent,
  type ReactElement,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from "react";

import { DropdownContext, MenuContext } from "./context";
import { menuStyles } from "./styles";
import type { IMenuProps } from "./types";

/** The selector for every item role a menu holds. */
const ITEM_SELECTOR =
  '[role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]';

/** How long typed characters build one typeahead search, in ms. */
const TYPEAHEAD_MS = 500;

/** This menu's enabled items, in DOM order. */
const itemsOf = (menu: HTMLElement): HTMLElement[] =>
  Array.from(menu.querySelectorAll<HTMLElement>(ITEM_SELECTOR)).filter(
    (item) =>
      item.closest('[role="menu"]') === menu &&
      !(item as HTMLButtonElement).disabled,
  );

/**
 * The text typeahead matches an item by: `textValue`, else the label, not
 * the shortcut hint after it.
 */
const textOf = (item: HTMLElement): string =>
  (
    item.dataset["textValue"] ??
    item.querySelector("[data-menu-label]")?.textContent ??
    item.textContent ??
    ""
  )
    .trim()
    .toLowerCase();

/**
 * A list of actions with menu keyboard behaviour: Arrow Down and Up move
 * between items and wrap, Home and End jump to the ends, and typing a letter
 * moves to the next item starting with it. Used inside `DropdownMenu`, or on
 * its own with a `label`.
 *
 * @remarks
 * ### Why the items are not in the tab order
 *
 * A menu is one tab stop. Tab moves past it, and the arrow keys move within
 * it, as in any desktop menu (APG Menu pattern). On its own the menu keeps
 * the last focused item as its tab stop; inside a dropdown, opening it moves
 * focus to the first item, or the last after Arrow Up.
 *
 * ### Why disabled items are skipped
 *
 * Disabled items use the native `disabled` attribute, so they leave the
 * arrow-key order as well as the tab order. They stay visible and dimmed, so
 * the user can see the option exists.
 *
 * @example
 * ```tsx
 * <Menu label="Text formatting">
 *   <MenuCheckboxItem defaultChecked>Bold</MenuCheckboxItem>
 *   <MenuItem onSelect={clear}>Clear formatting</MenuItem>
 * </Menu>
 * ```
 *
 * @a11y Renders a `<div role="menu">` named by `label`, or by the trigger
 * inside a `DropdownMenu`. Items are `menuitem`, `menuitemcheckbox` or
 * `menuitemradio`, built on native `<button>` and `<a>` elements. Arrow Down
 * and Up move and wrap, Home and End go to the ends, a printable character
 * moves to the next item starting with it, and Enter or Space chooses an
 * item. Focus is a 2px outline drawn inside the item, plus a raised fill.
 * WCAG 1.3.1, 1.4.1, 1.4.3, 1.4.11, 1.4.12, 2.1.1, 2.4.3, 2.4.7, 2.4.13,
 * 2.5.8, 4.1.2.
 *
 * @see packages/ui/src/components/actions/dropdownMenu/MenuSpec.yaml
 * @see apps/retrojb-storybook/src/stories/actions/DropdownMenu.stories.tsx
 * @see apps/retrojb-storybook/src/stories/actions/DropdownMenu.mdx
 * @see apps/retrojb-storybook/src/stories/actions/accessibilityDocs/DropdownMenuAccessibility.mdx
 * @see packages/ui/src/components/actions/dropdownMenu/DropdownMenuSpec.yaml
 *
 * @public
 */
const Menu = ({
  label,
  density = "default",
  className,
  children,
  onKeyDown,
  onFocus,
  ...props
}: IMenuProps): ReactElement => {
  const dropdown = useContext(DropdownContext);
  const slots = menuStyles({ density });
  const ref = useRef<HTMLDivElement>(null);
  const search = useRef({ text: "", at: 0 });

  const context = useMemo(
    () => ({
      onItemChosen: (): void => dropdown?.close(true),
      density,
    }),
    [dropdown, density],
  );

  /*
   * On its own, the menu is one tab stop: the first enabled item, until
   * another is focused. Set on the DOM rather than in each item's props so
   * the items need no index; React leaves the attribute alone afterwards
   * because the prop it rendered does not change.
   */
  useEffect(() => {
    const menu = ref.current;
    if (menu === null || dropdown !== null) return;
    const items = itemsOf(menu);
    if (!items.some((item) => item.tabIndex === 0)) {
      const first = items[0];
      if (first !== undefined) first.tabIndex = 0;
    }
  });

  // Inside a dropdown: focus the first or last item when it opens.
  useEffect(() => {
    const menu = ref.current;
    if (menu === null || dropdown === null || !dropdown.open) return;
    const items = itemsOf(menu);
    const target =
      dropdown.focusOnOpen === "last" ? items[items.length - 1] : items[0];
    target?.focus();
  }, [dropdown, dropdown?.open, dropdown?.focusOnOpen]);

  const move = (to: HTMLElement | undefined): void => {
    to?.focus();
  };

  const handleFocus = (event: FocusEvent<HTMLDivElement>): void => {
    onFocus?.(event);
    const menu = ref.current;
    if (menu === null || dropdown !== null) return;
    if (!(event.target instanceof HTMLElement)) return;
    if (!event.target.matches(ITEM_SELECTOR)) return;
    for (const item of itemsOf(menu)) {
      item.tabIndex = item === event.target ? 0 : -1;
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    const menu = ref.current;
    if (menu === null) return;

    const items = itemsOf(menu);
    const current = items.indexOf(document.activeElement as HTMLElement);

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        move(items[(current + 1) % items.length]);
        return;
      case "ArrowUp":
        event.preventDefault();
        move(items[(current - 1 + items.length) % items.length]);
        return;
      case "Home":
        event.preventDefault();
        move(items[0]);
        return;
      case "End":
        event.preventDefault();
        move(items[items.length - 1]);
        return;
      case "Escape":
        if (dropdown === null) return;
        event.preventDefault();
        dropdown.close(true);
        return;
      case "Tab": {
        if (dropdown === null) return;
        /*
         * Hiding the menu now would remove the focused item before the
         * browser moves focus, and focus would fall to the page. So move it
         * to the trigger first: Tab then goes on from the trigger, which is
         * where the menu sits in the tab order, and Shift+Tab lands on the
         * trigger itself.
         */
        const trigger = document.getElementById(dropdown.triggerId);
        if (event.shiftKey) {
          event.preventDefault();
          dropdown.close(true);
        } else {
          trigger?.focus();
          dropdown.close(false);
        }
        return;
      }
      default:
        break;
    }

    // Typeahead: one printable character, no modifier.
    if (
      event.key.length !== 1 ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      event.key === " "
    ) {
      return;
    }
    const now = Date.now();
    const state = search.current;
    state.text =
      now - state.at > TYPEAHEAD_MS
        ? event.key.toLowerCase()
        : state.text + event.key.toLowerCase();
    state.at = now;
    // Search from the item after the current one, so pressing a letter again
    // moves to the next match.
    const ordered = [
      ...items.slice(current + 1),
      ...items.slice(0, current + 1),
    ];
    const match =
      ordered.find((item) => textOf(item).startsWith(state.text)) ??
      ordered.find((item) => textOf(item).startsWith(event.key.toLowerCase()));
    if (match !== undefined) {
      event.preventDefault();
      match.focus();
    }
  };

  const named =
    dropdown === null
      ? { "aria-label": label }
      : { id: dropdown.menuId, "aria-labelledby": dropdown.triggerId };

  return (
    <MenuContext value={context}>
      <div
        {...props}
        {...named}
        ref={ref}
        role="menu"
        data-surface="overlay"
        className={slots.menu({ class: className })}
        onKeyDown={handleKeyDown}
        onFocus={handleFocus}
      >
        {children}
      </div>
    </MenuContext>
  );
};

export { Menu };
