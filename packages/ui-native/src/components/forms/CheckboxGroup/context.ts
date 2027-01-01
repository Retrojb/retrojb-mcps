import { createContext, useContext } from "react";

interface ICheckboxGroupContextValue {
  readonly value: readonly string[];
  readonly toggle: (value: string, checked: boolean) => void;
  readonly invalid: boolean;
}

const CheckboxGroupContext = createContext<ICheckboxGroupContextValue | null>(
  null,
);

/** The group a `Checkbox` is in, or `null` when it stands alone. */
const useCheckboxGroupContext = (): ICheckboxGroupContextValue | null =>
  useContext(CheckboxGroupContext);

export { CheckboxGroupContext, useCheckboxGroupContext };
export type { ICheckboxGroupContextValue };
