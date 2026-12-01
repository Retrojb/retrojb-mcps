"use client";

import { type ReactElement } from "react";

import { RoutedAnchor } from "../../foundations/retroUiProvider/RoutedAnchor";
import { linkStyle } from "./styles";
import type { ILinkProps } from "./types";

/**
 * A text link that renders an anchor. Inside a `RetroUIProvider` with a
 * `linkComponent`, an in-app path renders through the router, so a click
 * navigates on the client.
 *
 * @remarks
 * ### Why the router is registered once, not passed to each link
 *
 * `Link` imports no router. The app registers its link component on
 * `RetroUIProvider`, and every in-app `Link` and link-mode `InteractiveCard`
 * uses it. A link with a scheme (`https:`, `mailto:`), a bare `#fragment`,
 * `external`, a `target` other than `_self` or `download` stays a plain
 * `<a>`, because a router cannot navigate to those.
 *
 * ### When to use `linkStyle()` instead
 *
 * The router link receives `href` as a string, so typed routes (`to` and
 * `params`) are not checked. Where that matters, apply the exported
 * `linkStyle()` to the router's own link. It is importable from server
 * components, which `Link` is not.
 *
 * @example
 * ```tsx
 * <Link href="/gardens/12">Back to the garden</Link>
 * <Link href="https://example.com" external>Example</Link>
 * ```
 *
 * @a11y Renders a native `<a>`, named by its content, plus a visually hidden
 * "(opens in a new tab)" when `external`. Enter activates it. Focus is a 2px
 * outline at a 2px offset that survives forced-colors mode. A registered router
 * link must render an `<a>`, so none of this changes. WCAG 1.4.1, 1.4.3,
 * 1.4.11, 2.3.3, 2.4.7, 2.4.13, 3.2.5, 4.1.2.
 *
 * @see packages/ui/src/components/navigation/Link/LinkSpec.yaml
 * @see apps/retrojb-storybook/src/stories/navigation/Link.stories.tsx
 * @see apps/retrojb-storybook/src/stories/navigation/accessibilityDocs/LinksAccessibility.mdx
 * @see packages/ui/src/components/foundations/retroUiProvider/RetroUIProviderSpec.yaml
 *
 * @public
 */
const Link = ({
  className,
  intent,
  external = false,
  externalLabel = "(opens in a new tab)",
  children,
  ...props
}: ILinkProps): ReactElement => {
  // Only defaulted, never forced: an explicit `target` or `rel` on the call site
  // wins, so `external` stays a convenience rather than a constraint.
  const externalProps = external
    ? {
        target: props.target ?? "_blank",
        // `noreferrer` implies `noopener` in current browsers, but not in older
        // ones, and the cost of naming both is nothing.
        rel: props.rel ?? "noreferrer noopener",
      }
    : {};

  return (
    <RoutedAnchor
      className={linkStyle({ intent, className })}
      {...props}
      {...externalProps}
    >
      {children}
      {external ? <span className="sr-only"> {externalLabel}</span> : null}
    </RoutedAnchor>
  );
};

export { Link };
