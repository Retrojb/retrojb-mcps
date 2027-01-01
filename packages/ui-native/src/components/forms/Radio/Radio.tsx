import { radioStyles } from "@retrojb/ui-core";
import { type ReactElement } from "react";
import { Pressable, View } from "react-native";

import { useRadioGroupContext } from "../RadioGroup/context";
import { FormText, present } from "../Text";
import type { INativeRadioProps } from "./types";

const HIT_SLOP = 10;

/**
 * One choice of a `RadioGroup`: a circle that fills when selected, with a
 * label. The native counterpart of the web `Radio`.
 *
 * @public
 */
const Radio = ({
  label,
  description,
  error,
  value,
  size,
  disabled = false,
  className,
  rootClassName,
  ...props
}: INativeRadioProps): ReactElement => {
  const group = useRadioGroupContext();
  const checked = group?.value === value;
  const invalid = present(error) || (group?.invalid ?? false);
  const slots = radioStyles({ size: size ?? group?.size, invalid });

  return (
    <View className={slots.root({ class: rootClassName })} {...props}>
      <Pressable
        accessibilityRole="radio"
        {...(typeof label === "string" ? { accessibilityLabel: label } : {})}
        accessibilityState={{ checked, disabled }}
        disabled={disabled}
        hitSlop={HIT_SLOP}
        onPress={() => group?.select(value)}
      >
        <View className={slots.field({ class: disabled && "opacity-60" })}>
          <View className={slots.box({ class: "items-center justify-center" })}>
            <View
              className={slots.control({
                class: [
                  "items-center justify-center",
                  checked && "bg-accent",
                  checked && !invalid && "border-accent",
                  className,
                ],
              })}
            >
              {checked ? (
                <View
                  className={`${slots.dot()} rounded-full bg-accent-foreground`}
                />
              ) : null}
            </View>
          </View>
          <FormText node={label} className={slots.label()} />
        </View>
      </Pressable>
      <FormText node={description} className={slots.description()} />
      <FormText node={error} className={slots.error()} role="alert" />
    </View>
  );
};

export { Radio };
