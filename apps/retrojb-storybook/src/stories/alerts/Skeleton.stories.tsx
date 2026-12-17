import { useEffect, useState } from "react";

import {
  Avatar,
  Button,
  Paragraph,
  Skeleton,
  SkeletonGroup,
} from "@retrojb/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Alerts/Skeleton",
  component: Skeleton,
  subcomponents: { SkeletonGroup },
  parameters: {
    layout: "padded",
  },
  // No `autodocs` tag: the docs page is `Skeleton.mdx`.
  argTypes: {
    shape: { control: "inline-radio", options: ["rect", "circle", "text"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    lines: { control: { type: "number", min: 1, max: 8 } },
  },
  args: {
    shape: "rect",
    size: "md",
    lines: 3,
  },
  decorators: [
    (Story) => (
      <div className="max-w-[28rem] bg-surface-base p-(--space-4)">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The default: `shape="rect"`, the full width and 64px tall. The sheen moves
 * from the top left to the bottom right. Turn on "reduce motion" in the OS and
 * it becomes a solid fill.
 */
export const Primary: Story = {};

/**
 * The three shapes: a rectangle for a card or image, a circle for an `Avatar`
 * (at its `sm`, `md` and `lg` sizes), and lines of text, the last one
 * shorter.
 */
export const Shapes: Story = {
  render: () => (
    <div className="flex flex-col gap-(--space-4)">
      <Skeleton shape="rect" className="h-32" />
      <div className="flex items-center gap-(--space-3)">
        <Skeleton shape="circle" size="sm" />
        <Skeleton shape="circle" size="md" />
        <Skeleton shape="circle" size="lg" />
      </div>
      <Skeleton shape="text" lines={4} />
    </div>
  ),
};

/**
 * A `SkeletonGroup` around placeholders laid out like the content they stand
 * in for. While loading it sets `aria-busy` and a screen reader hears
 * "Loading profile" once; then the content replaces the placeholders in the
 * same space, so nothing jumps. Press "Reload" to see it again.
 */
export const LoadingGroup: Story = {
  render: () => <LoadingDemo />,
};

const LoadingDemo = (): React.ReactElement => {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!loading) return;
    const timer = window.setTimeout(() => setLoading(false), 2500);
    return () => window.clearTimeout(timer);
  }, [loading]);

  return (
    <div className="flex flex-col gap-(--space-4)">
      <SkeletonGroup
        loading={loading}
        label="Loading profile"
        placeholder={
          <div className="flex items-start gap-(--space-3)">
            <Skeleton shape="circle" size="md" />
            <Skeleton shape="text" lines={3} />
          </div>
        }
      >
        <div className="flex items-start gap-(--space-3)">
          <Avatar name="Ada Lovelace" />
          <Paragraph className="m-0">
            Ada Lovelace wrote the first published algorithm for a machine, in
            her notes on the Analytical Engine.
          </Paragraph>
        </div>
      </SkeletonGroup>
      <Button
        intent="secondary"
        size="sm"
        text="Reload"
        onClick={() => setLoading(true)}
      />
    </div>
  );
};
