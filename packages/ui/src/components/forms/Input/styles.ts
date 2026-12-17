/*
 * The variant definition, in its own module beside the component rather than
 * inside it — see the note in `actions/Button/styles.ts`.
 *
 * Slots rather than a single class string: `root`, `label`, `control`,
 * `description` and `error`. Exported for the cases the component does not cover
 * — a `<textarea>` or a `<select>` that has to sit in the same form and look
 * identical. Use `inputStyle().control()` on the element and the rest on the
 * surrounding markup.
 */

import { tv, type VariantProps } from "../../../lib/tv";

const inputStyle = tv({
  slots: {
    root: "flex flex-col gap-(--space-2)",

    label: "text-label-md text-foreground",

    control: [
      "w-full rounded-control border bg-surface-raised-1",
      "text-foreground placeholder:text-foreground-muted",
      "transition-colors motion-reduce:transition-none",

      // Same indicator as Button and Link. The border colour also changes on
      // focus, so focus is never signalled by the ring alone.
      "outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus",

      "disabled:cursor-not-allowed disabled:opacity-60",
    ],

    description: "text-body-sm text-foreground-muted",

    // 6.53:1 on --background. Paired with `aria-invalid` and the border colour,
    // so the error is conveyed by more than red text (WCAG 1.4.1).
    error: "text-body-sm font-medium text-danger",

    /*
     * The character count under the control, aligned to the end. Muted text at
     * 6.25–9.55:1 light and 5.67–7.68:1 dark across the six surfaces. At the
     * limit it turns `--danger` (6.26–9.56 / 7.04–9.54:1) and gains a weight,
     * so the change is not carried by colour alone (1.4.1). `tabular-nums`
     * stops the digits shifting as they change.
     */
    count: [
      "m-0 self-end text-body-sm tabular-nums text-foreground-muted",
      "data-[limit=true]:font-semibold data-[limit=true]:text-danger",
    ],
  },

  variants: {
    size: {
      // Matches Button's 32/40/48px (`--control-height-*`) so an input and a button line up when they
      // sit side by side in a row — including the target-size trade noted there:
      // all three clear 2.5.8 (AA, 24px), only `lg` clears 2.5.5 (AAA, 44px).
      sm: { control: "h-(--control-height-sm) px-(--space-2) text-body-sm" },
      md: { control: "h-(--control-height-md) px-(--space-3) text-body-sm" },
      lg: { control: "h-(--control-height-lg) px-(--space-4) text-body-md" },
    },

    invalid: {
      // `border-border-strong` at 4.26:1 and `border-danger` at 6.53:1 both
      // clear 1.4.11, which applies to the input's boundary because the boundary
      // is what identifies the control.
      //
      // `user-invalid:` shows the browser's own validation (`required`,
      // `type="email"`, `pattern`) once the user has interacted with the field
      // or tried to submit, never on first render. The focus variant is
      // repeated with it so a focused invalid field stays red.
      false: {
        control: [
          "border-border-strong focus-visible:border-accent",
          "user-invalid:border-danger focus-visible:user-invalid:border-danger",
        ],
      },
      true: { control: "border-danger" },
    },

    /*
     * A text area. Its height is set from `rows` by `Input.tsx` and grows with
     * the content, so the fixed heights of `size` are replaced by vertical
     * padding. `resize-none` because the height follows the text; a drag
     * handle would fight it. `min-h` is the 24px target floor (2.5.8).
     */
    multiline: {
      true: {
        control: [
          "box-border block min-h-(--control-height-xs) resize-none overflow-y-auto",
          "py-(--space-2) leading-normal",
        ],
      },
    },

    labelHidden: {
      // Visually gone, still in the accessibility tree and still the input's
      // accessible name. `hidden` or `display: none` would remove it from both.
      true: { label: "sr-only" },
    },
  },

  compoundVariants: [
    // The text area keeps the size's inline padding and type, but not its
    // fixed height.
    { multiline: true, size: "sm", class: { control: "h-auto" } },
    { multiline: true, size: "md", class: { control: "h-auto" } },
    {
      multiline: true,
      size: "lg",
      class: { control: "h-auto py-(--space-3)" },
    },
  ],

  defaultVariants: {
    size: "md",
    invalid: false,
    multiline: false,
  },
});

export { inputStyle };
export type InputVariants = VariantProps<typeof inputStyle>;
