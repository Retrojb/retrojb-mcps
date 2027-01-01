import { type ReactElement, useMemo } from "react";
import { View } from "react-native";

import { useControlled } from "../../../hooks/useControlled";
import { AccordionContext } from "./context";
import { accordionStyles } from "./styles";
import type { INativeAccordionProps } from "./types";

const EMPTY: readonly string[] = [];

/**
 * A stack of headings that each show or hide a panel. The native counterpart
 * of the web `Accordion`: the same `type`, `value` and `divided`, and the same
 * open values.
 *
 * @public
 */
const Accordion = ({
  type = "multiple",
  value,
  defaultValue = EMPTY,
  onValueChange,
  divided,
  className,
  children,
  ...props
}: INativeAccordionProps): ReactElement => {
  const slots = accordionStyles({ divided });
  const [openValues, setOpenValues] = useControlled<readonly string[]>(
    value,
    defaultValue,
    onValueChange === undefined
      ? undefined
      : (next) => onValueChange([...next]),
  );

  const context = useMemo(
    () => ({
      openValues,
      divided: divided ?? true,
      setItemOpen: (itemValue: string, open: boolean): void => {
        if (openValues.includes(itemValue) === open) return;
        if (!open) setOpenValues(openValues.filter((v) => v !== itemValue));
        else if (type === "single") setOpenValues([itemValue]);
        else setOpenValues([...openValues, itemValue]);
      },
    }),
    [openValues, setOpenValues, divided, type],
  );

  return (
    <AccordionContext.Provider value={context}>
      <View className={slots.root({ class: className })} {...props}>
        {children}
      </View>
    </AccordionContext.Provider>
  );
};

export { Accordion };
