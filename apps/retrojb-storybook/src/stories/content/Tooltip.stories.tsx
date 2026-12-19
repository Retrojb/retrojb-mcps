import { Button, Icon, Tooltip, buttonStyle } from "@retrojb/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Copy, Trash2 } from "lucide-react";
import { fn } from "storybook/test";

const meta = {
  title: "Content/Tooltip",
  component: Tooltip,
  parameters: {
    layout: "centered",
  },
  // No `autodocs` tag: the docs page is `Tooltip.mdx`, and Storybook refuses
  // to index both for one stories file. See `templates/Component.mdx`.
  argTypes: {
    content: { control: "text" },
    tone: {
      control: "inline-radio",
      options: ["neutral", "info", "success", "caution", "danger"],
    },
    placement: {
      control: "inline-radio",
      options: ["top", "bottom", "start", "end"],
    },
    relationship: {
      control: "inline-radio",
      options: ["description", "label"],
    },
    delay: { control: "number" },
    open: { control: "boolean" },
    children: { table: { disable: true } },
    onOpenChange: { table: { disable: true } },
  },
  args: {
    content: "Copies the link to your clipboard",
    children: <Button intent="secondary" text="Share" />,
    onOpenChange: fn(),
  },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The default: `tone="neutral"`, `placement="top"`. Hover the button for
 * 300ms, or Tab to it, and the hint opens above it. Move the pointer onto the
 * hint and it stays open; press Escape and it closes. The hint is the
 * button's description, read after its name.
 */
export const Primary: Story = {};

/**
 * Neutral for a plain hint, and four tones for a hint with a meaning. A toned
 * hint colours its edge and nubbin, shows the tone's icon, and starts with a
 * hidden tone word, "Caution:", so the meaning is not carried by colour alone
 * (1.4.1). The words match the alerts: Note, Success, Caution, Error. They
 * open to the end here so all five fit side by side with their triggers.
 */
export const Tones: Story = {
  render: (args) => (
    <div className="flex flex-col items-start gap-(--space-4) pe-(--space-10)">
      <Tooltip
        {...args}
        open
        placement="end"
        tone="neutral"
        content="Last edited 2 hours ago"
      >
        <Button intent="secondary" text="Neutral" />
      </Tooltip>
      <Tooltip
        {...args}
        open
        placement="end"
        tone="info"
        content="Shared with your team"
      >
        <Button intent="secondary" text="Info" />
      </Tooltip>
      <Tooltip
        {...args}
        open
        placement="end"
        tone="success"
        content="Backed up tonight"
      >
        <Button intent="secondary" text="Success" />
      </Tooltip>
      <Tooltip
        {...args}
        open
        placement="end"
        tone="caution"
        content="Visible to anyone with the link"
      >
        <Button intent="secondary" text="Caution" />
      </Tooltip>
      <Tooltip
        {...args}
        open
        placement="end"
        tone="danger"
        content="Deletes every version"
      >
        <Button intent="secondary" text="Danger" />
      </Tooltip>
    </div>
  ),
};

/**
 * The four sides. `start` and `end` follow the writing direction, so `start`
 * is the left in this page and the right in a right-to-left one. The nubbin is
 * on the bubble's opposite edge, pointing at the trigger.
 */
export const Placements: Story = {
  render: (args) => (
    <div className="grid grid-cols-2 gap-x-(--space-10) gap-y-(--space-9) p-(--space-9)">
      <Tooltip {...args} open placement="top" content="Top">
        <Button intent="secondary" text="top" />
      </Tooltip>
      <Tooltip {...args} open placement="bottom" content="Bottom">
        <Button intent="secondary" text="bottom" />
      </Tooltip>
      <Tooltip {...args} open placement="start" content="Start">
        <Button intent="secondary" text="start" />
      </Tooltip>
      <Tooltip {...args} open placement="end" content="End">
        <Button intent="secondary" text="end" />
      </Tooltip>
    </div>
  ),
};

/**
 * A trigger in the top corner, with `placement="top"`. Opened on its own,
 * where the trigger is at the top of the viewport, there is no room above
 * it, so the bubble flips below. The trigger is also at the inline end, so
 * the bubble shifts to stay 8px inside the viewport and the nubbin moves the
 * other way to keep pointing at the trigger. On the docs page the canvas is
 * further down, so there is room above and only the shift shows.
 */
export const FlipsAtTheEdge: Story = {
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <div className="flex justify-end p-(--space-1)">
        <Story />
      </div>
    ),
  ],
  args: {
    open: true,
    content: "There is no room above, so this opens below the button",
  },
};

/**
 * An icon-only `<button>` with no `aria-label`, styled with `buttonStyle`. `relationship="label"` puts the
 * hint in the button's `aria-labelledby`, so "Copy link" is the button's
 * name rather than a description read after it.
 */
export const AsLabel: Story = {
  args: {
    relationship: "label",
    content: "Copy link",
    children: (
      <button
        type="button"
        className={buttonStyle({ intent: "ghost", iconOnly: true })}
      >
        <Icon icon={Copy} size="md" />
      </button>
    ),
  },
};

/**
 * A caution on a destructive button. The hint adds what the button's name
 * cannot: what is lost. It is a description, so the button is still named
 * "Delete project".
 */
export const DestructiveHint: Story = {
  args: {
    tone: "danger",
    placement: "bottom",
    content: "Deletes the project and its 14 files. This cannot be undone.",
    children: (
      <Button intent="danger" startIcon={Trash2} text="Delete project" />
    ),
  },
};
