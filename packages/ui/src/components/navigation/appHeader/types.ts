import type {
  ComponentPropsWithRef,
  MouseEventHandler,
  ReactNode,
} from "react";

import type { AppHeaderVariants } from "./styles";

/**
 * The props of `AppHeader`: a native `<header>`'s props, the layout variants,
 * the three sections and the menu button's wiring.
 *
 * @public
 */
interface IAppHeaderProps
  extends ComponentPropsWithRef<"header">, Omit<AppHeaderVariants, "size"> {
  /**
   * The start section in the full layout and the centre in the compact one.
   * Usually a `Link` to the home page holding the product's mark and name.
   * Required, because a header with no way home is the one thing every app
   * header has.
   *
   * @remarks
   * Give it an accessible name: link text, or an image with `alt`. In the
   * compact layout on a narrow screen it is the part that shrinks, so a text
   * logo is cut off with an ellipsis before anything else moves.
   */
  readonly logo: ReactNode;

  /**
   * The end section: an `Avatar`, a sign-in `Button`, a menu, or several. It
   * keeps its width at every breakpoint, so keep it small.
   */
  readonly user?: ReactNode;

  /**
   * The centre links, as `AppHeaderNavItem` elements. Shown in the full layout
   * only. Below `collapseBelow`, and always in the compact variant, they are
   * hidden, so put the same links in a `SideNav`.
   */
  readonly children?: ReactNode;

  /**
   * The accessible name of the `<nav>` landmark around the centre links. A page
   * with a `SideNav` has two navigation landmarks, and the names are how a
   * screen reader user tells them apart.
   *
   * @default Main
   */
  readonly navLabel?: string;

  /**
   * Called when the menu button is pressed. The menu button is only rendered
   * when this is passed. Toggle the `SideNav`'s open state here.
   */
  readonly onMenuClick?: MouseEventHandler<HTMLButtonElement>;

  /**
   * Whether the panel the menu button opens is open, for its `aria-expanded`.
   * Pass the `SideNav`'s open state.
   */
  readonly menuExpanded?: boolean;

  /**
   * The `id` of the panel the menu button opens, for its `aria-controls`. Pass
   * the `SideNav`'s `id`.
   */
  readonly menuControls?: string;

  /**
   * The menu button's accessible name. It does not change when the panel
   * opens, because `aria-expanded` already announces that. Override it to
   * translate it.
   *
   * @default Menu
   */
  readonly menuLabel?: string;

  /**
   * `full` puts the logo at the start, the links in the centre and the user
   * section at the end, and collapses below `collapseBelow`. `compact` is
   * always the collapsed layout: the menu button, a centred logo and the user
   * section, for apps whose navigation lives in a `SideNav`.
   *
   * @default full
   */
  readonly variant?: AppHeaderVariants["variant"];

  /**
   * The breakpoint below which a `full` header uses the compact layout. Raise
   * it to `lg` when the centre links do not fit at 768px. Ignored by the
   * compact variant.
   *
   * @default md
   */
  readonly collapseBelow?: AppHeaderVariants["collapseBelow"];

  /**
   * Hides the menu button from this breakpoint up. Use it on a compact header
   * whose `SideNav` is pinned open there, and pass the same value as the
   * `SideNav`'s `pinnedFrom`. A full header hides its menu button from
   * `collapseBelow` up on its own.
   */
  readonly hideMenuFrom?: AppHeaderVariants["hideMenuFrom"];

  /**
   * Sticks the header to the top of its scroll container while the page
   * scrolls under it. Below a sticky `Banner`, it pins under the banner.
   *
   * @default false
   */
  readonly sticky?: AppHeaderVariants["sticky"];
}

/**
 * The props of `AppHeaderNavItem`: a native `<a>`'s props, with `href`
 * required and the current-page flag.
 *
 * @public
 */
interface IAppHeaderNavItemProps extends ComponentPropsWithRef<"a"> {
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

  /**
   * The link's size. `lg` is 48px tall with the larger label, for a header
   * whose links are the site's main navigation. Use one size for every link
   * in a header.
   *
   * @default "md"
   */
  readonly size?: AppHeaderVariants["size"];
}

export type { IAppHeaderNavItemProps, IAppHeaderProps };
