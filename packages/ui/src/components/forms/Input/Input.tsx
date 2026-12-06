"use client";

import { type ChangeEvent, type ReactElement } from "react";

import { Field } from "../Field/Field";
import { inputStyle } from "./styles";
import type { IInputProps } from "./types";

/**
 * A labelled text input, with description and error text already wired up.
 *
 * The label, description and error are associated with the control by generated
 * ids — `htmlFor` and `aria-describedby` — so the accessible name and
 * description are correct without the caller doing anything. `useId` produces
 * ids that match between server and client render, which hand-written ones do
 * not once a component appears more than once on a page.
 *
 * The label, description and error come from `Field`, so a `<textarea>` or a
 * `<select>` wrapped in a `Field` lines up with it. `onValueChange` is the
 * package's change convention, called with the new string beside the native
 * `onChange`.
 */
const Input = ({
  label,
  description,
  error,
  size,
  labelHidden,
  className,
  rootClassName,
  id,
  required,
  onChange,
  onValueChange,
  "aria-describedby": ariaDescribedBy,
  ...props
}: IInputProps): ReactElement => {
  const invalid = error != null && error !== false;

  const slots = inputStyle({ size, invalid });

  const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    onChange?.(event);
    onValueChange?.(event.target.value);
  };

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
      {(control) => (
        <input
          {...props}
          {...control}
          onChange={handleChange}
          className={slots.control({ class: className })}
        />
      )}
    </Field>
  );
};

export { Input };
