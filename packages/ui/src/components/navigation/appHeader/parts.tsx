"use client";

import { type ReactElement } from "react";

import { RoutedAnchor } from "../../foundations/retroUiProvider/RoutedAnchor";
import { appHeaderStyles } from "./styles";
import type { IAppHeaderNavItemProps } from "./types";

/**
 * One centre link in an `AppHeader`: an `<li>` around an `<a>`. Inside a
 * `RetroUIProvider` with a `linkComponent`, an in-app path renders through the
 * router, as `Link` does.
 *
 * @public
 */
const AppHeaderNavItem = ({
  current = false,
  size = "md",
  className,
  children,
  ...props
}: IAppHeaderNavItemProps): ReactElement => {
  const slots = appHeaderStyles({ size });

  return (
    <li className={slots.listItem()}>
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

export { AppHeaderNavItem };
