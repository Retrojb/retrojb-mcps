"use client";

import { type ReactElement } from "react";

import { useFieldIds } from "../../../hooks/useFieldIds";
import { fieldStyles } from "./styles";
import type { IFieldControlProps, IFieldProps } from "./types";

/**
 * A label, helper text and error message wired to one form control by
 * generated ids. Pass the control as a function of the props Field gives it,
 * and spread them onto the element; Field does not style the control.
 *
 * @remarks
 * ### Why the control is a function
 *
 * The label needs the control's id, and the description and error need to be
 * named in its `aria-describedby`. A plain child would leave those for the
 * caller to copy across by hand, which is the wiring this component exists to
 * own. A function receives them and decides where they go, so the same `Field`
 * wraps an `<input>`, a `<textarea>`, a `<select>` or a custom control.
 *
 * ### Why `aria-invalid` follows `error` only
 *
 * The browser's own validation (`required`, `pattern`, `min`) is shown with
 * `:user-invalid` styling on the control and the browser's message. It does
 * not set `aria-invalid`, because the browser already reports that state.
 * `error` is the app's message, so it is the one Field announces.
 *
 * ### When to use `Input` instead
 *
 * `Input` is a `Field` around a styled `<input>`. Reach for `Field` when the
 * control is something else.
 *
 * @example
 * ```tsx
 * <Field label="Notes" description="Visible to everyone in the garden.">
 *   {(control) => <textarea {...control} name="notes" />}
 * </Field>
 * ```
 *
 * @a11y Renders a `<div>` with a `<label>` whose `htmlFor` names the control,
 * and paragraphs for the description and error, listed in that order in the
 * control's `aria-describedby` after the error. `error` sets `aria-invalid`.
 * The required star is `aria-hidden`; the native `required` is what is
 * announced. No interaction of its own. WCAG 1.3.1, 1.4.1, 1.4.3, 3.3.1,
 * 3.3.2, 4.1.2.
 *
 * @see packages/ui/src/components/forms/Field/FieldSpec.yaml
 * @see apps/retrojb-storybook/src/stories/forms/Field.stories.tsx
 * @see apps/retrojb-storybook/src/stories/forms/Field.mdx
 * @see apps/retrojb-storybook/src/stories/forms/accessibilityDocs/FieldAccessibility.mdx
 * @see packages/ui/src/components/forms/Input/InputSpec.yaml
 *
 * @public
 */
const Field = ({
  label,
  description,
  error,
  required,
  id,
  labelHidden,
  className,
  children,
  "aria-describedby": ariaDescribedBy,
  ...props
}: IFieldProps): ReactElement => {
  const {
    controlId,
    descriptionId,
    errorId,
    hasDescription,
    hasError,
    describedBy,
  } = useFieldIds({
    id,
    description,
    error,
    "aria-describedby": ariaDescribedBy,
  });

  const slots = fieldStyles({ labelHidden });

  const control: IFieldControlProps = {
    id: controlId,
    "aria-describedby": describedBy,
    "aria-invalid": hasError || undefined,
    required,
  };

  return (
    <div {...props} className={slots.root({ class: className })}>
      <label className={slots.label()} htmlFor={controlId}>
        {label}
        {required === true ? (
          // The `required` attribute is what assistive technology announces, so
          // this marker is decorative and hidden from it to avoid "label star".
          <span aria-hidden="true"> *</span>
        ) : null}
      </label>

      {children(control)}

      {hasDescription ? (
        <p className={slots.description()} id={descriptionId}>
          {description}
        </p>
      ) : null}

      {hasError ? (
        <p className={slots.error()} id={errorId}>
          {error}
        </p>
      ) : null}
    </div>
  );
};

export { Field };
