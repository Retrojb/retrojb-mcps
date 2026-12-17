"use client";
/*
 * The channel between an `Accordion` and its items: which values are open,
 * the one function that changes that, and the settings every item shares.
 *
 * Throws outside an accordion, as `TabGroup`'s context does. An item without
 * one has no open state to read and no way to report a toggle, so it would
 * render a button that does nothing.
 *
 * `"use client"` because `createContext` cannot run in a server component.
 */
import { createContext, useContext } from "react";

import type { IAccordionContextValue } from "./types";

/** @internal */
const AccordionContext = createContext<IAccordionContextValue | null>(null);

/**
 * Reads the surrounding `Accordion`, or throws naming the orphaned part.
 *
 * @internal
 */
const useAccordionContext = (part: string): IAccordionContextValue => {
  const context = useContext(AccordionContext);
  if (context === null) {
    throw new Error(`<${part}> must be rendered inside <Accordion>.`);
  }
  return context;
};

export { AccordionContext, useAccordionContext };
