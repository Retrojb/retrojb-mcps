import type { LucideIcon } from "lucide-react";
import type { ComponentPropsWithRef, MouseEvent, ReactNode } from "react";

import type { ButtonVariants } from "../Button/styles";
import type { MenuVariants } from "./styles";

/**
 * The props of `Menu`: a list of actions with menu keyboard behaviour.
 *
 * @public
 */
interface IMenuProps extends Omit<ComponentPropsWithRef<"div">, "role"> {
  /**
   * The menu's accessible name. Required for a menu shown on its own; inside
   * a `DropdownMenu` the trigger names it and this is ignored.
   */
  readonly label?: string;

  /** The items: `MenuItem`, `MenuCheckboxItem`, `MenuRadioGroup`, `MenuGroup`, `MenuSeparator`. */
  readonly children?: ReactNode;

  /**
   * The room around the items. `comfortable` makes items 48px tall with more
   * padding and the medium body text, for short menus such as an account
   * menu.
   *
   * @default "default"
   */
  readonly density?: MenuVariants["density"];
}

/**
 * The props of `DropdownMenu`: a button that opens a menu of actions.
 *
 * @public
 */
interface IDropdownMenuProps extends Pick<MenuVariants, "align"> {
  /**
   * The trigger's text and the menu's accessible name. Required. With
   * `iconOnly` it is the trigger's `aria-label` instead of visible text.
   */
  readonly label: string;

  /** The menu's items. */
  readonly children?: ReactNode;

  /**
   * Whether the menu is open. Controlled: pass it with `onOpenChange`. Leave
   * it `undefined` to let the menu own the state.
   */
  readonly open?: boolean;

  /** Whether the menu is open on mount, while uncontrolled. @default false */
  readonly defaultOpen?: boolean;

  /**
   * Called when the menu opens or closes: the trigger, Escape, Tab, a click
   * outside, or choosing an item.
   */
  readonly onOpenChange?: (open: boolean) => void;

  /**
   * Which edge of the trigger the menu lines up with.
   *
   * @default start
   */
  readonly align?: MenuVariants["align"];

  /** The trigger's intent. @default secondary */
  readonly intent?: ButtonVariants["intent"];

  /** The trigger's size. @default md */
  readonly size?: ButtonVariants["size"];

  /** An icon before the trigger text, or the whole trigger with `iconOnly`. */
  readonly icon?: LucideIcon;

  /**
   * Draws the trigger as a square icon button, named by `label`. Needs
   * `icon`.
   *
   * @default false
   */
  readonly iconOnly?: boolean;

  /**
   * Draws your own content as the trigger, such as an `Avatar`, in place of
   * the text button. It is still a `<button>` owned by the menu, with the
   * same keyboard behaviour and ARIA, named by `label` through `aria-label`.
   * Make the content decorative (`Avatar`'s `decorative`), so the name is not
   * read twice. `intent`, `size`, `icon` and `iconOnly` are ignored.
   */
  readonly trigger?: ReactNode;

  /**
   * Class for the button around a custom `trigger`. Pass `rounded-circle`
   * for a round avatar, so the focus outline follows its shape.
   */
  readonly triggerClassName?: string;

  /** Disables the trigger. */
  readonly disabled?: boolean;

  /** Class for the wrapper around the trigger and the popup. */
  readonly className?: string;

  /** Class for the menu popup. */
  readonly menuClassName?: string;

  /**
   * The room around the items. `comfortable` makes items 48px tall with more
   * padding and the medium body text, for short menus such as an account
   * menu.
   *
   * @default "default"
   */
  readonly density?: MenuVariants["density"];
}

/**
 * What every menu item shares.
 *
 * @public
 */
interface IMenuItemBaseProps {
  /** The item's text, and its accessible name. */
  readonly children: ReactNode;

  /** A decorative Lucide icon before the text. */
  readonly icon?: LucideIcon;

  /**
   * A keyboard shortcut shown at the end, as a hint (`⌘S`). The component
   * does not bind it; the app does.
   */
  readonly shortcut?: string;

