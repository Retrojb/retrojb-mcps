"use client";

import { Minus, Plus } from "lucide-react";
import {
  type ChangeEvent,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactElement,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { useControllableState } from "../../../hooks/useControllableState";
import { useIsomorphicLayoutEffect } from "../../../hooks/useIsomorphicLayoutEffect";
import { Button } from "../../actions/Button";
import { Field } from "../Field/Field";
import { inputStyle } from "../Input/styles";
import { numberInputStyles } from "./styles";
import type { INumberInputProps } from "./types";

/** How long a step button is held before it starts repeating, in ms. */
const REPEAT_DELAY = 400;

/** The gap between repeated steps while a button is held, in ms. */
const REPEAT_INTERVAL = 60;

/** The number of decimal places a number is written with. */
const decimalsOf = (n: number): number => {
  const text = String(n);
  const point = text.indexOf(".");
  return point === -1 ? 0 : text.length - point - 1;
};

/**
 * Reads the typed text. `null` for an empty field, `undefined` for text that
 * is not a number, which reverts to the last value.
 */
const parse = (text: string): number | null | undefined => {
  const trimmed = text.trim();
  if (trimmed === "") return null;
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) ? parsed : undefined;
};

/**
 * A labelled field for a number, with buttons that step it up and down. By
 * default the increase button sits above the field and the decrease button
 * below it; `layout="inline"` puts them on either side.
 *
 * @remarks
 * ### Why it is a text field and not `type="number"`
 *
 * A native number input formats, parses and validates differently in each
 * browser, reports an empty `value` for text it cannot parse, changes the
 * value when the page is scrolled over it, and draws spinner buttons that are
 * too small for 2.5.8 and cannot be styled. A text field with
 * `role="spinbutton"` and its own buttons behaves the same everywhere and is
 * what the APG Spinbutton pattern describes.
 *
 * ### Why the step buttons are not in the tab order
 *
 * The arrow keys already step the field, so two extra Tab stops per number
 * would only slow keyboard users down. The buttons have `tabIndex={-1}`, but
 * stay in the accessibility tree with a name and `aria-controls`, so a screen
 * reader user browsing the page can still press them.
 *
 * ### Why `onValueChange` waits for a commit
 *
 * While someone types `-1.5`, the field passes through `-` and `-1.`, which
 * are not numbers. The value is committed on a step, on Enter and on blur:
 * text that is not a number reverts to the last value, and a number is
 * clamped to `min` and `max` and rounded to the decimal places of `step`.
 *
 * ### Why holding a button repeats
 *
 * Going from 1 to 40 one press at a time is tedious. After 400ms held, the
 * step repeats every 60ms until the button is released or the value reaches
 * its bound. A single press still steps once, so nothing requires holding.
 *
 * @example
 * ```tsx
 * <NumberInput label="Guests" min={1} max={12} defaultValue={2} />
 * ```
 *
 * @a11y Renders a text `<input>` with `role="spinbutton"`, named by the
 * required `label`, with `aria-valuenow`, `aria-valuemin` and
 * `aria-valuemax`. Up and Down arrows step by `step`, Page Up and Page Down by
 * `largeStep`, Home and End jump to `min` and `max`, and Enter commits typed
 * text. The step buttons are `Button`s named by `incrementLabel` and
 * `decrementLabel`, out of the tab order but in the accessibility tree, and
 * disabled at their bound. The description and error are wired by `Field`,
 * and `error` sets `aria-invalid`. WCAG 1.3.1, 1.4.1, 1.4.3, 1.4.11, 2.1.1,
 * 2.3.3, 2.4.7, 2.4.13, 2.5.5, 2.5.8, 3.3.1, 3.3.2, 4.1.2.
 *
 * @see packages/ui/src/components/forms/numberInput/NumberInputSpec.yaml
 * @see apps/retrojb-storybook/src/stories/forms/NumberInput.stories.tsx
 * @see apps/retrojb-storybook/src/stories/forms/NumberInput.mdx
 * @see apps/retrojb-storybook/src/stories/forms/accessibilityDocs/NumberInputAccessibility.mdx
 * @see packages/ui/src/components/forms/Input/InputSpec.yaml
 *
 * @public
 */
