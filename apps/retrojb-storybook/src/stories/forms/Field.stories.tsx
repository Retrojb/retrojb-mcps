import { Button, Field, Input, inputStyle } from "@retrojb/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

/*
 * Every story styles its control with `inputStyle().control()`, so the
 * textarea and the select look like `Input`. Field itself draws nothing around
 * the control.
 */
const control = inputStyle().control();
// Merged through tailwind-merge, so `h-auto` replaces the size variant's height.
const TEXTAREA_CLASSES = "h-auto min-h-24 py-(--space-2)";
const textareaControl = inputStyle().control({ class: TEXTAREA_CLASSES });

const meta = {
  title: "Forms/Field",
  component: Field,
  parameters: {
    layout: "centered",
  },
  // No `autodocs` tag: the docs page is `Field.mdx`, and Storybook refuses to
  // index both for one stories file. See `templates/Component.mdx`.
  argTypes: {
    label: { control: "text" },
    description: { control: "text" },
    error: { control: "text" },
    required: { control: "boolean" },
    labelHidden: { control: "boolean" },
    children: { table: { disable: true } },
  },
  args: {
    label: "Notes",
    description: "Visible to everyone in the garden.",
    children: (props) => (
      <textarea {...props} name="notes" className={textareaControl} />
    ),
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * A `<textarea>` in a `Field`. The label names it, and the description is
 * wired with `aria-describedby`, without either id written by hand: the
 * function child receives them and spreads them onto the element.
 */
export const Primary: Story = {};

/**
 * `error` renders the message, puts its id first in the control's
 * `aria-describedby` and sets `aria-invalid`. The danger border comes from the
 * control's own style, here `inputStyle({ invalid: true })`.
 */
export const WithError: Story = {
  args: {
    error: "Notes can be at most 500 characters.",
    children: (props) => (
      <textarea
        {...props}
        name="notes"
        defaultValue="A very long note"
        className={inputStyle({ invalid: true }).control({
          class: TEXTAREA_CLASSES,
        })}
      />
    ),
  },
};

/**
 * A `<select>`. The same function child works for any element that takes an
 * `id`, `aria-describedby`, `aria-invalid` and `required`.
 */
export const WithSelect: Story = {
  args: {
    label: "Bed type",
    description: "Raised beds drain faster.",
    children: (props) => (
      <select {...props} name="bed" className={control}>
        <option value="raised">Raised</option>
        <option value="in-ground">In ground</option>
        <option value="container">Container</option>
      </select>
    ),
  },
};

/**
 * `required` reaches the control as the native attribute and adds a
 * decorative star. Press **Save** with the fields empty: the browser blocks the
 * submit, and the `:user-invalid` styling in `inputStyle` turns both borders
 * red. The `Input` beside the `Field` behaves the same way.
 */
export const NativeValidation: Story = {
  render: (args) => (
    <form
      className="flex flex-col gap-(--space-4)"
      onSubmit={(event) => {
        event.preventDefault();
      }}
    >
      <Input label="Plant name" name="plant" required />
      <Field {...args} required />
      <Button text="Save" type="submit" />
    </form>
  ),
};

/**
 * `labelHidden` hides the label visually. It is still in the accessibility
 * tree and still the control's name.
 */
export const LabelHidden: Story = {
  args: {
    label: "Search notes",
    description: undefined,
    labelHidden: true,
    children: (props) => (
      <input
        {...props}
        type="text"
        placeholder="Search notes"
        className={control}
      />
    ),
  },
};
