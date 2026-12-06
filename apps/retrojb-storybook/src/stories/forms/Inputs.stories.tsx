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
