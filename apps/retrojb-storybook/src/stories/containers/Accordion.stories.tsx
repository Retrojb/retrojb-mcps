import { useState } from "react";

import { Accordion, AccordionItem, Button } from "@retrojb/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

const items = (
  <>
    <AccordionItem value="billing" title="Billing">
      Invoices are sent on the first of each month and paid by the card on file.
    </AccordionItem>
    <AccordionItem value="security" title="Security">
      Two-factor sign-in is on. Recovery codes were generated on 2 March.
    </AccordionItem>
    <AccordionItem value="notifications" title="Notifications">
      Email for mentions and replies. Nothing for likes.
    </AccordionItem>
  </>
);

const meta = {
  title: "Containers/Accordion",
  component: Accordion,
  subcomponents: { AccordionItem },
  parameters: {
    layout: "padded",
  },
  // No `autodocs` tag: the docs page is `Accordion.mdx`, and Storybook refuses
  // to index both for one stories file. See `templates/Component.mdx`.
  argTypes: {
    type: { control: "inline-radio", options: ["single", "multiple"] },
    headingLevel: { control: "inline-radio", options: [2, 3, 4, 5, 6] },
    panelsAsRegions: { control: "boolean" },
    divided: { control: "boolean" },
    value: { table: { disable: true } },
    onValueChange: { table: { disable: true } },
    children: { table: { disable: true } },
  },
  args: {
    type: "multiple",
    defaultValue: ["billing"],
    onValueChange: fn(),
    children: items,
  },
  decorators: [
    (Story) => (
      <div className="max-w-[36rem] bg-surface-base">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The default: `type="multiple"`, with the first item open from
 * `defaultValue`. Any number of items can be open, and pressing an open
 * header closes it. With focus on a header, Arrow Down and Up move between
 * headers, and Home and End go to the first and last.
 */
export const Primary: Story = {};

/**
 * `type="single"`: opening one item closes the one that was open. Pressing
 * the open header still closes it, so every item can be closed.
 */
export const Single: Story = {
  args: { type: "single" },
};

/**
 * Controlled with `value` and `onValueChange`. The state lives in the caller,
 * so it can be stored in `localStorage`, the URL, or anywhere else. The
 * buttons below set it from outside.
 */
export const Controlled: Story = {
  render: (args) => <ControlledDemo {...args} />,
};

/**
 * A disabled item cannot be opened, and its header leaves the tab order and
 * the arrow-key movement.
 */
export const Disabled: Story = {
  args: {
    children: (
      <>
        <AccordionItem value="billing" title="Billing">
          Paid monthly.
        </AccordionItem>
        <AccordionItem value="sso" title="Single sign-on (Enterprise)" disabled>
          Available on the Enterprise plan.
        </AccordionItem>
        <AccordionItem value="security" title="Security">
          Two-factor sign-in is on.
        </AccordionItem>
      </>
    ),
  },
};

/** `divided={false}` drops the line between items, for a list with its own spacing. */
export const NotDivided: Story = {
  args: { divided: false },
};

const ControlledDemo = ({
  onValueChange,
  ...args
}: React.ComponentProps<typeof Accordion>): React.ReactElement => {
  const [value, setValue] = useState<string[]>(["security"]);
  const change = (next: string[]): void => {
    setValue(next);
    onValueChange?.(next);
  };

  return (
    <div className="flex flex-col gap-(--space-3)">
      <p className="m-0 text-body-sm text-foreground-muted">
        Open: {value.length === 0 ? "none" : value.join(", ")}
      </p>
      <div className="flex gap-(--space-2)">
        <Button
          intent="secondary"
          size="sm"
          text="Open all"
          onClick={() => change(["billing", "security", "notifications"])}
        />
        <Button
          intent="secondary"
          size="sm"
          text="Close all"
          onClick={() => change([])}
        />
      </div>
      <Accordion {...args} value={value} onValueChange={change} />
    </div>
  );
};
