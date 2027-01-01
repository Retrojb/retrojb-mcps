import { checkboxStyles } from "@retrojb/ui-core";
import { type ReactElement } from "react";
import { Pressable, Text, View } from "react-native";

import { useControlled } from "../../../hooks/useControlled";
import { useCheckboxGroupContext } from "../CheckboxGroup/context";
import { FormText, present } from "../Text";
import type { INativeCheckboxProps } from "./types";

/** The target a 24 pt box needs to reach 44 pt, as `Button` does. */
const HIT_SLOP = 10;

/**
 * A box that is checked, unchecked or mixed, with a label. The native
 * counterpart of the web `Checkbox`: a `Pressable` with the `checkbox` role, a
 * drawn box and a text mark. Inside a `CheckboxGroup` it reads its state from
 * the group and takes a `value`.
 *
 * @public
 */
const Checkbox = ({
  label,
  description,
  error,
  checked,
  defaultChecked = false,
  indeterminate = false,
  onCheckedChange,
  disabled = false,
  value,
  className,
  rootClassName,
  ...props
}: INativeCheckboxProps): ReactElement => {
  const group = useCheckboxGroupContext();
  const grouped = group !== null && value !== undefined;
  const [own, setOwn] = useControlled(checked, defaultChecked, onCheckedChange);
  const isChecked = grouped ? group.value.includes(value) : own;
  const invalid = present(error) || (group?.invalid ?? false);
  const slots = checkboxStyles({ invalid });
  const on = isChecked || indeterminate;

  const toggle = (): void => {
    const next = !isChecked;
    if (grouped) group.toggle(value, next);
    else setOwn(next);
    if (grouped) onCheckedChange?.(next);
  };

  return (
    <View className={slots.root({ class: rootClassName })} {...props}>
      <Pressable
        accessibilityRole="checkbox"
        {...(typeof label === "string" ? { accessibilityLabel: label } : {})}
        accessibilityState={{
          checked: indeterminate ? "mixed" : isChecked,
          disabled,
        }}
        disabled={disabled}
        hitSlop={HIT_SLOP}
        onPress={toggle}
      >
        <View className={slots.field({ class: disabled && "opacity-60" })}>
          <View className={slots.box({ class: "items-center justify-center" })}>
            <View
              className={slots.control({
                class: [
                  "items-center justify-center",
                  on && "bg-accent",
                  on && !invalid && "border-accent",
                  className,
                ],
              })}
            >
              {on ? (
                <Text
                  aria-hidden
                  className="text-label-md text-accent-foreground"
                >
                  {indeterminate ? "\u2013" : "\u2713"}
                </Text>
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

export { Checkbox };
