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
   * The `value`s of the collapsible sections that are open. Controlled: pass
   * it with `onOpenSectionsChange`, for example to remember the state in
   * `localStorage`. Leave it `undefined` to let the side navigation own the
   * state from `defaultOpenSections`. The pinned column and the drawer share
   * it, so a section collapsed in one is collapsed in the other.
   */
  readonly openSections?: readonly string[];

  /**
   * The collapsible sections open on mount, while uncontrolled. A section
   * holding the `current` link opens on its own as well.
   *
   * @default []
   */
  readonly defaultOpenSections?: readonly string[];

  /**
   * Called with the new open section values whenever a collapsible section
   * opens or closes, including when one opens because it holds the `current`
   * link.
   */
  readonly onOpenSectionsChange?: (openSections: string[]) => void;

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
 * What every `SideNavSection` takes: a native `<div>`'s props and the links.
 *
 * @public
 */
interface ISideNavSectionBaseProps extends Omit<
  ComponentPropsWithRef<"div">,
  "title"
> {
  /** The section's links, as `SideNavItem` elements. */
  readonly children?: ReactNode;
}

/**
 * A section whose links are always shown, under an optional heading.
 *
 * @public
 */
interface ISideNavStaticSectionProps extends ISideNavSectionBaseProps {
  /**
   * A visible heading over the links, rendered as an `<h2>`. It also names the
   * list, so a screen reader announces the section's name with the list. Leave
   * it out for a single group with no heading.
   */
  readonly title?: ReactNode;

  /**
   * Makes the heading a button that shows and hides the links. Set it to
   * `true` for a collapsible section, which then needs `value` and `title`.
   *
   * @default false
   */
  readonly collapsible?: false;

  /** Not allowed on a static section: only a collapsible section has state. */
  readonly value?: never;
}

/**
 * A section whose heading is a button that shows and hides its links, built
 * on `AccordionItem`.
 *
 * @public
 */
interface ISideNavCollapsibleSectionProps extends ISideNavSectionBaseProps {
  /** Makes the heading a button that shows and hides the links. */
  readonly collapsible: true;

  /**
   * Identifies the section in `openSections`. Required, because the pinned
   * column and the drawer each render the section and find their shared
   * state by this value.
   */
  readonly value: string;

  /**
   * The heading, rendered as an `<h2>` holding the button. Required, because
   * it is the button's accessible name.
   */
  readonly title: ReactNode;
}

/**
 * The props of `SideNavSection`: a static section, or a collapsible one with
 * `collapsible`, `value` and `title`.
 *
 * A type alias rather than an interface because it is a union. The collapsible
 * member requires `value` and `title`, so a collapsible section without a
 * name or a state key does not compile.
 *
 * @public
 */
type ISideNavSectionProps =
  ISideNavStaticSectionProps | ISideNavCollapsibleSectionProps;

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

export type {
  ISideNavCollapsibleSectionProps,
  ISideNavItemProps,
  ISideNavProps,
  ISideNavSectionBaseProps,
  ISideNavSectionProps,
  ISideNavStaticSectionProps,
};
