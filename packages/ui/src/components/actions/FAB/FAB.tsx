"use client";

import { type MouseEvent, type ReactElement } from "react";

import { cn } from "../../../lib/tv";
import { useControllableState } from "../../../hooks/useControllableState";
import { Icon } from "../../content/icon";
import { DropdownMenu } from "../dropdownMenu";
import { fabStyles } from "./styles";
import type { IFABButtonProps, IFABMenuProps, IFABProps } from "./types";

/* The icon is the whole button unless `extended`, so it is drawn large. */
const ICON_SIZE = { md: "md", lg: "lg" } as const;

/*
 * A menu from a FAB at the bottom of the screen opens upward. Where CSS anchor
 * positioning is supported, `styles/index.css` restates the popup's position
 * and flips it to fit anyway; this is the geometry without it.
 */
const MENU_ABOVE = "top-auto bottom-full mt-0 mb-(--space-1)";

const isMenu = (props: IFABProps): props is IFABMenuProps =>
  props.children != null && props.children !== false;

/** Action and toggle mode: one native `<button>`. */
const FABButton = ({
  label,
  icon,
  pressedIcon,
  intent,
  size,
  extended,
  position,
  placement,
  hideFrom,
  className,
  pressed: pressedProp,
  defaultPressed,
  onPressedChange,
  onClick,
  type = "button",
  ...props
}: IFABButtonProps): ReactElement => {
  const isToggle = pressedProp !== undefined || defaultPressed !== undefined;
  const [pressed, setPressed] = useControllableState<boolean>({
    value: pressedProp,
    defaultValue: defaultPressed ?? false,
    onChange: onPressedChange,
  });

  const slots = fabStyles({
    intent,
    size,
    extended,
    position,
    placement,
    hideFrom,
  });

  const handleClick = (event: MouseEvent<HTMLButtonElement>): void => {
    onClick?.(event);
    if (isToggle && !event.defaultPrevented) setPressed(!pressed);
  };

  const shownIcon =
    isToggle && pressed && pressedIcon !== undefined ? pressedIcon : icon;

  return (
    <button
      {...props}
      type={type}
      aria-label={label}
      aria-pressed={isToggle ? pressed : undefined}
      className={cn(slots.root(), slots.button(), className)}
      onClick={handleClick}
    >
      <Icon icon={shownIcon} size={ICON_SIZE[size ?? "lg"]} />
      {extended === true ? <span>{label}</span> : null}
    </button>
  );
};

/** Menu mode: the trigger of a `DropdownMenu`, drawn as a FAB. */
const FABMenu = ({
  label,
  icon,
  intent,
  size,
  extended,
  position,
  placement = "bottom-end",
  hideFrom,
  className,
  disabled,
  children,
  open,
  defaultOpen,
  onOpenChange,
  menuClassName,
}: IFABMenuProps): ReactElement => {
  const slots = fabStyles({
    intent,
    size,
    extended,
    position,
    placement,
    hideFrom,
  });
  const opensAbove = placement.startsWith("bottom");

  return (
    <DropdownMenu
      label={label}
      align={placement.endsWith("end") ? "end" : "start"}
      {...(open === undefined ? {} : { open })}
      {...(defaultOpen === undefined ? {} : { defaultOpen })}
      {...(onOpenChange === undefined ? {} : { onOpenChange })}
      {...(disabled === undefined ? {} : { disabled })}
      className={slots.root({ class: className })}
      triggerClassName={slots.button()}
      menuClassName={cn(opensAbove ? MENU_ABOVE : null, menuClassName) ?? ""}
      trigger={
        <>
          <Icon icon={icon} size={ICON_SIZE[size ?? "lg"]} />
          {extended === true ? <span>{label}</span> : null}
        </>
      }
    >
      {children}
    </DropdownMenu>
  );
};

