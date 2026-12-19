import { NumberInput, type INumberInputProps } from "@retrojb/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState, type ReactElement } from "react";
import { fn } from "storybook/test";

const meta = {
  title: "Forms/NumberInput",
  component: NumberInput,
  parameters: {
    layout: "centered",
  },
  // No `autodocs` tag: the docs page is `NumberInput.mdx`, and Storybook
  // refuses to index both for one stories file.
  argTypes: {
    layout: { control: "inline-radio", options: ["stacked", "inline"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    label: { control: "text" },
    description: { control: "text" },
    error: { control: "text" },
    min: { control: "number" },
    max: { control: "number" },
    step: { control: "number" },
    largeStep: { control: "number" },
    disabled: { control: "boolean" },
    readOnly: { control: "boolean" },
    required: { control: "boolean" },
    labelHidden: { control: "boolean" },
    onValueChange: { table: { disable: true } },
  },
  args: {
    label: "Guests",
    description: "Up to 12 per booking.",
    min: 1,
    max: 12,
    defaultValue: 2,
    onValueChange: fn(),
  },
} satisfies Meta<typeof NumberInput>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The default: `layout="stacked"`, `size="md"`, `step={1}`. Increase sits
 * above the field and decrease below it. Tab goes straight to the field, where
 * the arrow keys step it; the buttons are for pointers and for screen reader
 * users browsing the page. With `min` and `max` set, the button at a bound is
 * disabled, and Home and End jump to them.
 */
export const Primary: Story = {};

/**
 * `layout="inline"` puts decrease before the field and increase after it, for
 * a row with no vertical room, such as a quantity in a table or a cart.
 */
export const Inline: Story = {
  args: { layout: "inline" },
};

/**
 * 32, 40 and 48px tall, matching `Input` and `Button`. The field is twice as
 * wide as it is tall. Only `lg` meets the 44px AAA target (2.5.5).
 */
export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-start gap-(--space-6)">
      <NumberInput {...args} size="sm" label="Small" />
      <NumberInput {...args} size="md" label="Medium" />
      <NumberInput {...args} size="lg" label="Large" />
    </div>
  ),
};

/**
 * A decimal `step`. Values are rounded to its decimal places, so stepping
 * 0.1 three times gives 0.3 rather than `0.30000000000000004`, and a typed
 * `1.2345` commits as 1.2. Page Up and Page Down step by `largeStep`, here 1.
 */
export const DecimalStep: Story = {
  args: {
    label: "Dose (ml)",
    description: "Page Up and Page Down change it by 1 ml.",
    min: 0,
    max: 5,
    step: 0.1,
    largeStep: 1,
    defaultValue: 0.5,
  },
};

/**
 * Starts empty with `defaultValue={null}`. The first step goes to 0, clamped
 * to the bounds, so with `min={10}` it goes to 10. Clearing the field commits
 * `null`.
 */
export const Empty: Story = {
  args: {
    label: "Minimum order",
    description: "Leave empty for no minimum.",
    min: 10,
    max: undefined,
    step: 5,
    defaultValue: null,
  },
};

/**
 * `error` turns the border red, sets `aria-invalid` and lists the message
 * first in the field's `aria-describedby`. The step buttons keep working, so
 * the value can be corrected from them.
 */
export const WithError: Story = {
  args: {
    error: "This table seats 8. Choose a larger table for more guests.",
    defaultValue: 10,
  },
};

/**
 * `disabled` disables the field and both buttons and removes the field from
 * the tab order. `readOnly` keeps the field focusable and readable, but the
 * buttons and keys stop stepping it.
 */
export const DisabledAndReadOnly: Story = {
  render: (args) => (
    <div className="flex items-start gap-(--space-6)">
      <NumberInput {...args} disabled label="Disabled" />
      <NumberInput {...args} readOnly label="Read only" />
    </div>
  ),
};

const Controlled = (args: INumberInputProps): ReactElement => {
  const [value, setValue] = useState<number | null>(4);
  return (
    <div className="flex flex-col gap-(--space-3)">
      <NumberInput
        {...args}
        value={value}
        onValueChange={(next) => {
          setValue(next);
          args.onValueChange?.(next);
        }}
      />
      <p className="m-0 text-body-sm text-foreground-muted">
        Committed value: {value === null ? "empty" : value}
      </p>
    </div>
  );
};

/**
 * Controlled with `value` and `onValueChange`. The value under the field only
 * changes on a commit: a step, Enter, or leaving the field. Typing alone does
 * not report a half-typed number.
 */
export const ControlledValue: Story = {
  args: {
    label: "Seats",
    incrementLabel: "Add a seat",
    decrementLabel: "Remove a seat",
  },
  render: (args) => <Controlled {...args} />,
};
