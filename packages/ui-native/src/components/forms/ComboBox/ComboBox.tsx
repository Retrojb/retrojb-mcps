import { comboBoxStyle } from "@retrojb/ui-core";
import { type ReactElement, useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { useCSSVariable } from "uniwind";

import { useComboBox } from "../../../hooks/useComboBox";
import { useAnnounce } from "../../alerts/useAnnounce";
import { FormText, present } from "../Text";
import { Listbox } from "./Listbox";
import type { INativeComboBoxProps } from "./types";

/**
 * A text field with a list of options to choose from, filtered as you type.
 * The native counterpart of the web `ComboBox`: the same filter and the same
 * options, a list in the page flow under the field, and a result count that is
 * announced once the typing stops. The list has no keyboard cursor.
 *
 * @public
 */
const ComboBox = <TOption,>({
  label,
  description,
  error,
  required,
  placeholder,
  emptyMessage,
  showClear = true,
  showToggle = true,
  renderOption,
  size,
  labelHidden,
  className,
  rootClassName,
  listboxClassName,
  autoFocus,
  inputMode,
  ...hookOptions
}: INativeComboBoxProps<TOption>): ReactElement => {
  const combo = useComboBox<TOption>(hookOptions);
  const invalid = present(error);
  const slots = comboBoxStyle({
    size,
    invalid,
    labelHidden,
    placement: "bottom",
  });
  const placeholderColor = useCSSVariable("--color-foreground-muted");
  const [focused, setFocused] = useState(false);
  const { inputValue, selectedValue, isOpen, labels, statusMessage } = combo;
  const input = combo.getInputProps();
  const hasSomethingToClear = inputValue !== "" || selectedValue !== null;
  const name = typeof label === "string" ? label : undefined;

  useAnnounce("polite", statusMessage === "" ? undefined : statusMessage);

  return (
    <View className={slots.root({ class: rootClassName })}>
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
      <View className={slots.anchor()}>
        <View
          className={slots.field({
            class: [
              focused && !invalid && "border-accent",
              input.editable === false && "opacity-60",
            ]
              .filter(Boolean)
              .join(" "),
          })}
        >
          <TextInput
            {...input}
            role="combobox"
            {...(name === undefined ? {} : { accessibilityLabel: name })}
            {...(typeof description === "string"
              ? { accessibilityHint: description }
              : {})}
            {...(placeholder === undefined ? {} : { placeholder })}
            {...(typeof placeholderColor === "string"
              ? { placeholderTextColor: placeholderColor }
              : {})}
            {...(autoFocus === undefined ? {} : { autoFocus })}
            {...(inputMode === undefined ? {} : { inputMode })}
            className={slots.control({ class: className })}
            onFocus={() => {
              setFocused(true);
              input.onFocus();
            }}
            onBlur={() => {
              setFocused(false);
              input.onBlur();
            }}
          />
          {showClear && hasSomethingToClear ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={labels.clear}
              hitSlop={8}
              onPressIn={combo.holdOpen}
              onPress={combo.clear}
              className={slots.affordance({
                class: "items-center justify-center",
              })}
            >
              <Text aria-hidden className="text-label-md text-foreground-muted">
                {"\u00d7"}
              </Text>
            </Pressable>
          ) : null}
          {showToggle ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={labels.toggle}
              accessibilityState={{ expanded: isOpen }}
              hitSlop={8}
              onPressIn={combo.holdOpen}
              onPress={isOpen ? combo.close : combo.open}
              className={slots.affordance({
                class: "items-center justify-center",
              })}
            >
              <Text aria-hidden className="text-label-sm text-foreground-muted">
                {isOpen ? "\u25b2" : "\u25bc"}
              </Text>
            </Pressable>
          ) : null}
        </View>
        <Listbox
          combo={combo}
          slots={slots}
          label={label}
          emptyMessage={emptyMessage}
          listboxClassName={listboxClassName}
          renderOption={renderOption}
        />
      </View>
      <FormText node={description} className={slots.description()} />
      <FormText node={error} className={slots.error()} role="alert" />
    </View>
  );
};

export { ComboBox };