const NumberInput = ({
  label,
  description,
  error,
  required,
  id,
  labelHidden,
  rootClassName,
  className,
  "aria-describedby": ariaDescribedBy,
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
  disabled,
  readOnly,
  inputMode = "decimal",
  onChange,
  onKeyDown,
  onBlur,
  ...props
}: INumberInputProps): ReactElement => {
  const [value, setValue] = useControllableState<number | null>({
    value: valueProp,
    defaultValue,
    onChange: onValueChange,
  });

  /*
   * The typed text, while it differs from the committed value. Mirrored in a
   * ref because a held button steps from a timer, and the timer's closure
   * would otherwise see the text from the render that started it.
   */
  const [draft, setDraftState] = useState<string | null>(null);
  const draftRef = useRef<string | null>(null);
  const setDraft = (next: string | null): void => {
    draftRef.current = next;
    setDraftState(next);
  };

  // The latest committed value, for the same reason.
  const latest = useRef(value);
  useIsomorphicLayoutEffect(() => {
    latest.current = value;
  }, [value]);

  const precision = Math.max(
    decimalsOf(step),
    min === undefined ? 0 : decimalsOf(min),
  );

  /** Rounds to the step's decimal places, then clamps to the bounds. */
  const normalise = (n: number): number =>
    Math.min(
      max ?? Number.POSITIVE_INFINITY,
      Math.max(min ?? Number.NEGATIVE_INFINITY, Number(n.toFixed(precision))),
    );

  const commitValue = (next: number | null): boolean => {
    if (next === latest.current) return false;
    latest.current = next;
    setValue(next);
    return true;
  };

  /** Commits any typed text and returns the value it left. */
  const commitDraft = (): number | null => {
    const text = draftRef.current;
    if (text === null) return latest.current;
    setDraft(null);
    const parsed = parse(text);
    if (parsed === undefined) return latest.current;
    const next = parsed === null ? null : normalise(parsed);
    commitValue(next);
    return next;
  };

  /**
   * Steps by `delta`. An empty field starts from 0, clamped to the bounds.
   * Returns whether the value changed, so a held button stops at a bound.
   */
  const stepBy = (delta: number): boolean => {
    const base = commitDraft();
    return commitValue(normalise(base === null ? 0 : base + delta));
  };

  const inactive = disabled === true || readOnly === true;
  const atMin = value !== null && min !== undefined && value <= min;
  const atMax = value !== null && max !== undefined && value >= max;

  const timer = useRef<number | undefined>(undefined);
  const stopRepeat = useCallback((): void => {
    window.clearTimeout(timer.current);
    timer.current = undefined;
  }, []);
  useEffect(() => stopRepeat, [stopRepeat]);

  const handlePointerDown =
    (direction: 1 | -1) =>
    (event: PointerEvent<HTMLButtonElement>): void => {
      if (event.button !== 0 || inactive) return;
      // Keeps focus in the field, so the caret and any typed text stay put.
      event.preventDefault();
      stopRepeat();
      if (!stepBy(direction * step)) return;

      const repeat = (delay: number): void => {
        timer.current = window.setTimeout(() => {
          if (stepBy(direction * step)) repeat(REPEAT_INTERVAL);
        }, delay);
      };
      repeat(REPEAT_DELAY);

      // On the window, because the button is disabled once the value reaches
      // its bound, and a disabled button receives no pointer events.
      window.addEventListener("pointerup", stopRepeat, { once: true });
      window.addEventListener("pointercancel", stopRepeat, { once: true });
    };

  /*
   * A pointer press is handled on pointerdown, so its click (`detail` 1 or
   * more) is ignored here. A click with `detail` 0 comes from assistive
   * technology activating the button, and steps once.
   */
  const handleClick =
    (direction: 1 | -1) =>
    (event: MouseEvent<HTMLButtonElement>): void => {
      if (event.detail !== 0 || inactive) return;
      stepBy(direction * step);
    };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    onKeyDown?.(event);
    if (event.defaultPrevented || inactive) return;

    const big = largeStep ?? step * 10;
    switch (event.key) {
      case "ArrowUp":
        stepBy(step);
        break;
      case "ArrowDown":
        stepBy(-step);
        break;
      case "PageUp":
        stepBy(big);
        break;
      case "PageDown":
        stepBy(-big);
        break;
      case "Home":
        // With no bound, Home and End keep moving the caret.
        if (min === undefined) return;
        commitDraft();
        commitValue(min);
        break;
      case "End":
        if (max === undefined) return;
        commitDraft();
        commitValue(max);
        break;
      case "Enter":
        // Commit, and let Enter go on to submit a surrounding form.
        commitDraft();
        return;
      default:
        return;
    }
    event.preventDefault();
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setDraft(event.target.value);
    onChange?.(event);
  };

  const handleBlur = (event: FocusEvent<HTMLInputElement>): void => {
    commitDraft();
    onBlur?.(event);
  };

  const invalid = error != null && error !== false;
  const slots = numberInputStyles({ layout, size });
  const stacked = (layout ?? "stacked") === "stacked";

  return (
    <Field
      label={label}
      description={description}
      error={error}
      required={required}
      id={id}
      labelHidden={labelHidden}
      aria-describedby={ariaDescribedBy}
      className={rootClassName}
    >
      {(control) => {
        const increment = (
          <Button
            iconOnly
            intent="secondary"
            size={size}
            startIcon={Plus}
            aria-label={incrementLabel}
            aria-controls={control.id}
            tabIndex={-1}
            disabled={inactive || atMax}
            onPointerDown={handlePointerDown(1)}
            onClick={handleClick(1)}
            className={slots.increment()}
          />
        );
        const decrement = (
          <Button
            iconOnly
            intent="secondary"
            size={size}
            startIcon={Minus}
            aria-label={decrementLabel}
            aria-controls={control.id}
            tabIndex={-1}
            disabled={inactive || atMin}
            onPointerDown={handlePointerDown(-1)}
            onClick={handleClick(-1)}
            className={slots.decrement()}
          />
        );

        return (
          <div className={slots.group()}>
            {stacked ? increment : decrement}
            <input
              {...props}
              {...control}
              type="text"
              role="spinbutton"
              inputMode={inputMode}
              autoComplete={props.autoComplete ?? "off"}
              aria-valuenow={value ?? undefined}
              aria-valuemin={min}
              aria-valuemax={max}
              value={draft ?? (value === null ? "" : String(value))}
              disabled={disabled}
              readOnly={readOnly}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              onBlur={handleBlur}
              className={inputStyle({ size, invalid }).control({
                class: slots.control({ class: className }),
              })}
            />
            {stacked ? decrement : increment}
          </div>
        );
      }}
    </Field>
  );
};

export { NumberInput };
