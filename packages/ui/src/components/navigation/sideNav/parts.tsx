"use client";

import {
  Children,
  isValidElement,
  type ReactElement,
  type ReactNode,
  useEffect,
  useId,
} from "react";

import { useAccordionContext } from "../../containers/accordion/context";
import { AccordionItem } from "../../containers/accordion/parts";
import { RoutedAnchor } from "../../foundations/retroUiProvider/RoutedAnchor";
import { sideNavStyles } from "./styles";
import type {
  ISideNavCollapsibleSectionProps,
  ISideNavItemProps,
  ISideNavSectionProps,
  ISideNavStaticSectionProps,
} from "./types";

/**
 * Whether any direct child is an element with `current` set, which is how a
 * `SideNavItem` marks the page being shown. Shallow on purpose: the items are
 * the section's children, and reading deeper would mean walking the caller's
 * own components.
 */
const holdsCurrent = (children: ReactNode): boolean =>
  Children.toArray(children).some(
    (child) =>
      isValidElement<{ current?: unknown }>(child) &&
      child.props.current === true,
  );

const StaticSection = ({
  title,
  children,
  className,
  collapsible: _collapsible,
  value: _value,
  ...props
}: ISideNavStaticSectionProps): ReactElement => {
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

const CollapsibleSection = ({
  value,
  title,
  children,
  className,
  collapsible: _collapsible,
  ...props
}: ISideNavCollapsibleSectionProps): ReactElement => {
  const slots = sideNavStyles();
  const { setItemOpen } = useAccordionContext("SideNavSection");
  const containsCurrent = holdsCurrent(children);

  /*
   * Open the section holding the current link, so the page being shown is
   * never hidden in a closed section. Runs when the section starts holding it,
   * not on every render, so the user can still collapse it afterwards.
   */
  useEffect(() => {
    if (containsCurrent) setItemOpen(value, true);
  }, [containsCurrent, setItemOpen, value]);

  return (
    <AccordionItem
      value={value}
      title={title}
      headingLevel={2}
      className={slots.section({ class: className })}
      triggerClassName={slots.sectionTrigger()}
      panelClassName={slots.sectionPanel()}
      {...props}
    >
      <ul className={slots.list()}>{children}</ul>
    </AccordionItem>
  );
};

/**
 * A group of links in a `SideNav`. Static by default, under an optional
 * heading that names the list. With `collapsible`, `value` and `title`, the
 * heading is a button that shows and hides the links, built on
 * `AccordionItem`; the section holding the `current` link opens on its own.
 *
 * @public
 */
const SideNavSection = (props: ISideNavSectionProps): ReactElement =>
  props.collapsible === true ? (
    <CollapsibleSection {...props} />
  ) : (
    <StaticSection {...props} />
  );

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
