import { radioGroupStyles } from "@retrojb/ui-core";
import { type ReactElement, useMemo } from "react";
import { View } from "react-native";

import { useControlled } from "../../../hooks/useControlled";
import { Radio } from "../Radio/Radio";
import { FormText, present } from "../Text";
import { RadioGroupContext } from "./context";
import type { INativeRadioGroupProps } from "./types";

/**
 * A set of radios under one legend, with one value selected. The native
 * counterpart of the web `RadioGroup`: the container has the `radiogroup` role,
 * and each radio is a `radio` with a checked state.
 *
 * @public
 */
const RadioGroup = ({
  label,
  description,
  error,
  options,
  children,
  value,
  defaultValue = null,
  onValueChange,
  orientation = "vertical",
  size,
  labelHidden,
  className,
  ...props
}: INativeRadioGroupProps): ReactElement => {
  const slots = radioGroupStyles({ labelHidden });
  const [selected, setSelected] = useControlled<string | null>(
    value,
    defaultValue,
    (next) => {
      if (next !== null) onValueChange?.(next);
    },
  );
  const context = useMemo(
    () => ({
      value: selected,
      invalid: present(error),
      size,
      select: (next: string): void => setSelected(next),
    }),
    [selected, error, size, setSelected],
  );

  return (
    <RadioGroupContext.Provider value={context}>
      <View
        accessibilityRole="radiogroup"
        {...(typeof label === "string" ? { accessibilityLabel: label } : {})}
        className={slots.root({ class: className })}
        {...props}
      >
        {labelHidden === true ? null : (
          <FormText node={label} className={slots.legend()} />
        )}
        <View
          className={slots.body({
            class: orientation === "horizontal" && "flex-row flex-wrap",
          })}
        >
          {options?.map((option) => (
            <Radio
              key={option.value}
              value={option.value}
              label={option.label}
              description={option.description}
              disabled={option.disabled === true}
            />
          ))}
          {children}
        </View>
        <FormText node={description} className={slots.description()} />
        <FormText node={error} className={slots.error()} role="alert" />
      </View>
    </RadioGroupContext.Provider>
  );
};

export { RadioGroup };
