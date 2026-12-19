import {
  AppHeader,
  AppHeaderNavItem,
  Avatar,
  Banner,
  Button,
} from "@retrojb/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState, type ReactElement } from "react";
import { fn } from "storybook/test";

const meta = {
  title: "Alerts/Banner",
  component: Banner,
  parameters: {
    layout: "fullscreen",
  },
  // No `autodocs` tag: the docs page is `Banner.mdx`, and Storybook refuses
  // to index both for one stories file.
  argTypes: {
    tone: {
      control: "inline-radio",
      options: ["info", "success", "caution", "danger"],
    },
    live: { control: "inline-radio", options: ["off", "polite", "assertive"] },
    title: { control: "text" },
    children: { control: "text" },
    sticky: { control: "boolean" },
    dismissible: { control: "boolean" },
    defaultExpanded: { control: "boolean" },
    onOpenChange: { table: { disable: true } },
  },
  args: {
    title: "Scheduled maintenance on Saturday",
    children:
      "The site is read-only from 02:00 to 04:00 UTC while we upgrade the database. Drafts you save before then are kept.",
    onOpenChange: fn(),
  },
} satisfies Meta<typeof Banner>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The default: `tone="info"`, sticky and dismissible. From 768px up the
 * heading and the body show together. Below 768px only the heading shows,
 * as a button with a chevron; press it to open the body. Narrow the window
 * to see it collapse.
 */
export const Primary: Story = {};

/**
 * The four tones. Each colours the bottom edge, shows its icon, and starts
 * the heading with a hidden word ("Caution:"), so the tone is not carried by
 * colour alone.
 */
export const Tones: Story = {
  args: { sticky: false },
  render: (args) => (
    <div className="flex flex-col gap-(--space-4)">
      <Banner {...args} tone="info" title="New: export your reports to CSV" />
      <Banner {...args} tone="success" title="Your workspace was upgraded" />
      <Banner {...args} tone="caution" title="Your trial ends in 3 days" />
      <Banner {...args} tone="danger" title="Payments are delayed" />
    </div>
  ),
};

const PAGE_TEXT = Array.from(
  { length: 12 },
  (_, i) =>
    `Paragraph ${String(i + 1)}. Scroll the page: the banner stays at the top, and the header stays pinned under it.`,
);

const WithHeader = (args: Parameters<typeof Banner>[0]): ReactElement => (
  <div className="min-h-dvh bg-background">
    <Banner {...args} />
    <AppHeader
      sticky
      logo={<span className="text-label-lg">Retro Components</span>}
      user={<Avatar name="Ada Lovelace" size="sm" />}
    >
      <AppHeaderNavItem href="#docs" current>
        Docs
      </AppHeaderNavItem>
      <AppHeaderNavItem href="#components">Components</AppHeaderNavItem>
    </AppHeader>
    <main className="p-(--space-4) text-body-md text-foreground">
      {PAGE_TEXT.map((text) => (
        <p key={text} className="m-0 mb-(--space-6)">
          {text}
        </p>
      ))}
    </main>
  </div>
);

/**
 * Above a sticky `AppHeader`. Render the banner first, as a sibling of the
 * header. While it is open the banner sets `--retrojb-banner-height`, and the
 * header pins under it rather than behind it. Dismiss it and the header moves
 * up to the top.
 */
export const AboveAppHeader: Story = {
  render: (args) => <WithHeader {...args} />,
};

const Announced = (args: Parameters<typeof Banner>[0]): ReactElement => {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col gap-(--space-4)">
      <Banner {...args} sticky={false} open={open} onOpenChange={setOpen} />
      <div className="p-(--space-4)">
        <Button
          intent="secondary"
          text="Show the banner"
          onClick={() => {
            setOpen(true);
          }}
        />
      </div>
    </div>
  );
};

/**
 * `live="polite"`: the banner is announced when it appears. It is controlled
 * here with `open` and `onOpenChange`, so the button can show it again after
 * a dismiss. Use `assertive` only when the user must act now.
 */
export const Live: Story = {
  args: {
    live: "polite",
    tone: "danger",
    title: "You're offline",
    children: "Changes are saved on this device and sent when you reconnect.",
  },
  render: (args) => <Announced {...args} />,
};

/**
 * `dismissible={false}` for a notice the user cannot hide, such as an
 * outage. Keep these rare: a banner that cannot be closed takes space on
 * every page.
 */
export const NotDismissible: Story = {
  args: { dismissible: false, tone: "danger", title: "Payments are delayed" },
};

/**
 * A heading with no body. There is nothing to collapse, so it is plain text
 * at every width.
 */
export const HeadingOnly: Story = {
  args: { children: undefined, title: "New: export your reports to CSV" },
};
