import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Button, type IButtonTextProps } from "@retrojb/ui";
import { Camera, Plus, Trash2 } from "@retrojb/ui/icons";

const meta = {
  title: "Actions/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    text: {
      control: "text",
    },
  },
  // `text` is required by the props type, so every story has it unless it
  // renders its own buttons.
  args: { onClick: fn(), text: "Button" },
} satisfies Meta<IButtonTextProps>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
/** The default: `intent="primary"`, `size="md"`. */
export const Primary: Story = {
  args: {
    intent: "primary",
    text: "Save changes",
    size: "md",
  },
};

export const Intents: Story = {
  args: { text: "Button" },
  render: (args) => (
    <div className="flex flex-wrap gap-(--space-3)">
      <Button onClick={args.onClick} intent="primary" text="Primary" />
      <Button onClick={args.onClick} intent="secondary" text="Secondary" />
      <Button onClick={args.onClick} intent="ghost" text="Ghost" />
      <Button onClick={args.onClick} intent="danger" text="Delete" />
    </div>
  ),
};

export const Sizes: Story = {
  args: { text: "Button" },
  render: (args) => (
    <div className="flex flex-wrap items-center gap-(--space-3)">
      <Button onClick={args.onClick} size="sm" text="Small" />
      <Button onClick={args.onClick} size="md" text="Medium" />
      <Button onClick={args.onClick} size="lg" text="Large" />
    </div>
  ),
};

/** `fullWidth` stretches the button to its container, as in a narrow form. */
export const FullWidth: Story = {
  args: { text: "Continue", fullWidth: true },
  parameters: { layout: "padded" },
};

/**
 * `disabled` removes the button from the tab order and dims it. The label's
 * contrast drops below 4.5:1, which WCAG 1.4.3 permits for disabled controls.
 */
export const Disabled: Story = {
  args: { text: "Unavailable", disabled: true },
};

/**
 * `elevated` adds a resting shadow that lifts on hover and drops on press.
 * `ghost` and disabled buttons ignore it. The shadow is decoration: in
 * forced-colors mode it is removed, and each button's border and fill are
 * what remain.
 */
export const Elevated: Story = {
  args: { text: "Button", elevated: true },
  render: (args) => (
    <div className="flex flex-wrap gap-(--space-3)">
      <Button onClick={args.onClick} intent="primary" text="Primary" />
      <Button onClick={args.onClick} intent="secondary" text="Secondary" />
      <Button onClick={args.onClick} intent="ghost" text="Ghost (no shadow)" />
      <Button onClick={args.onClick} intent="danger" text="Delete" />
      <Button onClick={args.onClick} disabled text="Disabled (no shadow)" />
    </div>
  ),
};

/**
 * `children` is the label when it is not a plain string, such as text with
 * emphasis. Pass `text` or `children`, never both.
 */
export const WithChildren: Story = {
  render: ({ onClick }) => (
    <Button onClick={onClick}>
      Save <strong>draft</strong>
    </Button>
  ),
};

/**
 * `startIcon` and `endIcon` take a Lucide icon component. The icons are
 * decorative, so the label alone is announced. They are 16px beside a label at
 * `sm` and `md`, and 20px at `lg`.
 */
export const WithIcons: Story = {
  render: ({ onClick }) => (
    <div className="flex flex-wrap items-center gap-(--space-3)">
      <Button onClick={onClick} startIcon={Plus} text="Add event" />
      <Button
        onClick={onClick}
        intent="danger"
        endIcon={Trash2}
        text="Delete bed"
      />
      <Button onClick={onClick} intent="secondary" size="lg" startIcon={Camera}>
        Take a photo
      </Button>
    </div>
  ),
};

/**
 * `iconOnly` draws a square button around `startIcon`. The type requires
 * `aria-label`, because there is no visible text to name it (WCAG 4.1.2). The
 * square is as wide as the button is tall, so `sm` is 32px and `lg` is 48px,
 * and only `lg` meets the 44px target in 2.5.5.
 */
export const IconOnly: Story = {
  render: ({ onClick }) => (
    <div className="flex flex-wrap items-center gap-(--space-3)">
      {(["sm", "md", "lg"] as const).map((size) => (
        <Button
          key={size}
          onClick={onClick}
          iconOnly
          size={size}
          startIcon={Camera}
          aria-label={`Take a photo (${size})`}
        />
      ))}
      <Button
        onClick={onClick}
        iconOnly
        intent="secondary"
        startIcon={Camera}
        aria-label="Take a photo (secondary)"
      />
      <Button
        onClick={onClick}
        iconOnly
        intent="ghost"
        startIcon={Camera}
        aria-label="Take a photo (ghost)"
      />
    </div>
  ),
};

/**
 * `loading` sets `aria-busy`, disables the button so it cannot be pressed
 * again, and draws a spinner over the hidden label without changing the width.
 * The accessible name gains `loadingLabel`, "(loading)" by default. A disabled
 * button drops keyboard focus, so move focus when the work finishes. Under
 * reduced motion the spinner holds still.
 */
export const Loading: Story = {
  render: ({ onClick }) => (
    <div className="flex flex-wrap items-center gap-(--space-3)">
      <Button onClick={onClick} loading text="Save changes" />
      <Button onClick={onClick} loading intent="secondary" text="Upload" />
      <Button
        onClick={onClick}
        loading
        iconOnly
        startIcon={Camera}
        aria-label="Take a photo"
      />
    </div>
  ),
};
