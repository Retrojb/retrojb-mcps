"use client";

import {
  type ComponentPropsWithRef,
  createElement,
  type ReactElement,
} from "react";

import { shouldUseRouter } from "../../../lib/routing";
import { useLinkComponent } from "./context";

/**
 * The anchor `Link` and `InteractiveCard` render: the registered router link
 * for an in-app path, a plain `<a>` for everything else. See `shouldUseRouter`.
 *
 * @internal
 */
const RoutedAnchor = ({
  href,
  ...props
}: ComponentPropsWithRef<"a">): ReactElement => {
  const RouterLink = useLinkComponent();

  if (
    RouterLink !== undefined &&
    typeof href === "string" &&
    shouldUseRouter({ href, target: props.target, download: props.download })
  ) {
    /*
     * `createElement`, not JSX. The component comes from context and is
     * supplied by the app, so it is stable across renders; the lint rule that
     * flags a component "created during render" cannot tell, and only looks at
     * JSX tags.
     */
    return createElement(RouterLink, { href, ...props });
  }

  return <a href={href} {...props} />;
};

export { RoutedAnchor };
