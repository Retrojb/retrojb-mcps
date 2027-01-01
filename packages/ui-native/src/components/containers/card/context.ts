import { createContext, useContext } from "react";

import type { INativeCardContextValue } from "./types";

const CardContext = createContext<INativeCardContextValue>({ size: "md" });

const useCardContext = (): INativeCardContextValue => useContext(CardContext);

export { CardContext, useCardContext };
