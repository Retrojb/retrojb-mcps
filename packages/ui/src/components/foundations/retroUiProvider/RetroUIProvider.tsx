"use client";

import { type ReactElement, useContext, useMemo } from "react";

import { RetroUIContext } from "./context";
import type { IRetroUIProviderProps } from "./types";

/**
 * App-wide settings for `@retrojb/ui`. Today that is one: the router's link
 * component, so `Link` and `InteractiveCard` navigate on the client.
 *
 * @remarks
 * ### Why a provider and not an `asChild` prop
 *
 * `Link` and the link mode of `InteractiveCard` render the anchor themselves,
 * and the card's `children` are already taken by its description, so there is
 * no child to hand over. A provider is set once at the root and every link
 * follows, and the library still imports no router.
 *
 * The trade is typing. The registered component receives `href` as a string,
 * so a router with typed routes (TanStack Router's `to` and `params`) loses
 * that checking on these links. For a link that needs it, apply `linkStyle()`
 * to the router's own link instead.
 *
 * ### What does not go through the router
 *
 * Only in-app paths do. A URL with a scheme, a protocol-relative URL, a bare
 * `#fragment`, `external`, `target` other than `_self` and `download` keep a
 * plain `<a>`, because a router cannot navigate to them.
 *
 * A nested provider overrides the outer one. One that sets no `linkComponent`
 * inherits it.
 *
 * @example
 * ```tsx
 * // A client module, so the function can cross from a server layout.
 * "use client";
 * import { RetroUIProvider, type ILinkComponentProps } from "@retrojb/ui";
 * import { Link as RouterLink } from "react-router";
 *
 * const AppLink = ({ href, ...props }: ILinkComponentProps) => (
 *   <RouterLink to={href} {...props} />
 * );
 *
 * export const Providers = ({ children }: { children: React.ReactNode }) => (
 *   <RetroUIProvider linkComponent={AppLink}>{children}</RetroUIProvider>
 * );
 * ```
 *
 * @a11y No interaction and no markup of its own. The registered link must
 * render an `<a>`, so the link role, Enter activation and the focus indicator
 * are unchanged. WCAG 2.1.1, 4.1.2.
 *
 * @see packages/ui/src/components/foundations/retroUiProvider/RetroUIProviderSpec.yaml
 * @see apps/retrojb-storybook/src/stories/foundations/RetroUIProvider.stories.tsx
 * @see packages/ui/src/components/navigation/Link/LinkSpec.yaml
 *
 * @public
 */
const RetroUIProvider = ({
  linkComponent,
  children,
}: IRetroUIProviderProps): ReactElement => {
  const parent = useContext(RetroUIContext);
  const resolved = linkComponent ?? parent.linkComponent;
  const value = useMemo(() => ({ linkComponent: resolved }), [resolved]);

  return <RetroUIContext value={value}>{children}</RetroUIContext>;
};

export { RetroUIProvider };
