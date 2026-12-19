import { Avatar, PresenceIndicator } from "@retrojb/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Content/PresenceIndicator",
  component: PresenceIndicator,
  parameters: {
    layout: "centered",
  },
  // No `autodocs` tag: the docs page is `PresenceIndicator.mdx`.
  argTypes: {
    status: {
      control: "inline-radio",
      options: ["online", "offline", "viewing"],
    },
    size: { control: "inline-radio", options: ["sm", "md"] },
    label: { control: "text" },
  },
  args: {
    status: "online",
    label: "Online",
  },
} satisfies Meta<typeof PresenceIndicator>;

export default meta;
type Story = StoryObj<typeof meta>;

/** `status="online"` with its label. The dot is decorative; the label is read. */
export const Primary: Story = {};

/**
 * The three states: online (green), offline (red) and viewing (blue). The
 * colours differ by hue only, so each always has its label.
 */
export const Statuses: Story = {
  render: (args) => (
    <div className="flex flex-col gap-(--space-3)">
      <PresenceIndicator {...args} status="online" label="Online" />
      <PresenceIndicator {...args} status="offline" label="Offline" />
      <PresenceIndicator {...args} status="viewing" label="Viewing now" />
    </div>
  ),
};

/** `sm` with `body-sm` and an 8px dot, `md` with `body-md` and a 10px dot. */
export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-(--space-3)">
      <PresenceIndicator {...args} size="sm" />
      <PresenceIndicator {...args} size="md" />
    </div>
  ),
};

/**
 * In a list of people, beside each `Avatar`. The avatar is `decorative`,
 * because the name is written next to it.
 */
export const InAList: Story = {
  render: () => (
    <ul className="m-0 flex list-none flex-col gap-(--space-3) p-0">
      {(
        [
          ["Ada Lovelace", "viewing", "Viewing now"],
          ["Grace Hopper", "online", "Online"],
          ["Alan Turing", "offline", "Offline"],
        ] as const
      ).map(([name, status, label]) => (
        <li key={name} className="flex items-center gap-(--space-3)">
          <Avatar decorative name={name} size="sm" />
          <div className="flex flex-col">
            <span className="text-label-md text-foreground">{name}</span>
            <PresenceIndicator status={status} label={label} size="sm" />
          </div>
        </li>
      ))}
    </ul>
  ),
};
