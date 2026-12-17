import { useState } from "react";

import {
  AppHeader,
  Button,
  SideNav,
  SideNavItem,
  SideNavSection,
} from "@retrojb/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

/*
 * Stories that use the drawer open it from a button, as `Drawer`'s stories
 * do: the focus trap, Escape and focus returning to the trigger only exist
 * once `showModal()` has run.
 */

const sections = (
  <>
    <SideNavSection title="Getting started">
      <SideNavItem href="#install" current>
        Install
      </SideNavItem>
      <SideNavItem href="#usage">Usage</SideNavItem>
      <SideNavItem href="#theming">Theming</SideNavItem>
    </SideNavSection>
    <SideNavSection title="Components">
      <SideNavItem href="#button">Button</SideNavItem>
      <SideNavItem href="#drawer">Drawer</SideNavItem>
      <SideNavItem href="#tab-group">TabGroup</SideNavItem>
    </SideNavSection>
  </>
);

const meta = {
  title: "Navigation/SideNav",
  component: SideNav,
  subcomponents: { SideNavSection, SideNavItem },
  parameters: {
    layout: "fullscreen",
  },
  // No `autodocs` tag: the docs page is `SideNav.mdx`, and Storybook refuses
  // to index both for one stories file. See `templates/Component.mdx`.
  argTypes: {
    pinnedFrom: {
      control: "inline-radio",
      options: ["never", "sm", "md", "lg", "xl"],
    },
    label: { control: "text" },
    closeLabel: { control: "text" },
    children: { table: { disable: true } },
    open: { table: { disable: true } },
    onOpenChange: { table: { disable: true } },
  },
  args: {
    id: "story-side-nav",
    label: "Docs",
    pinnedFrom: "never",
    onOpenChange: fn(),
    children: sections,
  },
  render: (args) => <TriggerDemo {...args} />,
} satisfies Meta<typeof SideNav>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The default: `pinnedFrom="never"`, so the side navigation is a drawer at
 * every width. Open it with the button. Focus moves to the close button and
 * stays in the drawer. Escape, the close button, a tap outside or following a
 * link closes it, and focus returns to the button.
 */
export const Primary: Story = {};

/**
 * `pinnedFrom="md"`: from 768px up the links sit beside the content and the
 * drawer is closed. Below 768px they are the drawer. Open the drawer on a
 * narrow canvas and widen it past 768px: the drawer closes, because the
 * pinned column is showing.
 */
export const Pinned: Story = {
  args: { pinnedFrom: "md" },
};

/**
 * With the `AppHeader` compact variant, the TanStack layout. `pinnedFrom` and
 * the header's `hideMenuFrom` take the same value, so the menu button goes
 * away at the width where the side navigation stops being a drawer.
 */
export const WithAppHeader: Story = {
  args: { pinnedFrom: "lg" },
  render: (args) => <WithHeaderDemo {...args} />,
};

/**
 * A single group needs no `title`. Without one the list has no heading and is
 * named only by the `nav` landmark's `label`.
 */
export const WithoutSectionTitles: Story = {
  args: {
    children: (
      <SideNavSection>
        <SideNavItem href="#home" current>
          Home
        </SideNavItem>
        <SideNavItem href="#projects">Projects</SideNavItem>
        <SideNavItem href="#settings">Settings</SideNavItem>
      </SideNavSection>
    ),
  },
};

const TriggerDemo = ({
  onOpenChange,
  ...args
}: React.ComponentProps<typeof SideNav>): React.ReactElement => {
  const [open, setOpen] = useState(false);
  const handleOpenChange = (next: boolean): void => {
    setOpen(next);
    onOpenChange?.(next);
  };

  return (
    <div className="flex min-h-[28rem] bg-surface-raised-1">
      <SideNav {...args} open={open} onOpenChange={handleOpenChange} />
      <main className="min-w-0 flex-1 p-(--space-4) text-body-md text-foreground">
        <Button
          text="Open navigation"
          intent="secondary"
          aria-expanded={open}
          aria-controls={args.id}
          onClick={() => handleOpenChange(true)}
        />
      </main>
    </div>
  );
};

const WithHeaderDemo = ({
  onOpenChange,
  ...args
}: React.ComponentProps<typeof SideNav>): React.ReactElement => {
  const [open, setOpen] = useState(false);
  const handleOpenChange = (next: boolean): void => {
    setOpen(next);
    onOpenChange?.(next);
  };

  return (
    <div className="flex min-h-[32rem] flex-col bg-surface-raised-1">
      <AppHeader
        variant="compact"
        hideMenuFrom="lg"
        logo={
          <a
            href="#"
            className="text-title-md rounded-control text-foreground no-underline outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus"
          >
            Retro Docs
          </a>
        }
        onMenuClick={() => handleOpenChange(!open)}
        menuExpanded={open}
        menuControls={args.id}
      />
      <div className="flex min-h-0 flex-1">
        <SideNav {...args} open={open} onOpenChange={handleOpenChange} />
        <main className="min-w-0 flex-1 p-(--space-4) text-body-md text-foreground">
          <h1 className="text-heading-md m-0 mb-(--space-3)">Install</h1>
          <p className="m-0">Page content.</p>
        </main>
      </div>
    </div>
  );
};