/**
 * A floating action button: one prominent round button pinned to a corner of
 * the viewport or of a positioned parent, such as a card's image. It runs an
 * action, toggles on and off with `pressed` (a Favorite button), or opens a
 * menu of actions when given menu items as children, and `extended` shows its
 * label beside the icon.
 *
 * @remarks
 * ### Why one component with three modes
 *
 * The three share a look, a position and a name, and differ only in the ARIA
 * the button carries: none for an action, `aria-pressed` for a toggle,
 * `aria-haspopup` and `aria-expanded` for a menu. The props are a union, so
 * the toggle props and the menu props cannot be mixed. Menu items as
 * `children` select menu mode; `pressed` or `defaultPressed` select toggle
 * mode.
 *
 * ### Why menu mode is a `DropdownMenu`
 *
 * A menu needs arrow keys, typeahead, Escape, focus return and a click outside
 * to close it. `DropdownMenu` already does all of that, and its `trigger`
 * prop draws custom content inside its own `<button>`. The FAB passes its icon
 * as that content and its classes as `triggerClassName`, so the menu
 * behaviour is the package's one implementation. A menu from a bottom corner
 * opens upward and lines up with the FAB's edge.
 *
 * ### Why the toggle's name does not change
 *
 * "Favorite" stays "Favorite" whether it is on or off, and `aria-pressed`
 * says which. A name that switches to "Unfavorite" while `aria-pressed` is
 * also true is read as "Unfavorite, pressed", which says the opposite. The
 * icon fills, or swaps to `pressedIcon`, so sighted users see the state as a
 * shape and not only as a colour.
 *
 * ### When to place it on an image
 *
 * `position="absolute"` pins it inside the nearest positioned ancestor. A
 * `GraphicCard`'s media region stretches each of its direct children over the
 * whole region, so wrap the image and the FAB in one element; the wrapper is
 * stretched and positioned, the image fills it, and the FAB sits in its
 * corner. Do not use menu mode there: the media region clips, and the menu
 * would be cut off.
 *
 * ### When to use `Button` instead
 *
 * When the action sits in the page flow beside other actions. A FAB floats
 * over content, so use one per screen, for the action the screen is for.
 *
 * @example
 * ```tsx
 * <FAB
 *   label="Favorite"
 *   icon={Heart}
 *   intent="secondary"
 *   position="absolute"
 *   placement="top-end"
 *   pressed={favorite}
 *   onPressedChange={setFavorite}
 * />
 * <FAB label="Actions" icon={Plus} hideFrom="md">
 *   <MenuItem onSelect={share}>Share</MenuItem>
 * </FAB>
 * ```
 *
 * @a11y Renders a native `<button>` named by `label` through `aria-label`;
 * with `extended` the visible text is the same words (2.5.3). The icon is
 * decorative. Enter and Space activate it. A toggle has `aria-pressed`, and
 * its icon fills or swaps while pressed, so the state is not colour alone. In
 * menu mode it is `DropdownMenu`'s trigger, with `aria-haspopup="menu"`,
 * `aria-expanded` and `aria-controls`; Arrow Down and Arrow Up open the menu,
 * Escape closes it and returns focus to the FAB. A fixed FAB is reached by
 * Tab where it is written in the DOM, so write it after the content it acts
 * on. `hideFrom` hides it with `display: none`, out of the tab order. Focus is
 * a 2px outline at a 2px offset that survives forced-colors mode. Only `lg`
 * (48px) meets the 44px target in 2.5.5. WCAG 1.4.1, 1.4.3, 1.4.10, 1.4.11,
 * 2.1.1, 2.3.3, 2.4.3, 2.4.7, 2.4.13, 2.5.3, 2.5.5, 2.5.8, 4.1.2.
 *
 * @see packages/ui/src/components/actions/FAB/FABSpec.yaml
 * @see apps/retrojb-storybook/src/stories/actions/FAB.stories.tsx
 * @see apps/retrojb-storybook/src/stories/actions/FAB.mdx
 * @see apps/retrojb-storybook/src/stories/actions/accessibilityDocs/FABAccessibility.mdx
 * @see packages/ui/src/components/actions/dropdownMenu/DropdownMenuSpec.yaml
 * @see packages/ui/src/components/actions/Button/ButtonSpec.yaml
 *
 * @public
 */
const FAB = (props: IFABProps): ReactElement =>
  isMenu(props) ? <FABMenu {...props} /> : <FABButton {...props} />;

export { FAB };
