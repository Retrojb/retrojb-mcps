"use client";

import { X } from "lucide-react";
import { type MouseEvent, type ReactElement, useEffect } from "react";

import { useControllableState } from "../../../hooks/useControllableState";
import { Button } from "../../actions/Button";
import { Accordion } from "../../containers/accordion";
import { Drawer } from "../../containers/drawer";
import { SIDE_NAV_PIN_QUERIES, sideNavStyles } from "./styles";
import type { ISideNavProps } from "./types";

const NO_SECTIONS: readonly string[] = [];

/**
 * A vertical list of links in sections, shown in a `Drawer` that the
 * `AppHeader` menu button opens, and pinned beside the content from
 * `pinnedFrom` up. Give it an `id` and pass that to the `AppHeader`'s
 * `menuControls`.
 *
 * @remarks
 * ### Why the children render twice
 *
 * The pinned column is a plain `<nav>` in the page, and the drawer is a modal
 * `<dialog>` in the top layer. One element cannot be both, so the links are
 * rendered in each and CSS decides which shows. The pinned column is
 * `display: none` below `pinnedFrom`, and the drawer is closed from it up, so
 * a screen reader only ever finds one of them. Keep `id` attributes out of the
 * children, because each would appear twice in the DOM.
 *
 * ### Why the drawer closes on its own
 *
 * Following a link in the drawer closes it. In an app with client-side
 * routing the page changes under the drawer without a reload, and a drawer
 * left open would keep the new page inert behind it. It also closes when the
 * viewport widens into the pinned layout, for the same reason: the pinned
 * column is then showing, and a modal over it would hide it. Both report
 * through `onOpenChange(false)`.
 *
 * ### Why the sections' open state is held here
 *
 * A `SideNavSection` with `collapsible` is an `AccordionItem`. Each copy of
 * the links sits in its own `Accordion`, and both are driven by one
 * `openSections` value held by the side navigation, so the two copies never
 * disagree. Pass `openSections` and `onOpenSectionsChange` to store it, in
 * `localStorage` or the URL, or leave them off and let it be kept here.
 *
 * ### Why there is a close button
 *
 * Escape and a tap on the backdrop close any `Drawer`, but neither is visible.
 * A touch or switch user needs a control they can see, so the drawer opens
 * with focus on its close button.
 *
 * @example
 * ```tsx
 * <SideNav id="side-nav" label="Docs" open={open} onOpenChange={setOpen}>
 *   <SideNavSection title="Getting started">
 *     <SideNavItem href="/docs/install" current>Install</SideNavItem>
 *     <SideNavItem href="/docs/usage">Usage</SideNavItem>
 *   </SideNavSection>
 * </SideNav>
 * ```
 *
 * @a11y Renders a `<nav>` landmark named by the required `label`, holding
 * lists of native `<a>` elements; a section title names its list through
 * `aria-labelledby`. The link for the current page has `aria-current="page"`,
 * a 3px bar, a heavier weight and the accent colour. The drawer is a `Drawer`,
 * a native modal `<dialog>` named by the same `label`: focus moves to its
 * close button and stays inside until it closes, Escape closes it, and focus
 * returns to the menu button. Tab moves through the links and Enter follows
 * one. A collapsible section's heading is a native `<button>` with
 * `aria-expanded`, and a closed section's links are `hidden`, out of the tab
 * order. Focus is a 2px outline at a 2px offset. WCAG 1.3.1, 1.4.1, 1.4.3,
 * 1.4.10, 1.4.11, 1.4.12, 2.1.1, 2.1.2, 2.3.3, 2.4.3, 2.4.7, 2.4.13, 2.5.8,
 * 4.1.2.
 *
 * @see packages/ui/src/components/navigation/sideNav/SideNavSpec.yaml
 * @see apps/retrojb-storybook/src/stories/navigation/SideNav.stories.tsx
 * @see apps/retrojb-storybook/src/stories/navigation/SideNav.mdx
 * @see apps/retrojb-storybook/src/stories/navigation/accessibilityDocs/SideNavAccessibility.mdx
 * @see packages/ui/src/components/navigation/appHeader/AppHeaderSpec.yaml
 * @see packages/ui/src/components/containers/drawer/DrawerSpec.yaml
 * @see packages/ui/src/components/containers/accordion/AccordionSpec.yaml
 *
 * @public
 */
