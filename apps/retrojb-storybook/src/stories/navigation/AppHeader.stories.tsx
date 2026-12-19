import { useState } from "react";

import {
  AppHeader,
  AppHeaderNavItem,
  Avatar,
  Button,
  DropdownMenu,
  MenuGroup,
  MenuItem,
  MenuSeparator,
  SideNav,
  SideNavItem,
  SideNavSection,
} from "@retrojb/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { LogOut, Settings, UserRound } from "lucide-react";
import { fn } from "storybook/test";

/*
 * Every link points at `#`, so following one in the canvas does nothing but
 * still runs the link's behaviour: a link in an open drawer closes it.
 *
 * Resize the canvas, or pick a phone in the viewport toolbar, to see a `full`
 * header collapse to the compact layout below `md`.
 */

/** A text logo, as a link home. The product name is its accessible name. */
const Logo = (): React.ReactElement => (
  <a
    href="#"
    className="text-title-md rounded-control text-foreground no-underline outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus"
  >
    Retro Components
  </a>
);

const LINKS = [
  { href: "#docs", label: "Docs" },
  { href: "#components", label: "Components" },
  { href: "#tokens", label: "Tokens" },
  { href: "#blog", label: "Blog" },
] as const;

const meta = {
  title: "Navigation/AppHeader",
  component: AppHeader,
  subcomponents: { AppHeaderNavItem },
  parameters: {
    layout: "fullscreen",
  },
  // No `autodocs` tag: the docs page is `AppHeader.mdx`, and Storybook refuses
  // to index both for one stories file. See `templates/Component.mdx`.
  argTypes: {
    variant: { control: "inline-radio", options: ["full", "compact"] },
    collapseBelow: {
      control: "inline-radio",
      options: ["sm", "md", "lg", "xl"],
    },
    hideMenuFrom: {
      control: "inline-radio",
      options: [undefined, "sm", "md", "lg", "xl"],
    },
    sticky: { control: "boolean" },
    navLabel: { control: "text" },
    menuLabel: { control: "text" },
    logo: { table: { disable: true } },
    user: { table: { disable: true } },
    children: { table: { disable: true } },
    onMenuClick: { table: { disable: true } },
  },
  args: {
    logo: <Logo />,
    user: <Avatar name="Ada Lovelace" size="sm" />,
    variant: "full",
    collapseBelow: "md",
    sticky: false,
    onMenuClick: fn(),
    menuExpanded: false,
    menuControls: "story-side-nav",
    children: LINKS.map((link, index) => (
      <AppHeaderNavItem key={link.href} href={link.href} current={index === 0}>
        {link.label}
      </AppHeaderNavItem>
    )),
  },
} satisfies Meta<typeof AppHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The default: `variant="full"`, `collapseBelow="md"`. From 768px up the logo
 * is at the start, the links are in the centre and the user section is at the
 * end. Below 768px the same header shows the menu button, a centred logo and
 * the user section.
 */
export const Primary: Story = {};

/**
 * `variant="compact"`: the menu button, a centred logo and the user section at
 * every width, with no centre links. For apps whose navigation lives in a
 * `SideNav`, like a docs site.
 */
export const Compact: Story = {
  args: { variant: "compact", children: undefined },
};

/**
 * The same full header at a 320px viewport, the width WCAG 1.4.10 asks a page
 * to work at without horizontal scrolling. It is in the compact layout, and a
 * long product name is cut off with an ellipsis before the menu button or the
 * user section moves.
 */
export const SmallScreen: Story = {
  args: {
    logo: (
      <a
        href="#"
        className="text-title-md rounded-control truncate text-foreground no-underline outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus"
      >
        Retro Components Design System
      </a>
    ),
  },
  globals: { viewport: { value: "mobile1", isRotated: false } },
};

/**
 * `collapseBelow="lg"` keeps the compact layout up to 1024px. Use it when the
 * centre links do not fit at 768px.
 */
export const CollapseBelowLarge: Story = {
  args: { collapseBelow: "lg" },
};

/**
 * The user section is a slot, so it takes whatever the app needs: here a
 * sign-in button for a signed-out visitor.
 */
