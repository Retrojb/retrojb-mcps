import type { ComponentPropsWithRef, ReactNode } from "react";

import type { FieldVariants } from "./styles";

/**
 * The props `Field` hands to its control. Spread them onto the element.
 */
interface IFieldControlProps {
  /** Matches the label's `htmlFor`, so the label names the control. */
  readonly id: string;

  /** The error id, then the description id, then the caller's own value. */
  readonly "aria-describedby": string | undefined;

  /** `true` while `error` is set, otherwise left off. */
  readonly "aria-invalid": true | undefined;

  /** The field's `required`, so the browser validates the control. */
  readonly required: boolean | undefined;
}

/**
 * `Field`'s props.
 *
 * The root is a `<div>`, and its native attributes pass through to it, except
 * `id` and `aria-describedby`, which belong to the control.
 */
interface IFieldProps
  extends
    Omit<ComponentPropsWithRef<"div">, "children" | "id" | "aria-describedby">,
    FieldVariants {
  /**
   * The visible label. Required, deliberately.
   *
   * An unlabelled control is the most common WCAG failure there is (4.1.2, and
   * 3.3.2 for the missing instruction). Making this required means the type
   * checker catches it. Use `labelHidden` when the design has no room for
   * visible text; the label still names the control.
   */
  readonly label: ReactNode;

  /** Helper text under the control, wired with `aria-describedby`. */
  readonly description?: ReactNode;

  /**
   * The validation message. Presence sets `aria-invalid` on the control and
   * renders the message, wired with `aria-describedby`.
   */
  readonly error?: ReactNode;

  /**
   * Passed to the control as the native `required`, and shows a decorative
   * star after the label.
   */
  readonly required?: boolean | undefined;

  /** The control's id. Generated when omitted. */
  readonly id?: string | undefined;

  /**
   * Appended to the generated ids on the control rather than replacing them,
   * so a hint the app already associated with the field is kept.
   */
  readonly "aria-describedby"?: string | undefined;

  /**
   * Hide the label visually. It stays in the accessibility tree as the
   * control's name.
   *
   * @default false
   */
  readonly labelHidden?: FieldVariants["labelHidden"] | undefined;

  /**
   * Renders the control. Called with the props that wire it to the label,
   * the description and the error; spread them onto the element.
   */
  readonly children: (control: IFieldControlProps) => ReactNode;
}

export type { IFieldControlProps, IFieldProps };
