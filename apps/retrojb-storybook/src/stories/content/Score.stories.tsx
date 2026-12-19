import { Score } from "@retrojb/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Content/Score",
  component: Score,
  parameters: {
    layout: "centered",
  },
  // No `autodocs` tag: the docs page is `Score.mdx`, and Storybook refuses to
  // index both for one stories file. See `templates/Component.mdx`.
  argTypes: {
    value: { control: { type: "range", min: 0, max: 5, step: 0.1 } },
    count: { control: "number" },
    showValue: { control: "boolean" },
    precision: { control: "number" },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
  args: {
    value: 4.3,
    count: 128,
  },
} satisfies Meta<typeof Score>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The default: five stars, `size="md"`, the number and the count. 4.3 fills
 * four stars and three tenths of the fifth. A screen reader reads "Rated 4.3
 * out of 5, (128 reviews)".
 */
export const Primary: Story = {};

/**
 * Whole, half and fractional scores. The fill follows the value exactly; the
 * number is rounded to `precision`.
 */
export const Values: Story = {
  render: (args) => (
    <div className="flex flex-col items-start gap-(--space-3)">
      {[0, 1, 2.5, 3.75, 4.3, 5].map((value) => (
        <Score
          key={value}
          {...args}
          value={value}
          precision={2}
          count={undefined}
        />
      ))}
    </div>
  ),
};

/** `body-sm` with 16px stars, `body-md` with 20px and `body-lg` with 24px. */
export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-col items-start gap-(--space-3)">
      <Score {...args} size="sm" />
      <Score {...args} size="md" />
      <Score {...args} size="lg" />
    </div>
  ),
};

/**
 * Stars alone, with `showValue={false}` and no count, for a compact list.
 * The stars keep their name, so the score is still read out.
 */
export const StarsOnly: Story = {
  args: { showValue: false, count: undefined, size: "sm" },
};

/**
 * `max={10}`, and `formatLabel` and `formatCount` in French, for a page in
 * another language.
 */
export const Translated: Story = {
  args: {
    value: 8.4,
    max: 10,
    count: 42,
    formatLabel: (value, max) => `Note de ${value} sur ${String(max)}`,
    formatCount: (count) => `${String(count)} avis`,
  },
};