const SideNav = ({
  label,
  children,
  pinnedFrom,
  open,
  defaultOpen = false,
  onOpenChange,
  closeLabel = "Close navigation",
  openSections,
  defaultOpenSections = NO_SECTIONS,
  onOpenSectionsChange,
  id,
  className,
  ...props
}: ISideNavProps): ReactElement => {
  const slots = sideNavStyles({ pinnedFrom });

  const [isOpen, setOpen] = useControllableState<boolean>({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });

  /*
   * Which collapsible sections are open. Held here rather than in each
   * `Accordion`, because the links render twice: the pinned column and the
   * drawer both read this one value, so collapsing a section in the drawer
   * collapses it in the pinned column too.
   */
  const [sectionsOpen, setSectionsOpen] = useControllableState<
    readonly string[]
  >({
    value: openSections,
    defaultValue: defaultOpenSections,
    onChange:
      onOpenSectionsChange === undefined
        ? undefined
        : (next) => onOpenSectionsChange([...next]),
  });

  /*
   * The props both copies' `Accordion` share. `multiple`, so each section opens
   * on its own. No regions: the panels sit in a `<nav>`, which is already the
   * landmark. `<h2>` headers, as the static section titles are.
   */
  const accordionProps = {
    type: "multiple",
    value: sectionsOpen,
    onValueChange: setSectionsOpen,
    divided: false,
    panelsAsRegions: false,
    headingLevel: 2,
    className: slots.nav(),
  } as const;

  /*
   * Close the drawer when the viewport widens into the pinned layout. The
   * pinned column is showing from then on, and a modal over it would hide it
   * and keep the page inert. Only listens while open, so a closed side
   * navigation costs nothing.
   */
  useEffect(() => {
    if (!isOpen || pinnedFrom == null || pinnedFrom === "never") return;
    if (typeof window === "undefined") return;

    const query = window.matchMedia(SIDE_NAV_PIN_QUERIES[pinnedFrom]);
    if (query.matches) {
      setOpen(false);
      return;
    }
    const onChange = (event: MediaQueryListEvent): void => {
      if (event.matches) setOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [isOpen, pinnedFrom, setOpen]);

  /*
   * Close the drawer when a link in it is followed. Delegated from the nav, so
   * `SideNavItem` needs no context and a caller's own link inside works too. A
   * modified click (Ctrl, Cmd, Shift, Alt, or a middle click) opens a new tab
   * or window and leaves this page where it is, so the drawer stays open.
   */
  const handleDrawerClick = (event: MouseEvent<HTMLElement>): void => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    if (!(event.target instanceof Element)) return;
    if (event.target.closest("a[href]") !== null) setOpen(false);
  };

  return (
    <>
      <nav
        aria-label={label}
        className={slots.pinned({ class: className })}
        {...props}
      >
        <Accordion {...accordionProps}>{children}</Accordion>
      </nav>
      <Drawer
        id={id}
        aria-label={label}
        side="start"
        size="sm"
        open={isOpen}
        onOpenChange={setOpen}
        className={slots.drawer()}
      >
        <div className={slots.drawerHeader()}>
          {/* First in the dialog, so `showModal()` focuses it. Ghost `lg`
              is a 48px square, clearing 2.5.8 and 2.5.5. */}
          <Button
            iconOnly
            startIcon={X}
            intent="ghost"
            size="lg"
            aria-label={closeLabel}
            onClick={() => setOpen(false)}
          />
        </div>
        <nav aria-label={label} onClick={handleDrawerClick}>
          <Accordion {...accordionProps}>{children}</Accordion>
        </nav>
      </Drawer>
    </>
  );
};

export { SideNav };
