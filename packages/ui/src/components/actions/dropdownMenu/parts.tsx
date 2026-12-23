"use client";

import { Check } from "lucide-react";
import {
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  useContext,
  useId,
  useMemo,
} from "react";

import { useControllableState } from "../../../hooks/useControllableState";
import { Icon } from "../../content/icon";
import { RoutedAnchor } from "../../foundations/retroUiProvider/RoutedAnchor";
import { MenuRadioContext, useMenuContext, useMenuDensity } from "./context";
import { menuStyles } from "./styles";
import type {
  IMenuCheckboxItemProps,
  IMenuGroupProps,
  IMenuItemProps,
  IMenuRadioGroupProps,
  IMenuRadioItemProps,
  IMenuSeparatorProps,
} from "./types";

interface IContentProps {
  readonly icon: IMenuItemProps["icon"];
  readonly indicator?: ReactNode;
  readonly shortcut: string | undefined;
  readonly children: ReactNode;
}

/** The indicator column, the label and the shortcut, shared by every item. */
const ItemContent = ({
  icon,
  indicator,
  shortcut,
  children,
}: IContentProps): ReactElement => {
  const slots = menuStyles({ density: useMenuDensity() });
  return (
    <>
      <span aria-hidden="true" className={slots.indicator()}>
        {indicator ??
          (icon === undefined ? null : <Icon icon={icon} size="sm" />)}
      </span>
      <span data-menu-label="" className={slots.itemLabel()}>
        {children}
      </span>
      {shortcut === undefined ? null : (
        // Hidden: the app binds the shortcut, and `aria-keyshortcuts` is the
        // place to expose it, which the caller can pass.
        <span aria-hidden="true" className={slots.shortcut()}>
          {shortcut}
        </span>
      )}
    </>
  );
};

/**
 * One action in a menu, or a link with `href`. Choosing it runs `onSelect`
 * and closes the menu.
 *
 * @public
 */
const MenuItem = ({
  children,
  icon,
  shortcut,
  intent,
  keepOpen = false,
  textValue,
  href,
  external = false,
  onSelect,
  onClick,
  className,
  disabled,
  type = "button",
  ...props
}: IMenuItemProps): ReactElement => {
  const menu = useMenuContext("MenuItem");
  const slots = menuStyles({ intent, density: menu.density });
  const content = (
    <ItemContent icon={icon} shortcut={shortcut}>
      {children}
      {href !== undefined && external ? (
        <span className="sr-only"> (opens in a new tab)</span>
      ) : null}
    </ItemContent>
  );

  const choose = (event: MouseEvent<HTMLElement>): void => {
    onSelect?.(event);
    if (!keepOpen) menu.onItemChosen();
  };

  if (href !== undefined) {
    return (
      <RoutedAnchor
        href={disabled === true ? undefined : href}
        role="menuitem"
        tabIndex={-1}
        data-text-value={textValue}
        aria-disabled={disabled === true ? true : undefined}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer noopener" : undefined}
        className={slots.item({ class: className })}
        onClick={(event) => {
          if (disabled === true) {
            event.preventDefault();
            return;
          }
          choose(event);
        }}
      >
        {content}
      </RoutedAnchor>
    );
  }

  return (
    <button
      {...props}
      type={type}
      role="menuitem"
      tabIndex={-1}
      disabled={disabled}
      data-text-value={textValue}
      className={slots.item({ class: className })}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) choose(event);
      }}
    >
      {content}
    </button>
  );
};

/**
 * An item that turns a setting on or off, with a check mark. The menu stays
 * open after it is chosen, so several can be toggled in a row.
 *
 * @public
 */
