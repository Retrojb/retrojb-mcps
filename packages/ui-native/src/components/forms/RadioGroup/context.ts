import { createContext, useContext } from "react";

import type { RadioVariants } from "@retrojb/ui-core";

interface IRadioGroupContextValue {
  readonly value: string | null;
  readonly select: (value: string) => void;
  readonly invalid: boolean;
  readonly size: RadioVariants["size"];
}

const RadioGroupContext = createContext<IRadioGroupContextValue | null>(null);

/** The group a `Radio` is in, or `null` when it stands alone. */
const useRadioGroupContext = (): IRadioGroupContextValue | null =>
  useContext(RadioGroupContext);

export { RadioGroupContext, useRadioGroupContext };
export type { IRadioGroupContextValue };
