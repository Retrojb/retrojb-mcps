"use client";

import { useId, type ReactNode } from "react";

/** What `useFieldIds` needs to know about a field. */
interface IUseFieldIdsOptions {
  /**
   * The caller's `id` for the control. Used as the control's id when given,
   * so a `<label htmlFor>` or a test written against it keeps working.
   */
  readonly id?: string | undefined;

  /**
   * Appended to the generated id to build the control's id when `id` is not
   * given.
   *
   * @default input
   */
  readonly controlSuffix?: string | undefined;

  /** The helper text. Only its presence matters here. */
  readonly description?: ReactNode;

  /** The validation message. Only its presence matters here. */
  readonly error?: ReactNode;

  /** The caller's own `aria-describedby`, kept after the generated ids. */
  readonly "aria-describedby"?: string | undefined;
}

/** The ids and flags a field needs to wire its label, help and error text. */
interface IUseFieldIdsResult {
  /** The raw `useId` value, for components that build further ids from it. */
  readonly baseId: string;

  /** The control's id: the caller's `id`, or a generated one. */
  readonly controlId: string;

  /** The id the description element must carry. */
  readonly descriptionId: string;

  /** The id the error element must carry. */
  readonly errorId: string;

  /** A description was given, and is not `false`. */
  readonly hasDescription: boolean;

  /** An error was given, and is not `false`. */
  readonly hasError: boolean;

  /**
   * The composed `aria-describedby`: the error id, then the description id,
   * then the caller's value. `undefined` when there is nothing to point at.
   */
  readonly describedBy: string | undefined;
}

/**
 * The id and `aria-describedby` wiring shared by every labelled form control.
 *
 * @remarks
 * ### Why one hook
 *
 * Eight components wrote the same block by hand: a `useId`, three derived ids,
 * a presence check for the description and the error, and a joined
 * `aria-describedby`. The copies had drifted. Some treated `description={false}`
 * as present and wired an empty paragraph into the accessible description, and
 * some did not. This hook is the single version.
 *
 * ### Why the error comes first
 *
 * A screen reader reads `aria-describedby` targets in order, so the problem is
 * heard before the helper text. A caller-supplied `aria-describedby` is kept
 * at the end rather than replaced, so a hint the app already associated with
 * the field is not silently dropped.
 *
 * ### Why `useId`
 *
 * `useId` produces ids that match between the server and client render.
 * Hand-written ids stop matching as soon as a field appears twice on a page.
 *
 * @example
 * ```tsx
 * const { controlId, descriptionId, errorId, hasError, describedBy } =
 *   useFieldIds({ id, description, error, "aria-describedby": ariaDescribedBy });
 * ```
 *
 * @a11y Produces the ids that associate a label (`htmlFor`), helper text and
 * an error message (`aria-describedby`) with a control. WCAG 1.3.1, 3.3.1,
 * 4.1.2.
 *
 * @see packages/ui/src/components/forms/Field/FieldSpec.yaml
 *
 * @internal
 */
const useFieldIds = ({
  id,
  controlSuffix = "input",
  description,
  error,
  "aria-describedby": ariaDescribedBy,
}: IUseFieldIdsOptions): IUseFieldIdsResult => {
  const baseId = useId();

  // `!= null` and `!== false` rather than truthiness, so `0` still renders and
  // `false` collapses to nothing, the way React treats it in JSX.
  const hasDescription = description != null && description !== false;
  const hasError = error != null && error !== false;

  const descriptionId = `${baseId}-description`;
  const errorId = `${baseId}-error`;

  const describedBy =
    [
      hasError ? errorId : null,
      hasDescription ? descriptionId : null,
      ariaDescribedBy,
    ]
      .filter(
        (entry): entry is string =>
          typeof entry === "string" && entry.length > 0,
      )
      .join(" ") || undefined;

  return {
    baseId,
    controlId: id ?? `${baseId}-${controlSuffix}`,
    descriptionId,
    errorId,
    hasDescription,
    hasError,
    describedBy,
  };
};

export { useFieldIds };
export type { IUseFieldIdsOptions, IUseFieldIdsResult };
