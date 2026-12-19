"use client";

import { Menu } from "lucide-react";
import { type ReactElement } from "react";

import { Button } from "../../actions/Button";
import { appHeaderStyles } from "./styles";
import type { IAppHeaderProps } from "./types";

/**
 * The bar across the top of an app: a logo at the start, primary links in the
 * centre and a user section at the end. Below `collapseBelow`, or always when
 * `variant="compact"`, it becomes a menu button, a centred logo and the user
 * section, so the same links must also be in a `SideNav`.
 *
 * @remarks
 * ### Why the links have to be in a `SideNav` as well
 *
 * A row of links does not fit on a phone, so below `collapseBelow` the centre
 * links are hidden with `display: none`, which also removes them from the
 * accessibility tree. The menu button is the way to them from then on, and it
 * opens a `SideNav`. A header with links and no `onMenuClick` leaves those
 * links unreachable on a small screen.
 *
 * ### Why the layout switch is CSS
 *
 * The switch is a media query on the rem breakpoints, so it costs no
 * JavaScript and renders the right layout on the server. Rem breakpoints also
 * mean a user who raises their browser font size gets the compact layout
 * sooner, which is what 1.4.10 needs. The page-layout rule in
 * `project-docs/references/LAYOUT.md` puts navigation on media queries rather
 * than container queries.
 *
 * ### Why the menu button's name does not change
 *
 * The button says "Menu" open or closed, and `aria-expanded` carries the
 * state. Swapping the name to "Close menu" as well would announce the state
 * twice, and the drawer has its own close button.
 *
 * ### When to use `TabGroup` instead
 *
 * The header's links go to other pages. Choices that switch panels within one
 * page are tabs.
 *
 * @example
 * ```tsx
 * <AppHeader
 *   logo={<Link href="/" intent="standalone">Retro</Link>}
 *   user={<Avatar name="Ada Lovelace" size="sm" />}
 *   onMenuClick={() => setOpen(!open)}
 *   menuExpanded={open}
 *   menuControls="side-nav"
 * >
 *   <AppHeaderNavItem href="/docs" current>Docs</AppHeaderNavItem>
 *   <AppHeaderNavItem href="/blog">Blog</AppHeaderNavItem>
 * </AppHeader>
 * ```
 *
 * @a11y Renders a `<header>`, the banner landmark when it is not inside
 * `<main>` or a sectioning element. The centre links are a `<nav>` landmark
 * named by `navLabel`, holding a list of native `<a>` elements, and the link
 * for the current page has `aria-current="page"`, a 3px bar and a darker
 * colour. The menu button is a native `<button>` named by `menuLabel`, with
 * `aria-expanded` and `aria-controls`. Tab moves through the logo, the links
 * and the user section in reading order; Enter follows a link and Enter or
 * Space presses the button. Focus is a 2px outline at a 2px offset. Reflows to
 * 320px without horizontal scrolling. WCAG 1.3.1, 1.4.1, 1.4.3, 1.4.10,
 * 1.4.11, 1.4.12, 2.1.1, 2.3.3, 2.4.1, 2.4.7, 2.4.13, 2.5.8, 4.1.2.
 *
 * @see packages/ui/src/components/navigation/appHeader/AppHeaderSpec.yaml
 * @see apps/retrojb-storybook/src/stories/navigation/AppHeader.stories.tsx
 * @see apps/retrojb-storybook/src/stories/navigation/AppHeader.mdx
 * @see apps/retrojb-storybook/src/stories/navigation/accessibilityDocs/AppHeaderAccessibility.mdx
 * @see packages/ui/src/components/navigation/sideNav/SideNavSpec.yaml
 *
 * @public
 */
const AppHeader = ({
  logo,
  user,
  children,
  navLabel = "Main",
  onMenuClick,
  menuExpanded,
  menuControls,
  menuLabel = "Menu",
  variant,
  collapseBelow,
  hideMenuFrom,
  sticky,
  className,
  ...props
}: IAppHeaderProps): ReactElement => {
  const slots = appHeaderStyles({
    variant,
    collapseBelow,
    hideMenuFrom,
    sticky,
  });

  const hasLinks = children != null && children !== false;
  const hasUser = user != null && user !== false;

  return (
    <header className={slots.root({ class: className })} {...props}>
      {onMenuClick === undefined ? null : (
        // Ghost `lg`: a 48px square, which clears both the 24px minimum in
        // 2.5.8 and the 44px of 2.5.5.
        <Button
          iconOnly
          startIcon={Menu}
          intent="ghost"
          size="lg"
          aria-label={menuLabel}
          aria-expanded={menuExpanded}
          aria-controls={menuControls}
          onClick={onMenuClick}
          className={slots.menu()}
        />
      )}
      <div className={slots.logo()}>{logo}</div>
      {hasLinks ? (
        <nav aria-label={navLabel} className={slots.nav()}>
          <ul className={slots.list()}>{children}</ul>
        </nav>
      ) : null}
      {hasUser ? <div className={slots.user()}>{user}</div> : null}
    </header>
  );
};

export { AppHeader };
