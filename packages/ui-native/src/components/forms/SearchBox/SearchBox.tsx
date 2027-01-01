import { comboBoxStyle } from "@retrojb/ui-core";
import { type ReactElement, useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { useCSSVariable } from "uniwind";

import { useComboBox } from "../../../hooks/useComboBox";
import { useAnnounce } from "../../alerts/useAnnounce";
import { Listbox } from "../ComboBox/Listbox";
import { FormText, present } from "../Text";
import type { INativeSearchBoxProps } from "./types";

/**
 * A search field with suggestions. Pressing the search key calls `onSubmit`
 * with the query, and pressing a suggestion calls `onSelect`. It is a combobox
 * whose text stays as typed when focus leaves. There is no leading magnifier
 * glyph: the web draws a Lucide icon, and this package has no icon set.
 *
 * @public
 */
const SearchBox = <TOption,>({
  label,
  description,
  error,
  placeholder,
  emptyMessage,
  onSubmit,
  onSelect,
  submitLabel,
  landmark = true,
  showClear = true,
  showToggle = false,
  renderOption,
  size,
  labelHidden,
  className,
  rootClassName,
  listboxClassName,
  autoFocus,
  ...hookOptions
}: INativeSearchBoxProps<TOption>): ReactElement => {
  const combo = useComboBox<TOption>({
    ...hookOptions,
    onSubmitQuery: onSubmit,
    blurBehaviour: "keep",
    onValueChange: (_value, option) => {
      if (option !== null) onSelect?.(option);
    },
  });
  const invalid = present(error);
  const slots = comboBoxStyle({
    size,
    invalid,
    labelHidden,
    placement: "bottom",
  });
  const placeholderColor = useCSSVariable("--color-foreground-muted");
  const [focused, setFocused] = useState(false);
  const { inputValue, isOpen, labels, statusMessage } = combo;
  const input = combo.getInputProps();
  const name = typeof label === "string" ? label : undefined;

  useAnnounce("polite", statusMessage === "" ? undefined : statusMessage);

  return (
    <View
      {...(landmark ? { accessibilityRole: "search" as const } : {})}
      className={slots.root({ class: rootClassName })}
    >
      {labelHidden === true ? null : (
        <FormText node={label} className={slots.label()} />
      )}
      <View className={slots.anchor()}>
        <View
          className={slots.field({
            class: focused && !invalid ? "border-accent" : undefined,
          })}
        >
          <TextInput
            {...input}
            role="combobox"
            inputMode="search"
            returnKeyType="search"
            {...(name === undefined ? {} : { accessibilityLabel: name })}
            {...(placeholder === undefined ? {} : { placeholder })}
            {...(typeof placeholderColor === "string"
              ? { placeholderTextColor: placeholderColor }
              : {})}
            {...(autoFocus === undefined ? {} : { autoFocus })}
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
          {showClear && inputValue !== "" ? (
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
          {submitLabel === undefined ? null : (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={submitLabel}
              hitSlop={8}
              onPress={() => {
                combo.close();
                onSubmit?.(inputValue);
              }}
              className={slots.affordance({
                class: "items-center justify-center",
              })}
            >
              <Text aria-hidden className="text-label-md text-foreground-muted">
                {"\u2192"}
              </Text>
            </Pressable>
          )}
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

export { SearchBox };
