import type { LucideIcon } from "lucide-react";
import type { ComponentPropsWithRef, ReactNode } from "react";

import type { FABVariants } from "./styles";

/**
 * What every `FAB` takes: its name, its icon, and where and how it is drawn.
 * The mode-specific props are in `IFABButtonProps` and `IFABMenuProps`.
 *
 * @public
 */
interface IFABBaseProps extends FABVariants {
  /**
   * The FAB's accessible name, always, set as `aria-label`. Required: an
   * icon-only button has no other name (WCAG 4.1.2). With `extended` it is
   * also the visible text, so the name matches what is on screen (2.5.3). In
   * menu mode it names the menu as well. Keep it the same when a toggle
   * changes state; `aria-pressed` says whether it is on.
   */
  readonly label: string;

  /** The icon, a Lucide icon component. Decorative: the name is `label`. */
  readonly icon: LucideIcon;

  /**
   * Fill and colour. `secondary` is the overlay surface with a
   * `--border-strong` edge, which keeps an edge over a photo.
   *
   * @default primary
   */
  readonly intent?: FABVariants["intent"];

  /**
   * 40px (`md`) or 48px (`lg`). Only `lg` meets the 44px target in WCAG 2.5.5.
   *
   * @default lg
   */
  readonly size?: FABVariants["size"];

  /**
   * Shows `label` as text beside the icon, as a pill. Use it where there is
   * room and the icon alone is not obvious.
   *
   * @default false
   */
  readonly extended?: FABVariants["extended"];

  /**
   * `fixed` pins the FAB to the viewport, 16px from the edges. `absolute`
   * pins it 12px inside the nearest positioned ancestor, such as the wrapper
   * around a `GraphicCard`'s image.
   *
   * @default fixed
   */
  readonly position?: FABVariants["position"];

  /**
   * The corner it sits in. `end` and `start` are logical, so `end` is the
   * right in a left-to-right page. In menu mode the menu lines up with the
   * same edge.
   *
   * @default bottom-end
   */
  readonly placement?: FABVariants["placement"];

  /**
   * Hides the FAB at and above this breakpoint (`sm` 40rem, `md` 48rem, `lg`
   * 64rem, `xl` 80rem), for a FAB only small screens need. Hidden with
   * `display: none`, so it also leaves the tab order. Unset, it always shows.
   */
  readonly hideFrom?: FABVariants["hideFrom"];

  /** Disables the FAB with the native `disabled` attribute. */
  readonly disabled?: boolean;

  /**
   * Class for the outermost element: the `<button>` in action and toggle
   * mode, the wrapper around the trigger and menu in menu mode.
   */
  readonly className?: string;
}

/**
 * A FAB that runs an action, or toggles on and off when `pressed` or
 * `defaultPressed` is set.
 *
 * @remarks
 * `children`, `type`, `aria-pressed` and `aria-label` are removed from the
 * native props because the component owns them: the content is the icon and
 * `label`, `aria-pressed` comes from `pressed`, and `aria-label` from `label`.
 *
 * @public
 */
interface IFABButtonProps
  extends
    Omit<
      ComponentPropsWithRef<"button">,
      | "children"
      | "type"
      | "aria-pressed"
      | "aria-label"
      | "className"
      | "disabled"
    >,
    IFABBaseProps {
  /**
   * Whether a toggle FAB is on. Controlled: pass it with `onPressedChange`.
   * Setting this or `defaultPressed` makes the FAB a toggle button with
   * `aria-pressed`; leave both unset for a plain action.
   */
  readonly pressed?: boolean;

  /**
   * Whether an uncontrolled toggle FAB starts on. Setting it makes the FAB a
   * toggle.
   */
  readonly defaultPressed?: boolean;

  /**
   * Called with the next state when a toggle FAB is pressed, controlled or
   * not. Not called when your `onClick` calls `preventDefault`.
   */
  readonly onPressedChange?: (pressed: boolean) => void;

  /**
   * The icon drawn while pressed, such as `HeartOff` or `BookmarkCheck`.
   * Without it, `icon` is drawn filled while pressed, so the state is a change
   * of shape and not only of colour.
   */
  readonly pressedIcon?: LucideIcon;

  /**
   * The native button type. `FAB` changes the HTML default of `"submit"` to
   * `"button"`, so it never submits a surrounding form by accident.
   *
   * @default button
   */
  readonly type?: ComponentPropsWithRef<"button">["type"];

  /** Not allowed: menu items make a menu FAB. See `IFABMenuProps`. */
  readonly children?: never;

  /** Menu mode only. */
  readonly open?: never;

  /** Menu mode only. */
  readonly defaultOpen?: never;

  /** Menu mode only. */
  readonly onOpenChange?: never;

  /** Menu mode only. */
  readonly menuClassName?: never;
}

/**
 * A FAB that opens a menu of actions: the trigger of a `DropdownMenu`.
 *
 * @public
 */
interface IFABMenuProps extends IFABBaseProps {
  /**
   * The menu's items: `MenuItem`, `MenuCheckboxItem`, `MenuRadioGroup`,
   * `MenuGroup`, `MenuSeparator`. Passing them is what makes this a menu FAB.
   */
  readonly children: ReactNode;

  /**
   * Whether the menu is open. Controlled: pass it with `onOpenChange`. Leave
   * it `undefined` to let the menu own the state.
   */
  readonly open?: boolean;

  /**
   * Whether the menu is open on mount, while uncontrolled.
   *
   * @default false
   */
  readonly defaultOpen?: boolean;

  /**
   * Called when the menu opens or closes: the FAB, Escape, Tab, a click
   * outside, or choosing an item.
   */
  readonly onOpenChange?: (open: boolean) => void;

  /** Class for the menu popup. */
  readonly menuClassName?: string;

  /** Toggle mode only. */
  readonly pressed?: never;

  /** Toggle mode only. */
  readonly defaultPressed?: never;

  /** Toggle mode only. */
  readonly onPressedChange?: never;

  /** Toggle mode only. */
  readonly pressedIcon?: never;
}

/**
 * The props of `FAB`: an action or toggle button, or a menu button when given
 * menu items as `children`.
 *
 * A type alias rather than an interface because it is a union. The toggle
 * props and the menu props cannot be mixed, so a FAB that is both a toggle and
 * a menu does not compile.
 *
 * @public
 */
type IFABProps = IFABButtonProps | IFABMenuProps;

export type { IFABBaseProps, IFABButtonProps, IFABMenuProps, IFABProps };
