import { fieldStyles } from "@retrojb/ui-core";
import { type ReactElement } from "react";
import { View } from "react-native";

import { FormText } from "../Text";
import type { INativeFieldProps } from "./types";

/**
 * A label, a control, help text and an error, laid out in a column. The native
 * counterpart of the web `Field`: React Native has no `id` and `aria-describedby`
 * to wire, so the control gets its name and hint from the props of its own
 * component, and `Field` is the layout.
 *
 * @public
 */
const Field = ({
  label,
  description,
  error,
  required,
  labelHidden,
  children,
  className,
  ...props
}: INativeFieldProps): ReactElement => {
  const slots = fieldStyles({ labelHidden });
  return (
    <View className={slots.root({ class: className })} {...props}>
      {labelHidden === true ? null : (
        <FormText
          node={
            typeof label === "string" && required === true
              ? `${label} *`
              : label
          }
          className={slots.label()}
        />
      )}
      {children}
      <FormText node={description} className={slots.description()} />
      <FormText node={error} className={slots.error()} role="alert" />
    </View>
  );
};

export { Field };
