"use client";

import { type ReactElement, useId } from "react";

import { RoutedAnchor } from "../../foundations/retroUiProvider/RoutedAnchor";
import { sideNavStyles } from "./styles";
import type { ISideNavItemProps, ISideNavSectionProps } from "./types";

/**
 * A group of links in a `SideNav`, under an optional heading that also names
 * the list.
 *
 * @public
 */
const SideNavSection = ({
  title,
  children,
  className,
  ...props
}: ISideNavSectionProps): ReactElement => {
  const slots = sideNavStyles();
  // `SideNav` renders its children twice, and each copy calls `useId` on its
  // own, so the two headings get different ids.
  const titleId = useId();
  const hasTitle = title != null && title !== false;

  return (
    <div className={slots.section({ class: className })} {...props}>
      {hasTitle ? (
        // An `<h2>`, so the section shows in a screen reader's heading list
        // (1.3.1). The page keeps its `<h1>`.
        <h2 id={titleId} className={slots.sectionTitle()}>
          {title}
        </h2>
      ) : null}
      <ul
        className={slots.list()}
        aria-labelledby={hasTitle ? titleId : undefined}
      >
        {children}
      </ul>
    </div>
  );
};

/**
 * One link in a `SideNavSection`: an `<li>` around an `<a>`. Inside a
 * `RetroUIProvider` with a `linkComponent`, an in-app path renders through the
 * router, as `Link` does.
 *
 * @public
 */
const SideNavItem = ({
  current = false,
  className,
  children,
  ...props
}: ISideNavItemProps): ReactElement => {
  const slots = sideNavStyles();

  return (
    <li>
      <RoutedAnchor
        className={slots.item({ class: className })}
        aria-current={current ? "page" : undefined}
        {...props}
      >
        {children}
      </RoutedAnchor>
    </li>
  );
};

export { SideNavItem, SideNavSection };
