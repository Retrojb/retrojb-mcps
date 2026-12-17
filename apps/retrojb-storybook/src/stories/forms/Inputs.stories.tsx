import { Button, Input } from "@retrojb/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

const meta = {
  title: "Forms/Input",
  component: Input,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    onValueChange: { table: { disable: true } },
  },
  args: {
    onValueChange: fn(),
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    label: "text",
  },
};

/**
 * `required` and `type="email"` are checked by the browser. Press **Sign in**
 * with the field empty, or type something that is not an address and leave the
 * field: the border turns red through `:user-invalid`. It never does on first
 * render. `aria-invalid` stays off, because that follows `error`.
 */
export const NativeValidation: Story = {
  args: {
    label: "Email",
    type: "email",
    name: "email",
    required: true,
  },
  render: (args) => (
    <form
      className="flex flex-col gap-(--space-4)"
      onSubmit={(event) => {
        event.preventDefault();
      }}
    >
      <Input {...args} />
      <Button text="Sign in" type="submit" />
    </form>
  ),
};

/*
 * Storybook's arg inference collapses `Input`'s union props to the input
 * member, so the text area stories render it directly.
 */
const textAreaFrame = "w-[min(28rem,90vw)]";

/**
 * `textArea` renders a `<textarea>`. It starts three lines tall and grows a
 * line at a time as you type, so nothing scrolls out of sight. `maxLength`
 * turns on the count under it, which is read as part of the description and
 * announced politely in the last tenth before the limit.
 */
export const TextArea: Story = {
  args: { label: "Bio" },
  render: ({ onValueChange }) => (
    <div className={textAreaFrame}>
      <Input
        textArea
        label="Bio"
        description="Shown on your public profile."
        maxLength={280}
        onValueChange={onValueChange}
      />
    </div>
  ),
};

/**
 * `rows` sets the starting height and `maxRows` the most it grows to, after
 * which it scrolls. `showCount` counts without a limit.
 */
export const TextAreaLimits: Story = {
  args: { label: "Release notes" },
  render: ({ onValueChange }) => (
    <div className={textAreaFrame}>
      <Input
        textArea
        label="Release notes"
        rows={2}
        maxRows={6}
        showCount
        onValueChange={onValueChange}
      />
    </div>
  ),
};

/** A text area with an error, which sets `aria-invalid` and the danger border. */
export const TextAreaError: Story = {
  args: { label: "Reason for refund" },
  render: ({ onValueChange }) => (
    <div className={textAreaFrame}>
      <Input
        textArea
        label="Reason for refund"
        error="Tell us what went wrong."
        required
        onValueChange={onValueChange}
      />
    </div>
  ),
};
