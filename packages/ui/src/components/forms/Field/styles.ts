/*
 * Slots: `root` wraps the field, `label` is the `<label>`, `description` and
 * `error` are the text under the control. There is no `control` slot: the
 * control is the caller's element, styled by its own component.
 */
import {
  fieldStyles as fieldStylesCore,
  type FieldVariants as FieldVariantsCore,
} from "@retrojb/ui-core";

import { tv } from "../../../lib/tv";

/**
 * The class names for `Field`'s label, help text and error text.
 *
 * @remarks
 * ### Why it is not in `Field.tsx`
 *
 * `"use client"` makes every export of a module client-only. Kept in its own
 * module, this function can be called from a server component to lay out a
 * field the package does not render.
 *
 * ### Why the values match `inputStyle`
 *
 * `Input` renders a `Field`, and a field built by hand around a `<textarea>`
 * must line up with the inputs beside it. The `root`, `label`, `description`
 * and `error` slots of `inputStyle` keep the same classes for callers that
 * already use them. The one addition here is `m-0` on the two paragraphs, so
 * the spacing does not depend on the app loading a CSS reset.
 *
 * @example
 * ```tsx
 * const slots = fieldStyles({ labelHidden: true });
 * <label className={slots.label()} htmlFor="notes">Notes</label>
 * ```
 *
 * @see packages/ui/src/components/forms/Field/FieldSpec.yaml
 *
 * @public
 */
const fieldStyles = tv({
  extend: fieldStylesCore,
  slots: {
    root: "",

    // 13.30 / 15.72:1 on --background, 18.95 / 17.21:1 on --surface-base.
    label: "",

    // 6.25 / 6.62:1 on --background.
    description: "",

    // 6.26 / 8.22:1 on --background. Paired with `aria-invalid` on the
    // control, so the error is conveyed by more than red text (1.4.1).
    error: "",
  },

  // Every variant is listed, in the core's order, even with no web class. A
  // child's variant keys come first when tv merges, and tailwind-merge keeps
  // the last of two conflicting classes, so another order changes which one
  // survives.
  variants: {
    labelHidden: {
      // Visually gone, still in the accessibility tree and still the control's
      // accessible name. `hidden` or `display: none` would remove it from both.
      true: { label: "sr-only" },
    },
  },
});

/**
 * The variants `fieldStyles` accepts.
 *
 * @example
 * ```ts
 * const variants: FieldVariants = { labelHidden: true };
 * ```
 *
 * @public
 */
type FieldVariants = FieldVariantsCore;

export { fieldStyles };
export type { FieldVariants };
