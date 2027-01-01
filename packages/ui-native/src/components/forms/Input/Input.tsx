import { inputStyle } from "@retrojb/ui-core";
import { type ReactElement, useState } from "react";
import { Text, TextInput, View } from "react-native";
import { useCSSVariable } from "uniwind";

import { FormText, present } from "../Text";
import type { INativeInputProps } from "./types";

const DEFAULT_ROWS = 3;

const lengthOf = (value: string | undefined): number => value?.length ?? 0;

/**
 * A text field with a label, help text, an error and an optional count. The
 * native counterpart of the web `Input`, drawn by `TextInput`.
 *
 * @public
 */
const Input = ({
  label,
  description,
  error,
  labelHidden,
  size,
  textArea = false,
  rows = DEFAULT_ROWS,
  onValueChange,
  onChangeText,
  onFocus,
  onBlur,
  showCount,
  maxLength,
  editable = true,
  value,
  defaultValue,
  className,
  rootClassName,
  accessibilityHint,
  ...props
}: INativeInputProps): ReactElement => {
  const invalid = present(error);
  const slots = inputStyle({ size, invalid, multiline: textArea });
  const placeholderColor = useCSSVariable("--color-foreground-muted");
  const [focused, setFocused] = useState(false);
  const [typed, setTyped] = useState(lengthOf(defaultValue));
  const length = value === undefined ? typed : lengthOf(value);
  const hasCount = showCount ?? maxLength !== undefined;
  const atLimit = maxLength !== undefined && length >= maxLength;
  const name = typeof label === "string" ? label : undefined;
  const hint =
    [
      typeof error === "string" ? error : undefined,
      accessibilityHint ??
        (typeof description === "string" ? description : undefined),
    ]
      .filter((part): part is string => part !== undefined)
      .join(". ") || undefined;

  return (
    <View className={slots.root({ class: rootClassName })}>
      {labelHidden === true ? null : (
        <FormText node={label} className={slots.label()} />
      )}
      <TextInput
        {...props}
        {...(value === undefined ? {} : { value })}
        {...(defaultValue === undefined ? {} : { defaultValue })}
        {...(maxLength === undefined ? {} : { maxLength })}
        {...(name === undefined ? {} : { accessibilityLabel: name })}
        {...(hint === undefined ? {} : { accessibilityHint: hint })}
        editable={editable}
        multiline={textArea}
        {...(textArea
          ? {
              numberOfLines: rows,
              textAlignVertical: "top" as const,
              // iOS ignores numberOfLines for height: 20 pt lines and 8 pt padding.
              style: { minHeight: rows * 20 + 16 },
            }
          : {})}
        {...(typeof placeholderColor === "string"
          ? { placeholderTextColor: placeholderColor }
          : {})}
        className={slots.control({
          class: [
            focused && !invalid && "border-accent",
            !editable && "opacity-60",
            className,
          ],
        })}
        onFocus={(event) => {
          setFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          onBlur?.(event);
        }}
        onChangeText={(text) => {
          setTyped(text.length);
          onChangeText?.(text);
          onValueChange?.(text);
        }}
      />
      {hasCount ? (
        <Text
          className={slots.count({
            class: atLimit && "font-semibold text-danger",
          })}
          accessibilityLabel={
            maxLength === undefined
              ? `${String(length)} characters`
              : `${String(length)} of ${String(maxLength)} characters used`
          }
        >
          {maxLength === undefined
            ? length
            : `${String(length)} / ${String(maxLength)}`}
        </Text>
      ) : null}
      <FormText node={description} className={slots.description()} />
      <FormText node={error} className={slots.error()} role="alert" />
    </View>
  );
};

export { Input };
