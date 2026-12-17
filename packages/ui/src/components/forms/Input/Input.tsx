"use client";

import {
  type ChangeEvent,
  type ReactElement,
  type ReactNode,
  useCallback,
  useId,
  useRef,
  useState,
} from "react";

import { useIsomorphicLayoutEffect } from "../../../hooks/useIsomorphicLayoutEffect";
import { Field } from "../Field/Field";
import { inputStyle } from "./styles";
import type { IInputFieldProps, IInputProps, ITextAreaProps } from "./types";

/** The default height of a text area, in lines. */
const DEFAULT_ROWS = 3;

/*
 * How close to `maxLength` the count starts being announced: the last tenth,
 * and never fewer than the last ten characters. Announcing every keystroke
 * would talk over the user's typing.
 */
const announceFrom = (max: number): number =>
  Math.max(10, Math.ceil(max * 0.1));

const lengthOf = (value: unknown): number =>
  typeof value === "string"
    ? value.length
    : typeof value === "number"
      ? String(value).length
      : Array.isArray(value)
        ? value.join(",").length
        : 0;

interface ICountProps {
  readonly id: string;
  readonly length: number;
  readonly max: number | undefined;
  readonly className: string;
}

/**
 * The visible count, read in full by `aria-describedby` when the control is
 * focused, plus a polite live region that speaks only near the limit.
 */
const Count = ({ id, length, max, className }: ICountProps): ReactElement => {
  const remaining = max === undefined ? undefined : max - length;
  const nearLimit = remaining !== undefined && remaining <= announceFrom(max!);
  const atLimit = remaining !== undefined && remaining <= 0;

  return (
    <>
      <p id={id} className={className} data-limit={atLimit}>
        <span aria-hidden="true">
          {max === undefined ? length : `${String(length)} / ${String(max)}`}
        </span>
        <span className="sr-only">
          {max === undefined
            ? `${String(length)} characters`
            : `${String(length)} of ${String(max)} characters used`}
        </span>
      </p>
      <span aria-live="polite" className="sr-only">
        {nearLimit
          ? remaining === 0
            ? "Character limit reached"
            : `${String(remaining)} characters left`
          : ""}
      </span>
    </>
  );
};

/**
 * Sets the text area's height to fit its text, between `rows` and `maxRows`
 * lines. Measured from the computed line height and padding, so it follows
 * the type role, density and a 1.4.12 text-spacing override.
 */
const fitHeight = (
  el: HTMLTextAreaElement,
  rows: number,
  maxRows: number | undefined,
): void => {
  const style = window.getComputedStyle(el);
  const px = (value: string): number => Number.parseFloat(value) || 0;
  const lineHeight = px(style.lineHeight) || px(style.fontSize) * 1.5;
  const padding = px(style.paddingTop) + px(style.paddingBottom);
  const border = px(style.borderTopWidth) + px(style.borderBottomWidth);

  // `box-border` is set on the text area, so `height` includes padding and
  // border, and `scrollHeight` includes the padding.
  el.style.height = "auto";
  const content = el.scrollHeight + border;
  const min = rows * lineHeight + padding + border;
  const max =
    maxRows === undefined
      ? Number.POSITIVE_INFINITY
      : maxRows * lineHeight + padding + border;
  el.style.height = `${String(Math.min(max, Math.max(min, content)))}px`;
  el.style.overflowY = content > max ? "auto" : "hidden";
};

interface IShellProps {
  readonly props: IInputProps;
  readonly length: number;
  readonly max: number | undefined;
  readonly children: (
    control: Record<string, unknown>,
    className: string,
  ) => ReactNode;
}

/** The `Field` around either control, with the count when there is one. */
const Shell = ({ props, length, max, children }: IShellProps): ReactElement => {
  const {
    label,
    description,
    error,
    size,
    labelHidden,
    rootClassName,
    id,
    required,
    showCount,
    className,
    "aria-describedby": ariaDescribedBy,
  } = props;
  const invalid = error != null && error !== false;
  const multiline = props.textArea === true;
  const slots = inputStyle({ size, invalid, multiline });

  const countId = `${useId()}-count`;
  const hasCount = showCount ?? max !== undefined;

  return (
    <Field
      label={label}
      description={description}
      error={error}
      required={required}
      id={id}
      labelHidden={labelHidden}
      aria-describedby={
        [ariaDescribedBy, hasCount ? countId : undefined]
          .filter((v): v is string => typeof v === "string" && v.length > 0)
          .join(" ") || undefined
      }
      className={rootClassName}
    >
      {(control) => (
        <>
          {children(
            control as unknown as Record<string, unknown>,
            slots.control({ class: className }),
          )}
          {hasCount ? (
            <Count
              id={countId}
              length={length}
              max={max}
              className={slots.count()}
            />
          ) : null}
        </>
      )}
    </Field>
  );
};