const MenuCheckboxItem = ({
  children,
  icon,
  shortcut,
  intent,
  keepOpen = true,
  textValue,
  checked,
  defaultChecked = false,
  onCheckedChange,
  onClick,
  className,
  type = "button",
  ...props
}: IMenuCheckboxItemProps): ReactElement => {
  const menu = useMenuContext("MenuCheckboxItem");
  const slots = menuStyles({ intent, density: menu.density });
  const [on, setOn] = useControllableState<boolean>({
    value: checked,
    defaultValue: defaultChecked,
    onChange: onCheckedChange,
  });

  return (
    <button
      {...props}
      type={type}
      role="menuitemcheckbox"
      aria-checked={on}
      tabIndex={-1}
      data-text-value={textValue}
      className={slots.item({ class: className })}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        setOn(!on);
        if (!keepOpen) menu.onItemChosen();
      }}
    >
      <ItemContent
        icon={icon}
        shortcut={shortcut}
        indicator={on ? <Icon icon={Check} size="sm" /> : null}
      >
        {children}
      </ItemContent>
    </button>
  );
};

/**
 * A set of `MenuRadioItem`s, one of which is chosen, under a visible label.
 *
 * @public
 */
const MenuRadioGroup = ({
  label,
  value,
  defaultValue,
  onValueChange,
  children,
  className,
  ...props
}: IMenuRadioGroupProps): ReactElement => {
  const slots = menuStyles({ density: useMenuDensity() });
  const labelId = useId();
  const [chosen, setChosen] = useControllableState<string | undefined>({
    value,
    defaultValue,
    onChange:
      onValueChange === undefined
        ? undefined
        : (next) => {
            if (next !== undefined) onValueChange(next);
          },
  });
  const context = useMemo(
    () => ({ value: chosen, setValue: (next: string) => setChosen(next) }),
    [chosen, setChosen],
  );

  return (
    <MenuRadioContext value={context}>
      <div
        {...props}
        role="group"
        aria-labelledby={labelId}
        className={className}
      >
        <p id={labelId} className={slots.groupLabel()}>
          {label}
        </p>
        {children}
      </div>
    </MenuRadioContext>
  );
};

/**
 * One choice in a `MenuRadioGroup`, with a dot when chosen. The menu stays
 * open after it is chosen.
 *
 * @public
 */
const MenuRadioItem = ({
  children,
  icon,
  shortcut,
  intent,
  keepOpen = true,
  textValue,
  value,
  onClick,
  className,
  type = "button",
  ...props
}: IMenuRadioItemProps): ReactElement => {
  const menu = useMenuContext("MenuRadioItem");
  const group = useContext(MenuRadioContext);
  if (group === null) {
    throw new Error(
      "<MenuRadioItem> must be rendered inside <MenuRadioGroup>.",
    );
  }
  const slots = menuStyles({ intent, density: menu.density });
  const on = group.value === value;

  return (
    <button
      {...props}
      type={type}
      role="menuitemradio"
      aria-checked={on}
      tabIndex={-1}
      data-text-value={textValue}
      className={slots.item({ class: className })}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        group.setValue(value);
        if (!keepOpen) menu.onItemChosen();
      }}
    >
      <ItemContent
        icon={icon}
        shortcut={shortcut}
        indicator={
          on ? (
            // A solid 8px dot: the chosen state, as shape, not colour.
            <span className="size-2 rounded-full bg-current" />
          ) : null
        }
      >
        {children}
      </ItemContent>
    </button>
  );
};

/**
 * Related items under a heading that also names the group.
 *
 * @public
 */
const MenuGroup = ({
  label,
  children,
  className,
  ...props
}: IMenuGroupProps): ReactElement => {
  const slots = menuStyles({ density: useMenuDensity() });
  const labelId = useId();
  return (
    <div
      {...props}
      role="group"
      aria-labelledby={labelId}
      className={className}
    >
      <p id={labelId} className={slots.groupLabel()}>
        {label}
      </p>
      {children}
    </div>
  );
};

/**
 * A line between groups of items.
 *
 * @public
 */
const MenuSeparator = ({
  className,
  ...props
}: IMenuSeparatorProps): ReactElement => {
  const slots = menuStyles({ density: useMenuDensity() });
  return (
    <div
      {...props}
      role="separator"
      className={slots.separator({ class: className })}
    />
  );
};

export {
  MenuCheckboxItem,
  MenuGroup,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
};
