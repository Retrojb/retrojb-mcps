"use client";

import { createContext, useContext } from "react";

import type { LinkComponent } from "./types";

interface IRetroUIContextValue {
  readonly linkComponent: LinkComponent | undefined;
}

/**
 * What `RetroUIProvider` shares with the components below it. The default is
 * "no settings", so every component works with no provider at all.
 *
 * @internal
 */
const RetroUIContext = createContext<IRetroUIContextValue>({
  linkComponent: undefined,
});

/**
 * The registered link component, or `undefined` when there is none.
 *
 * @internal
 */
const useLinkComponent = (): LinkComponent | undefined =>
  useContext(RetroUIContext).linkComponent;

export { RetroUIContext, useLinkComponent };
export type { IRetroUIContextValue };
