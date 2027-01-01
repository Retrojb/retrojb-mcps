"use client";

import { ChevronDown } from "lucide-react";
import {
  type KeyboardEvent,
  type ReactElement,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";

import { useControllableState } from "../../../hooks/useControllableState";
import { Button } from "../Button";
import { DropdownContext, type FocusOnOpen } from "./context";
import { Menu } from "./Menu";
import { menuStyles } from "./styles";
import type { IDropdownMenuProps } from "./types";

/**
 * A button that opens a menu of actions (APG Menu Button pattern). Arrow keys
 * move through the items, typing a letter jumps to one, and Escape closes the
 * menu and returns focus to the button. Items can be actions, links,
 * checkboxes or radios.
 *
 * @remarks
 * ### Why it is an action, close to navigation
 *
 * A menu button groups commands: "Rename", "Duplicate", "Delete". It sits in
 * Actions for that reason. It is often also where a few links go, such as a
 * user menu's "Profile" and "Sign out", which is why `MenuItem` takes `href`.
 * When every item is a link and they are the site's main sections, it is
 * navigation, and an `AppHeader`, `SideNav` or a plain list of `Link`s is the
 * better fit: menu keyboard behaviour (arrow keys, no Tab between items) is
 * not what people expect from a set of links.
 *
 * ### Why the popup is not in the top layer
 *
 * The menu is an absolutely positioned sibling of its trigger, as
 * `ComboBox`'s listbox is, and flips with CSS anchor positioning where it
 * would not fit. It is not a modal: the page behind stays usable, and a click
 * outside closes the menu.
 *
 * ### Why a custom trigger is still the menu's button
 *
 * `trigger` draws other content, such as a user's `Avatar`, in place of the
 * text button. The menu still renders the `<button>` around it, so the
 * keyboard behaviour, `aria-expanded` and focus return are the same, and
 * `label` names it ("Account menu for Ada Lovelace"). Wrapping an avatar in a
 * button of your own would lose all three.
 *
 * ### When to use `ComboBox` or `SegmentedControl` instead
 *
 * When the user is choosing a value for a form. A menu runs commands and
 * changes settings in place; it is not a form field and is not submitted.
 *
 * @example
 * ```tsx
 * <DropdownMenu label="Project">
 *   <MenuItem icon={PencilLine} onSelect={rename}>Rename</MenuItem>
 *   <MenuItem href="/settings">Settings</MenuItem>
 *   <MenuSeparator />
 *   <MenuItem intent="danger" onSelect={remove}>Delete project</MenuItem>
 * </DropdownMenu>
 * ```
 *
 * @a11y The trigger is a native `<button>` named by `label` (as its
 * `aria-label` when `iconOnly` or `trigger` is set), with
 * `aria-haspopup="menu"`, `aria-expanded` and `aria-controls`. Enter, Space
 * and Arrow Down open the menu on its first item; Arrow Up opens it on its
 * last. The menu is a `role="menu"` named by the trigger. Escape closes it
 * and returns focus to the trigger; Tab closes it and moves on; choosing an
 * action closes it and returns focus to the trigger. A click outside closes
 * it. Focus is a 2px outline. WCAG 1.3.1, 1.4.1, 1.4.3, 1.4.10, 1.4.11,
 * 1.4.12, 1.4.13, 2.1.1, 2.1.2, 2.4.3, 2.4.7, 2.4.13, 2.5.8, 3.2.1, 4.1.2.
 *
 * @see packages/ui/src/components/actions/dropdownMenu/DropdownMenuSpec.yaml
 * @see apps/retrojb-storybook/src/stories/actions/DropdownMenu.stories.tsx
 * @see apps/retrojb-storybook/src/stories/actions/DropdownMenu.mdx
 * @see apps/retrojb-storybook/src/stories/actions/accessibilityDocs/DropdownMenuAccessibility.mdx
 * @see packages/ui/src/components/actions/dropdownMenu/MenuSpec.yaml
 * @see packages/ui/src/components/navigation/appHeader/AppHeaderSpec.yaml
 *
 * @public
 */
const DropdownMenu = ({
  label,
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  align,
  density,
  intent = "secondary",
  size,
  icon,
  iconOnly = false,
  disabled,
  trigger,
  triggerClassName,
  className,
  menuClassName,
}: IDropdownMenuProps): ReactElement => {
  const slots = menuStyles({ align });
  const baseId = useId();
  const triggerId = `${baseId}-trigger`;
  const menuId = `${baseId}-menu`;

  const [isOpen, setOpen] = useControllableState<boolean>({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const [focusOnOpen, setFocusOnOpen] = useState<FocusOnOpen>("first");

  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(
    (restoreFocus: boolean): void => {
      setOpen(false);
      if (restoreFocus) triggerRef.current?.focus();
    },
    [setOpen],
  );

  // A pointer press outside the trigger and the menu closes it, without
  // moving focus: the user is pointing at something else.
  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (event: PointerEvent): void => {
      const root = rootRef.current;
      if (
        root !== null &&
        event.target instanceof Node &&
        !root.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [isOpen, setOpen]);

  const openWith = (where: FocusOnOpen): void => {
    setFocusOnOpen(where);
    setOpen(true);
  };

  const handleTriggerKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
  ): void => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      openWith("first");
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      openWith("last");
    }
  };

  const context = useMemo(
    () => ({ menuId, triggerId, open: isOpen, focusOnOpen, close }),
    [menuId, triggerId, isOpen, focusOnOpen, close],
  );

  const handleTriggerClick = (): void => {
    if (isOpen) setOpen(false);
    else openWith("first");
  };

  const triggerCommon = {
    ref: triggerRef,
    id: triggerId,
    intent,
    size,
    disabled,
    "aria-haspopup": "menu" as const,
    "aria-expanded": isOpen,
    "aria-controls": menuId,
    "data-menu-trigger": "",
    onKeyDown: handleTriggerKeyDown,
    onClick: handleTriggerClick,
  };

  return (
    <DropdownContext value={context}>
      <div
        ref={rootRef}
        data-menu-anchor=""
        className={slots.root({ class: className })}
      >
        {trigger != null && trigger !== false ? (
          <button
            ref={triggerRef}
            type="button"
            id={triggerId}
            disabled={disabled}
            aria-label={label}
            aria-haspopup="menu"
            aria-expanded={isOpen}
            aria-controls={menuId}
            data-menu-trigger=""
            onKeyDown={handleTriggerKeyDown}
            onClick={handleTriggerClick}
            className={slots.customTrigger({ class: triggerClassName })}
          >
            {trigger}
          </button>
        ) : iconOnly && icon !== undefined ? (
          <Button
            {...triggerCommon}
            iconOnly
            startIcon={icon}
            aria-label={label}
          />
        ) : (
          <Button
            {...triggerCommon}
            {...(icon === undefined ? {} : { startIcon: icon })}
            text={label}
            endIcon={ChevronDown}
          />
        )}
        <Menu
          hidden={!isOpen}
          {...(density === undefined ? {} : { density })}
          data-menu-popup=""
          className={slots.popup({ class: menuClassName })}
        >
          {children}
        </Menu>
      </div>
    </DropdownContext>
  );
};

export { DropdownMenu };
