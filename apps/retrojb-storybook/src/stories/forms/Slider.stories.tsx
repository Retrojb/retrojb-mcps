import { Slider } from "@retrojb/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { RotateCw } from "lucide-react";
import { useState, type ReactElement } from "react";
import { fn } from "storybook/test";

const meta = {
  title: "Forms/Slider",
  component: Slider,
  parameters: {
    layout: "centered",
  },
  // No `autodocs` tag: the docs page is `Slider.mdx`.
  argTypes: {
    label: { control: "text" },
    description: { control: "text" },
    error: { control: "text" },
    min: { control: "number" },
    max: { control: "number" },
    step: { control: "number" },
    largeStep: { control: "number" },
    showValue: { control: "boolean" },
    labelHidden: { control: "boolean" },
    disabled: { control: "boolean" },
    onValueChange: { table: { disable: true } },
    formatValue: { table: { disable: true } },
  },
  args: {
    label: "Volume",
    defaultValue: 40,
    onValueChange: fn(),
  },
  decorators: [
    (Story) => (
      <div className="w-[min(20rem,calc(100vw-2rem))]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The default: one thumb, 0 to 100, `step={1}`. Drag the thumb, press
 * anywhere on the track to move it there, or Tab to it and use the arrow
 * keys. Page Up and Page Down move by ten steps, Home and End to the ends.
 */
export const Primary: Story = {};

/**
 * `range` adds a second thumb, and the value is a `[low, high]` pair. The
 * thumbs can meet but not cross. Each is named after the label, "Price,
 * Minimum" and "Price, Maximum".
 */
export const Range: Story = {
  args: {
    range: true,
    label: "Price",
    min: 0,
    max: 500,
    step: 5,
    defaultValue: [50, 200],
    formatValue: (v: number) => `$${String(v)}`,
  },
};

const Rotation = (): ReactElement => {
  const [angle, setAngle] = useState(30);
  return (
    <div className="flex flex-col items-center gap-(--space-6)">
      <div
        className="grid size-24 place-items-center rounded-control border border-solid border-border-strong bg-surface-base text-accent"
        style={{ transform: `rotate(${String(angle)}deg)` }}
      >
        <RotateCw aria-hidden="true" className="size-10" />
      </div>
      <div className="w-[min(20rem,calc(100vw-2rem))]">
        <Slider
          label="Rotation"
          min={0}
          max={360}
          largeStep={45}
          value={angle}
          onValueChange={setAngle}
          formatValue={(degrees) => `${String(degrees)}°`}
        />
      </div>
    </div>
  );
};

/**
 * A 0-360 rotation, controlled with `value` and `onValueChange`.
 * `formatValue` adds the degree sign to the readout and to `aria-valuetext`,
 * so a screen reader says "90°". `largeStep={45}` makes Page Up and Page
 * Down turn by an eighth. It does not wrap from 360 back to 0.
 */
export const RotationControl: Story = {
  render: () => <Rotation />,
};

/** A decimal `step`. Values snap to whole steps from `min`. */
export const DecimalStep: Story = {
  args: {
    label: "Opacity",
    min: 0,
    max: 1,
    step: 0.05,
    defaultValue: 0.75,
    formatValue: (v: number) => `${String(Math.round(v * 100))}%`,
  },
};

/** `description` and `error`. The error sets `aria-invalid` on the thumb. */
export const WithError: Story = {
  args: {
    label: "Budget share",
    description: "The part of this month's budget for ads.",
    error: "Ads can take at most 60% of the budget.",
    defaultValue: 80,
    formatValue: (v: number) => `${String(v)}%`,
  },
};

/** `disabled`: the thumbs leave the tab order and the track ignores presses. */
export const Disabled: Story = {
  args: { disabled: true },
};
