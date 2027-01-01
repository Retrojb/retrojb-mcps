import { segmentedControlStyles } from "@retrojb/ui-core";
import { type ReactElement } from "react";
import { Pressable, Text, View } from "react-native";

import { useControlled } from "../../../hooks/useControlled";
import { FormText } from "../Text";
import type { INativeSegmentedControlProps } from "./types";

/**
 * A row of mutually exclusive segments, one selected. The native counterpart of
 * the web `SegmentedControl`: a `radiogroup` of `radio` segments. The selected
 * segment is drawn in the accent fill, as on the web, with no sliding indicator.
 *
 * @public
 */
const SegmentedControl = ({
  label,
  options,
  value,
  defaultValue = null,
  onValueChange,
  size,
  fullWidth,
  labelHidden,
  className,
  ...props
}: INativeSegmentedControlProps): ReactElement => {
  const slots = segmentedControlStyles({ size, fullWidth, labelHidden });
  const [selected, setSelected] = useControlled<string | null>(
    value,
    defaultValue,
    (next) => {
      if (next !== null) onValueChange?.(next);
    },
  );

  return (
    <View
      accessibilityRole="radiogroup"
      {...(typeof label === "string" ? { accessibilityLabel: label } : {})}
      className={slots.root({ class: className })}
      {...props}
    >
      {labelHidden === true ? null : (
        <FormText node={label} className={slots.legend()} />
      )}
      <View className={slots.track()}>
        {options.map((option) => {
          const checked = option.value === selected;
          const disabled = option.disabled === true;
          return (
            <Pressable
              key={option.value}
              accessibilityRole="radio"
              {...(typeof option.label === "string"
                ? { accessibilityLabel: option.label }
                : {})}
              accessibilityState={{ checked, disabled }}
              disabled={disabled}
              className={slots.segment({
                class: [
                  disabled && "opacity-60",
                  fullWidth === true && "flex-1",
                ],
              })}
              onPress={() => setSelected(option.value)}
            >
              <View
                className={slots.control({
                  class: [
                    "items-center justify-center",
                    checked && "border-accent bg-accent",
                  ],
                })}
              >
                {typeof option.label === "string" ? (
                  <Text
                    className={slots.text({
                      class: checked
                        ? "font-semibold text-accent-foreground"
                        : undefined,
                    })}
                  >
                    {option.label}
                  </Text>
                ) : (
                  option.label
                )}
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

export { SegmentedControl };