  /**
   * `danger` for an item that destroys data.
   *
   * @default default
   */
  readonly intent?: MenuVariants["intent"];

  /**
   * The text typeahead matches, when `children` is not plain text.
   */
  readonly textValue?: string;
}

/**
 * The props of `MenuItem`: an action, or a link with `href`.
 *
 * @public
 */
interface IMenuItemProps
  extends
    IMenuItemBaseProps,
    Omit<ComponentPropsWithRef<"button">, "children" | "role" | "onSelect"> {
  /**
   * Keeps the menu open after the item is chosen. Off, because choosing an action is done with the menu.
   *
   * @default false
   */
  readonly keepOpen?: boolean;

  /**
   * Makes the item a link to this address, rendered through the router
   * registered on `RetroUIProvider`. Without it the item is a button.
   */
  readonly href?: string;

  /** Opens `href` in a new tab and says so to assistive technology. */
  readonly external?: boolean;

  /**
   * Called when the item is chosen, by click, Enter or Space. The menu then
   * closes unless `keepOpen` is set.
   */
  readonly onSelect?: (event: MouseEvent<HTMLElement>) => void;
}

/**
 * The props of `MenuCheckboxItem`: an item that toggles a setting.
 *
 * @public
 */
interface IMenuCheckboxItemProps
  extends
    IMenuItemBaseProps,
    Omit<ComponentPropsWithRef<"button">, "children" | "role" | "onSelect"> {
  /**
   * Keeps the menu open after the item is chosen. On, so several settings can be changed in a row.
   *
   * @default true
   */
  readonly keepOpen?: boolean;

  /** Whether it is on. Controlled: pass it with `onCheckedChange`. */
  readonly checked?: boolean;
  /** Whether it is on at mount, while uncontrolled. @default false */
  readonly defaultChecked?: boolean;
  /** Called with the new state when the item is chosen. */
  readonly onCheckedChange?: (checked: boolean) => void;
}

/**
 * The props of `MenuRadioGroup`: a set of items, one of which is chosen.
 *
 * @public
 */
interface IMenuRadioGroupProps extends Omit<
  ComponentPropsWithRef<"div">,
  "role" | "defaultValue"
> {
  /** The group's name, shown above its items and read with them. Required. */
  readonly label: string;
  /** The chosen item's value. Controlled: pass it with `onValueChange`. */
  readonly value?: string;
  /** The chosen value at mount, while uncontrolled. */
  readonly defaultValue?: string;
  /** Called with the newly chosen value. */
  readonly onValueChange?: (value: string) => void;
  /** The group's `MenuRadioItem` elements. */
  readonly children?: ReactNode;
}

/**
 * The props of `MenuRadioItem`: one choice in a `MenuRadioGroup`.
 *
 * @public
 */
interface IMenuRadioItemProps
  extends
    IMenuItemBaseProps,
    Omit<ComponentPropsWithRef<"button">, "children" | "role" | "value"> {
  /**
   * Keeps the menu open after the item is chosen. On, so several settings can be changed in a row.
   *
   * @default true
   */
  readonly keepOpen?: boolean;

  /** This choice's value in the group. Required. */
  readonly value: string;
}

/**
 * The props of `MenuGroup`: related items under a heading.
 *
 * @public
 */
interface IMenuGroupProps extends Omit<ComponentPropsWithRef<"div">, "role"> {
  /** The group's heading, which also names it. Required. */
  readonly label: string;
  /** The group's items. */
  readonly children?: ReactNode;
}

/**
 * The props of `MenuSeparator`: a line between groups of items.
 *
 * @public
 */
type IMenuSeparatorProps = Omit<
  ComponentPropsWithRef<"div">,
  "role" | "children"
>;

export type {
  IDropdownMenuProps,
  IMenuCheckboxItemProps,
  IMenuGroupProps,
  IMenuItemBaseProps,
  IMenuItemProps,
  IMenuProps,
  IMenuRadioGroupProps,
  IMenuRadioItemProps,
  IMenuSeparatorProps,
};