const TextAreaControl = (all: ITextAreaProps): ReactElement => {
  const {
    label: _label,
    description: _description,
    error: _error,
    size: _size,
    labelHidden: _labelHidden,
    rootClassName: _rootClassName,
    id: _id,
    required: _required,
    showCount: _showCount,
    className: _className,
    "aria-describedby": _ariaDescribedBy,
    textArea: _textArea,
    rows = DEFAULT_ROWS,
    maxRows,
    onChange,
    onValueChange,
    ref,
    ...props
  } = all;

  /*
   * Merge the caller's ref with the internal one: the text area needs the node
   * to fit its height on mount, and the caller may want it too.
   */
  const inner = useRef<HTMLTextAreaElement>(null);
  const setRef = useCallback(
    (node: HTMLTextAreaElement | null): void => {
      inner.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref != null)
        (ref as { current: HTMLTextAreaElement | null }).current = node;
    },
    [ref],
  );
  const [typed, setTyped] = useState(() => lengthOf(props.defaultValue));
  const length = props.value === undefined ? typed : lengthOf(props.value);

  // Fit on mount, whenever a controlled value changes, and when the row
  // limits change.
  useIsomorphicLayoutEffect(() => {
    if (inner.current !== null) fitHeight(inner.current, rows, maxRows);
  }, [props.value, rows, maxRows]);

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>): void => {
    fitHeight(event.target, rows, maxRows);
    setTyped(event.target.value.length);
    onChange?.(event);
    onValueChange?.(event.target.value);
  };

  return (
    <Shell props={all} length={length} max={props.maxLength}>
      {(control, className) => (
        <textarea
          {...props}
          {...control}
          ref={setRef}
          rows={rows}
          onChange={handleChange}
          className={className}
        />
      )}
    </Shell>
  );
};

const InputControl = (all: IInputFieldProps): ReactElement => {
  const {
    label: _label,
    description: _description,
    error: _error,
    size: _size,
    labelHidden: _labelHidden,
    rootClassName: _rootClassName,
    id: _id,
    required: _required,
    showCount: _showCount,
    className: _className,
    "aria-describedby": _ariaDescribedBy,
    textArea: _textArea,
    onChange,
    onValueChange,
    ...props
  } = all;

  const [typed, setTyped] = useState(() => lengthOf(props.defaultValue));
  const length = props.value === undefined ? typed : lengthOf(props.value);

  const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setTyped(event.target.value.length);
    onChange?.(event);
    onValueChange?.(event.target.value);
  };

  return (
    <Shell props={all} length={length} max={props.maxLength}>
      {(control, className) => (
        <input
          {...props}
          {...control}
          onChange={handleChange}
          className={className}
        />
      )}
    </Shell>
  );
};

/**
 * A labelled text input with description and error text associated by
 * generated ids. `label` is required on purpose; use `labelHidden` when the
 * design has no room for it, never omit it.
 *
 * @remarks
 * ### Why the label, description and error come from `Field`
 *
 * They are associated with the control by generated ids, `htmlFor` and
 * `aria-describedby`, so the accessible name and description are correct
 * without the caller doing anything. `useId` produces ids that match between
 * server and client render, which hand-written ones do not once a component
 * appears more than once on a page.
 *
 * ### Why `textArea` is a prop and not a second component
 *
 * A text area takes the same label, description, error, size and count as a
 * single-line input, and sits in the same forms. `textArea` switches the
 * element to a `<textarea>` that starts at `rows` lines (three by default)
 * and grows a line at a time as the text needs it, up to `maxRows`. The props
 * are a union, so the native attributes and event types are the textarea's.
 *
 * ### Why the count is only announced near the limit
 *
 * The count is part of the control's description, so a screen reader reads
 * "12 of 200 characters used" on focus. A live region announcing every
 * keystroke would talk over the user, so it speaks only in the last tenth of
 * `maxLength`, and when the limit is reached.
 *
 * @example
 * ```tsx
 * <Input label="Email" type="email" required />
 * <Input textArea label="Bio" maxLength={280} description="Shown on your profile." />
 * ```
 *
 * @a11y Renders a native `<input>`, or a `<textarea>` with `textArea`, named
 * by the required `label` through `htmlFor`. The description, the error and
 * the character count are joined in `aria-describedby`, and `error` sets
 * `aria-invalid`. Near `maxLength` a polite live region says how many
 * characters are left. At the limit the count turns red and bold, so colour
 * is not the only cue. Focus is a 2px outline at a 2px offset, and the border
 * changes colour as well. A text area grows instead of scrolling, so a
 * text-spacing override never hides its text. WCAG 1.3.1, 1.4.1, 1.4.3,
 * 1.4.11, 1.4.12, 2.3.3, 2.4.7, 2.4.13, 2.5.5, 2.5.8, 3.3.1, 3.3.2, 4.1.2,
 * 4.1.3.
 *
 * @see packages/ui/src/components/forms/Input/InputSpec.yaml
 * @see apps/retrojb-storybook/src/stories/forms/Inputs.stories.tsx
 * @see apps/retrojb-storybook/src/stories/forms/accessibilityDocs/InputAccessibility.mdx
 * @see packages/ui/src/components/forms/Field/FieldSpec.yaml
 *
 * @public
 */
const Input = (props: IInputProps): ReactElement =>
  props.textArea === true ? (
    <TextAreaControl {...props} />
  ) : (
    <InputControl {...props} />
  );

export { Input };
