import { Rating, type ThumbsValue } from "@retrojb/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState, type ReactElement } from "react";
import { fn } from "storybook/test";

const meta = {
  title: "Forms/Rating",
  component: Rating,
  parameters: {
    layout: "centered",
  },
  // No `autodocs` tag: the docs page is `Rating.mdx`, and Storybook refuses
  // to index both for one stories file. See `templates/Component.mdx`.
  argTypes: {
    variant: { control: "inline-radio", options: ["stars", "thumbs"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    label: { control: "text" },
    description: { control: "text" },
    error: { control: "text" },
    required: { control: "boolean" },
    disabled: { control: "boolean" },
    labelHidden: { control: "boolean" },
    onValueChange: { table: { disable: true } },
  },
  args: {
    label: "Rate this recipe",
    onValueChange: fn(),
  },
} satisfies Meta<typeof Rating>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The default: `variant="stars"`, five stars, `size="md"`. Hover a star to
 * preview it, and click to choose. Tab enters the group at one stop, and the
 * arrow keys choose. Press the chosen star again, or Space on it, to clear
 * the rating.
 */
export const Primary: Story = {};

/**
 * `variant="thumbs"`: two toggle buttons. Pressing one presses it and
 * releases the other; pressing the pressed one releases it. `upLabel` and
 * `downLabel` name the buttons, here with what each one means.
 */
export const Thumbs: Story = {
  args: {
    variant: "thumbs",
    label: "Was this answer helpful?",
    upLabel: "Helpful",
    downLabel: "Not helpful",
  },
};

/**
 * 32, 40 and 48px targets, for stars and thumbs. Only `lg` meets the 44px
 * AAA target (2.5.5).
 */
export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-(--space-6)">
      {(["sm", "md", "lg"] as const).map((size) => (
        <div key={size} className="flex items-end gap-(--space-8)">
          <Rating
            {...args}
            size={size}
            label={`Stars, ${size}`}
            defaultValue={3}
          />
          <Rating
            {...args}
            variant="thumbs"
            size={size}
            label={`Thumbs, ${size}`}
            defaultValue="up"
          />
        </div>
      ))}
    </div>
  ),
};

/**
 * `required` and an `error`. The stars turn red and every star carries
 * `aria-invalid`. With `required` the chosen star cannot be cleared by a
 * second press, and the browser checks the group on submit.
 */
export const WithError: Story = {
  args: {
    required: true,
    description: "Your rating is shown with your review.",
    error: "Choose a rating to post your review.",
  },
};

/** `disabled` disables the fieldset, so every star leaves the tab order. */
export const Disabled: Story = {
  args: { disabled: true, defaultValue: 4 },
};

/** `max={10}` for a ten-point scale. Each star is still named "7 stars". */
export const TenStars: Story = {
  args: { max: 10, size: "sm", label: "How likely are you to recommend us?" },
};

const Controlled = (): ReactElement => {
  const [stars, setStars] = useState<number | null>(3);
  const [thumb, setThumb] = useState<ThumbsValue | null>(null);
  return (
    <div className="flex flex-col gap-(--space-4)">
      <Rating label="Stars" value={stars} onValueChange={setStars} />
      <Rating
        variant="thumbs"
        label="Thumbs"
        value={thumb}
        onValueChange={setThumb}
      />
      <p className="m-0 text-body-sm text-foreground-muted">
        Stars: {stars ?? "none"}. Thumbs: {thumb ?? "none"}.
      </p>
    </div>
  );
};

/**
 * Controlled with `value` and `onValueChange`. Clearing reports `null`.
 */
export const ControlledValue: Story = {
  render: () => <Controlled />,
};
