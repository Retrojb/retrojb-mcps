import {
  clampNumber,
  inputStyle,
  numberInputStyles,
  parseNumber,
} from "@retrojb/ui-core";
import { type ReactElement, useEffect, useRef, useState } from "react";
import { TextInput, View } from "react-native";
import { useCSSVariable } from "uniwind";

import { useControlled } from "../../../hooks/useControlled";
import { Button } from "../../actions/Button";
import { FormText, present } from "../Text";
import type { INativeNumberInputProps } from "./types";

const REPEAT_DELAY = 400;
const REPEAT_INTERVAL = 60;

/**
 * A number field with buttons to step it. The native counterpart of the web
 * `NumberInput`: typed text is parsed and clamped when the field loses focus or
 * the return key is pressed, a held button repeats, and a screen reader can
 * adjust the value with its own increment and decrement gesture.
 *
 * @public
 */
const NumberInput = ({
  label,
  description,
  error,
  required,
  labelHidden,
  rootClassName,
  className,
  value: valueProp,
  defaultValue = null,
  onValueChange,
  min,
  max,
  step = 1,
  largeStep,
  incrementLabel = "Increase",
  decrementLabel = "Decrease",
  layout,
  size,
  disabled = false,
  readOnly = false,
  inputMode = "decimal",
  onFocus,
  onBlur,
  onSubmitEditing,
  accessibilityHint,
  ...props
}: INativeNumberInputProps): ReactElement => {
  const [value, setValue] = useControlled<number | null>(
    valueProp,
    defaultValue,
    onValueChange,
  );
  const [draft, setDraft] = useState<string | null>(null);
  const draftRef = useRef<string | null>(null);
  const latest = useRef(value);
  latest.current = value;
  const [focused, setFocused] = useState(false);
  const placeholderColor = useCSSVariable("--color-foreground-muted");
  const range = { min, max, step };

  const updateDraft = (next: string | null): void => {
    draftRef.current = next;
    setDraft(next);
  };
  const commitValue = (next: number | null): boolean => {
    if (next === latest.current) return false;
    latest.current = next;
    setValue(next);
    return true;
  };
  const commitDraft = (): number | null => {
    const text = draftRef.current;
    if (text === null) return latest.current;
    updateDraft(null);
    const parsed = parseNumber(text);
    if (parsed === undefined) return latest.current;
    const next = parsed === null ? null : clampNumber(parsed, range);
    commitValue(next);
    return next;
  };
  const stepBy = (delta: number): boolean => {
    const base = commitDraft();
    return commitValue(clampNumber(base === null ? 0 : base + delta, range));
  };

  const inactive = disabled || readOnly;
  const atMin = value !== null && min !== undefined && value <= min;
  const atMax = value !== null && max !== undefined && value >= max;

  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const stopRepeat = (): void => {
    clearTimeout(timer.current);
    timer.current = undefined;
  };
  useEffect(() => stopRepeat, []);
  const startRepeat = (direction: 1 | -1): void => {
    if (inactive) return;
    stopRepeat();
    if (!stepBy(direction * step)) return;
    const repeat = (delay: number): void => {
      timer.current = setTimeout(() => {
        if (stepBy(direction * step)) repeat(REPEAT_INTERVAL);
      }, delay);
    };
    repeat(REPEAT_DELAY);
  };

  const invalid = present(error);
  const slots = numberInputStyles({ layout, size });
  const stacked = (layout ?? "stacked") === "stacked";
  const big = largeStep ?? step * 10;
  const name = typeof label === "string" ? label : undefined;

  const button = (direction: 1 | -1): ReactElement => (
    <Button
      intent="secondary"
      size={size}
      accessibilityLabel={direction === 1 ? incrementLabel : decrementLabel}
      disabled={inactive || (direction === 1 ? atMax : atMin)}
      className={(direction === 1 ? slots.increment : slots.decrement)({
        class: stacked ? "w-auto self-stretch" : undefined,
      })}
      onPressIn={() => startRepeat(direction)}
      onPressOut={stopRepeat}
    >
      {direction === 1 ? "+" : "\u2212"}
    </Button>
  );

  return (
    <View className={inputStyle({ size }).root({ class: rootClassName })}>
      {labelHidden === true ? null : (
        <FormText
          node={
            typeof label === "string" && required === true
              ? `${label} *`
              : label
          }
          className={inputStyle({ size }).label()}
        />
      )}
      <View className={slots.group({ class: "self-start" })}>
        {stacked ? button(1) : button(-1)}
        <TextInput
          {...props}
          role="spinbutton"
          inputMode={inputMode}
          editable={!inactive}
          {...(name === undefined ? {} : { accessibilityLabel: name })}
          {...(accessibilityHint === undefined ? {} : { accessibilityHint })}
          accessibilityValue={{
            ...(min === undefined ? {} : { min }),
            ...(max === undefined ? {} : { max }),
            ...(value === null ? {} : { now: value, text: String(value) }),
          }}
          accessibilityActions={[
            { name: "increment", label: incrementLabel },
            { name: "decrement", label: decrementLabel },
          ]}
          onAccessibilityAction={(event) => {
            if (event.nativeEvent.actionName === "increment") stepBy(big);
            else if (event.nativeEvent.actionName === "decrement") stepBy(-big);
          }}
          {...(typeof placeholderColor === "string"
            ? { placeholderTextColor: placeholderColor }
            : {})}
          value={draft ?? (value === null ? "" : String(value))}
          className={inputStyle({ size, invalid }).control({
            class: slots.control({
              class: [
                focused && !invalid && "border-accent",
                disabled && "opacity-60",
                className,
              ],
            }),
          })}
          onChangeText={updateDraft}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            commitDraft();
            onBlur?.(event);
          }}
          onSubmitEditing={(event) => {
            commitDraft();
            onSubmitEditing?.(event);
          }}
        />
        {stacked ? button(-1) : button(1)}
      </View>
      <FormText
        node={description}
        className={inputStyle({ size }).description()}
      />
      <FormText
        node={error}
        className={inputStyle({ size }).error()}
        role="alert"
      />
    </View>
  );
};

export { NumberInput };
