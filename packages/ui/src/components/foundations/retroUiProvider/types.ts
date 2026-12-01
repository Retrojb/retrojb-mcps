import type { ComponentPropsWithRef, ComponentType, ReactNode } from "react";

/**
 * The props `RetroUIProvider` hands to the registered link component: an
 * anchor's props, with `href` guaranteed to be a string.
 *
 * @remarks
 * `href` is required here although it is optional on `<a>`, so a router link
 * whose own `href` or `to` is required (Next.js's `Link`) is assignable. A link
 * with no `href` never reaches the router, and renders a plain `<a>`.
 *
 * @public
 */
interface ILinkComponentProps extends Omit<ComponentPropsWithRef<"a">, "href"> {
  /** The destination, always a string. */
  readonly href: string;
}

/**
 * A component that renders a link through a router. It receives
 * {@link ILinkComponentProps} and must render an `<a>` (or a component that
 * does) and forward `className`, `children`, `ref` and the rest to it.
 *
 * @public
 */
type LinkComponent = ComponentType<ILinkComponentProps>;

/**
 * The props of `RetroUIProvider`.
 *
 * @public
 */
interface IRetroUIProviderProps {
  /**
   * The link every `Link` and link-mode `InteractiveCard` below renders for an
   * in-app path, so a click navigates on the client instead of reloading the
   * page.
   *
   * Pass a component, not an element. When the provider is rendered from a
   * server component, the component must come from a module that starts with
   * `"use client"`: a function defined in a server module cannot be passed to a
   * client component. Without this prop, links render a plain `<a>`.
   */
  readonly linkComponent?: LinkComponent;

  /** The part of the tree the settings apply to. */
  readonly children: ReactNode;
}

export type { ILinkComponentProps, IRetroUIProviderProps, LinkComponent };