export const SignedOut: Story = {
  args: {
    user: <Button intent="secondary" size="md" text="Sign in" />,
  },
};

/**
 * The user section as a settings menu: a `DropdownMenu` whose `trigger` is
 * the user's `Avatar`, at `size="sm"` (40px), the height of the header's
 * other controls, so the bar keeps its height.
 * `align="end"` keeps the menu inside the viewport at the end of the header.
 * The button is named by `label`, and the avatar inside is `decorative`.
 */
export const WithUserMenu: Story = {
  parameters: { layout: "fullscreen" },
  args: {
    user: (
      <DropdownMenu
        label="Account menu for Ada Lovelace"
        align="end"
        trigger={<Avatar decorative name="Ada Lovelace" size="sm" />}
        triggerClassName="rounded-circle"
      >
        <MenuGroup label="Ada Lovelace">
          <MenuItem icon={UserRound} href="#profile">
            Profile
          </MenuItem>
          <MenuItem icon={Settings} href="#settings">
            Settings
          </MenuItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuItem icon={LogOut} onSelect={fn()}>
          Sign out
        </MenuItem>
      </DropdownMenu>
    ),
  },
  decorators: [
    (Story) => (
      <div className="min-h-80">
        <Story />
      </div>
    ),
  ],
};

/**
 * `sticky` keeps the header at the top while the page scrolls under it. Scroll
 * the canvas to see it.
 */
export const Sticky: Story = {
  args: { sticky: true },
  render: (args) => (
    <div className="h-[24rem] overflow-y-auto bg-surface-raised-1">
      <AppHeader {...args} />
      <div className="p-(--space-4) text-body-md text-foreground">
        {Array.from({ length: 30 }, (_, index) => (
          <p key={index} className="m-0 mb-(--space-3)">
            Page content row {index + 1}.
          </p>
        ))}
      </div>
    </div>
  ),
};

/**
 * A full header with a `SideNav` behind its menu button. Below 768px the
 * centre links are hidden, and the menu button opens the side navigation,
 * which holds the same links. `menuExpanded` and `menuControls` tell a screen
 * reader whether it is open and which element it opens.
 */
export const WithSideNav: Story = {
  render: (args) => <HeaderWithSideNav {...args} />,
  globals: { viewport: { value: "mobile2", isRotated: false } },
};

/**
 * A compact header with a `SideNav` pinned open from 1024px up, the TanStack
 * layout. Below 1024px the side navigation is a drawer the menu button opens.
 * From 1024px up it sits beside the content, and `hideMenuFrom="lg"` hides the
 * menu button, which has nothing left to open.
 */
export const CompactWithPinnedSideNav: Story = {
  args: { variant: "compact", hideMenuFrom: "lg", children: undefined },
  render: (args) => <HeaderWithSideNav {...args} pinnedFrom="lg" />,
};

const HeaderWithSideNav = ({
  pinnedFrom = "never",
  ...args
}: React.ComponentProps<typeof AppHeader> & {
  readonly pinnedFrom?: "never" | "lg";
}): React.ReactElement => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-[32rem] flex-col bg-surface-raised-1">
      <AppHeader
        {...args}
        onMenuClick={() => setOpen(!open)}
        menuExpanded={open}
        menuControls="story-side-nav"
      />
      <div className="flex min-h-0 flex-1">
        <SideNav
          id="story-side-nav"
          label="Site"
          open={open}
          onOpenChange={setOpen}
          pinnedFrom={pinnedFrom}
        >
          <SideNavSection>
            {LINKS.map((link, index) => (
              <SideNavItem
                key={link.href}
                href={link.href}
                current={index === 0}
              >
                {link.label}
              </SideNavItem>
            ))}
          </SideNavSection>
        </SideNav>
        <main className="min-w-0 flex-1 p-(--space-4) text-body-md text-foreground">
          <h1 className="text-heading-md m-0 mb-(--space-3)">Docs</h1>
          <p className="m-0">Page content.</p>
        </main>
      </div>
    </div>
  );
};
