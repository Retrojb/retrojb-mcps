import { checkboxGroupStyles } from "@retrojb/ui-core";
import { type ReactElement, useMemo } from "react";
import { View } from "react-native";

import { useControlled } from "../../../hooks/useControlled";
import { Checkbox } from "../Checkbox/Checkbox";
import { FormText, present } from "../Text";
import { CheckboxGroupContext } from "./context";
import type { INativeCheckboxGroupProps } from "./types";

const EMPTY: readonly string[] = [];

/**
 * A set of checkboxes under one legend, with the checked values in an array.
 * The native counterpart of the web `CheckboxGroup`.
 *
 * @public
 */
const CheckboxGroup = ({
  label,
  description,
  error,
  options,
  children,
  value,
  defaultValue = EMPTY,
  onValueChange,
  className,
  ...props
}: INativeCheckboxGroupProps): ReactElement => {
  const slots = checkboxGroupStyles();
  const [checked, setChecked] = useControlled<readonly string[]>(
    value,
    defaultValue,
    onValueChange === undefined
      ? undefined
      : (next) => onValueChange([...next]),
  );
  const context = useMemo(
    () => ({
      value: checked,
      invalid: present(error),
      toggle: (itemValue: string, on: boolean): void => {
        if (checked.includes(itemValue) === on) return;
        setChecked(
          on ? [...checked, itemValue] : checked.filter((v) => v !== itemValue),
        );
      },
    }),
    [checked, error, setChecked],
  );

  return (
    <CheckboxGroupContext.Provider value={context}>
      <View
        accessibilityRole="none"
        accessible={false}
        className={slots.root({ class: className })}
        {...props}
      >
        <FormText node={label} className={slots.legend()} />
        <View className={slots.body()}>
          {options?.map((option) => (
            <Checkbox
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
    </CheckboxGroupContext.Provider>
  );
};

export { CheckboxGroup };
