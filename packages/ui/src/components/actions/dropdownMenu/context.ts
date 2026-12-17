"use client";
/*
 * The channels between a menu and its items.
 *
 * `MenuContext` tells an item what to do once it is chosen: a dropdown closes
 * and returns focus to its trigger, a menu shown on its own does nothing.
 * `MenuRadioContext` carries a radio group's value to its items.
 *
 * `DropdownContext` carries the trigger's id and how the menu was opened to
 * the `Menu` the dropdown renders, so the menu is named by the trigger and
 * focuses its first (or, after Arrow Up, last) item.
 */
import { createContext, useContext } from "react";

interface IMenuContextValue {
  /** Called after an item is chosen, unless it keeps the menu open. */
  readonly onItemChosen: () => void;
}

/** @internal */
const MenuContext = createContext<IMenuContextValue | null>(null);

/**
 * Reads the surrounding menu, or throws naming the orphaned part.
 *
 * @internal
 */
const useMenuContext = (part: string): IMenuContextValue => {
  const value = useContext(MenuContext);
  if (value === null) {
    throw new Error(
      `<${part}> must be rendered inside <Menu> or <DropdownMenu>.`,
    );
  }
  return value;
};

interface IMenuRadioContextValue {
  readonly value: string | undefined;
  readonly setValue: (value: string) => void;
}

/** @internal */
const MenuRadioContext = createContext<IMenuRadioContextValue | null>(null);

/** Where focus goes when a dropdown's menu opens. */
type FocusOnOpen = "first" | "last";

interface IDropdownContextValue {
  readonly menuId: string;
  readonly triggerId: string;
  readonly open: boolean;
  readonly focusOnOpen: FocusOnOpen;
  /** Closes, and returns focus to the trigger when `restoreFocus`. */
  readonly close: (restoreFocus: boolean) => void;
}

/** @internal */
const DropdownContext = createContext<IDropdownContextValue | null>(null);

export { DropdownContext, MenuContext, MenuRadioContext, useMenuContext };
export type {
  FocusOnOpen,
  IDropdownContextValue,
  IMenuContextValue,
  IMenuRadioContextValue,
};
