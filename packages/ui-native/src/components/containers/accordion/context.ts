import { createContext, useContext } from "react";

import type { INativeAccordionContextValue } from "./types";

const AccordionContext = createContext<INativeAccordionContextValue | null>(
  null,
);

const useAccordionContext = (part: string): INativeAccordionContextValue => {
  const context = useContext(AccordionContext);
  if (context === null) {
    throw new Error(`<${part}> must be rendered inside <Accordion>.`);
  }
  return context;
};

export { AccordionContext, useAccordionContext };
