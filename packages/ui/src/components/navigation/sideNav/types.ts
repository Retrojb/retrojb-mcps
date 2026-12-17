import type { ComponentPropsWithRef, ReactNode } from "react";

import type { SideNavVariants } from "./styles";

/**
 * The props of `SideNav`: a native `<nav>`'s props, the pin breakpoint and
 * the drawer's open state.
 *
 * @remarks
 * `aria-label` is replaced by the required `label`, because the same name goes
 * on the pinned `<nav>`, the drawer dialog and the `<nav>` inside it.
 *
 * @public
 */
interface ISideNavProps
  extends Omit<ComponentPropsWithRef<"nav">, "aria-label">, SideNavVariants {
  /**
   * The accessible name of the navigation landmark and of the drawer.
   * Required, because next to an `AppHeader` the page has two navigation
   * landmarks, and a screen reader user tells them apart by name (4.1.2).
   */
  readonly label: string;

  /**
   * The links, as `SideNavSection` elements holding `SideNavItem` elements.
   *
   * @remarks
   * They render twice, once in the pinned column and once in the drawer, and
   * only one is ever displayed. Do not put an `id` inside them.
   */
  readonly children?: ReactNode;

  /**
   * Where the list is pinned beside the content instead of being a drawer.
   * From this breakpoint up the drawer is closed and the pinned column shows.
   * Pass the same value to the `AppHeader`'s `hideMenuFrom`. `never` keeps it a
   * drawer at every width.
   *
   * @default never
   */
  readonly pinnedFrom?: SideNavVariants["pinnedFrom"];

  /**
   * Whether the drawer is open. Controlled: pass it with `onOpenChange`. Leave
   * it `undefined` to let the side navigation own the state from
   * `defaultOpen`.
   */
  readonly open?: boolean;

  /**
   * Whether the drawer is open on mount, while uncontrolled.
   *
   * @default false
   */
  readonly defaultOpen?: boolean;

  /**
   * Called whenever the drawer opens or closes: Escape, a click on the
   * backdrop, the close button, following a link in the drawer, and the
   * viewport widening into the pinned layout. Required to close a controlled
   * side navigation.
   */
  readonly onOpenChange?: (open: boolean) => void;

  /**
   * The accessible name of the drawer's close button. Override it to translate
   * it.
   *
   * @default Close navigation
   */
  readonly closeLabel?: string;

  /**
   * Goes on the drawer's `<dialog>`, not the pinned `<nav>`, so it is the
   * value to pass to the `AppHeader`'s `menuControls`.
   */
  id?: string;
}

/**
 * The props of `SideNavSection`: a group of links under an optional heading.
 *
 * @public
 */
interface ISideNavSectionProps extends Omit<
  ComponentPropsWithRef<"div">,
  "title"
> {
  /**
   * A visible heading over the links, rendered as an `<h2>`. It also names the
   * list, so a screen reader announces the section's name with the list. Leave
   * it out for a single group with no heading.
   */
  readonly title?: ReactNode;

  /** The section's links, as `SideNavItem` elements. */
  readonly children?: ReactNode;
}

/**
 * The props of `SideNavItem`: a native `<a>`'s props, with `href` required
 * and the current-page flag.
 *
 * @public
 */
interface ISideNavItemProps extends ComponentPropsWithRef<"a"> {
  /**
   * Where the link goes. Required: a link without one is not focusable and is
   * not announced as a link.
   */
  href: string;

  /**
   * Marks the link for the page being shown. Sets `aria-current="page"` and
   * draws the indicator bar.
   *
   * @default false
   */
  readonly current?: boolean;
}

export type { ISideNavItemProps, ISideNavProps, ISideNavSectionProps };
