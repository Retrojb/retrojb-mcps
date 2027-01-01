import { useState } from "react";

import {
  Copy,
  Download,
  EllipsisVertical,
  PencilLine,
  Settings,
  Trash2,
  User,
} from "lucide-react";
import {
  DropdownMenu,
  Menu,
  MenuCheckboxItem,
  MenuGroup,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
} from "@retrojb/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

const meta = {
  title: "Actions/DropdownMenu",
  component: DropdownMenu,
  subcomponents: {
    Menu,
    MenuItem,
    MenuCheckboxItem,
    MenuRadioGroup,
    MenuRadioItem,
    MenuGroup,
    MenuSeparator,
  },
  parameters: {
    layout: "padded",
  },
  // No `autodocs` tag: the docs page is `DropdownMenu.mdx`.
  argTypes: {
    align: { control: "inline-radio", options: ["start", "end"] },
    intent: {
      control: "inline-radio",
      options: ["primary", "secondary", "ghost"],
    },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    label: { control: "text" },
    disabled: { control: "boolean" },
    children: { table: { disable: true } },
    onOpenChange: { table: { disable: true } },
  },
  args: {
    label: "Project actions",
    align: "start",
    onOpenChange: fn(),
    children: (
      <>
        <MenuItem icon={PencilLine} shortcut="F2" onSelect={fn()}>
          Rename
        </MenuItem>
        <MenuItem icon={Copy} shortcut="⌘D" onSelect={fn()}>
          Duplicate
        </MenuItem>
        <MenuItem icon={Download} onSelect={fn()}>
          Export
        </MenuItem>
        <MenuItem disabled>Archive (owners only)</MenuItem>
        <MenuSeparator />
        <MenuItem icon={Trash2} intent="danger" onSelect={fn()}>
          Delete project
        </MenuItem>
      </>
    ),
  },
  decorators: [
    (Story) => (
      <div className="min-h-[22rem]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DropdownMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The default: a secondary button that opens a menu of actions on one thing.
 * Open it with Enter, Space or Arrow Down (Arrow Up opens on the last item).
 * Arrow keys move and wrap, a letter jumps to the next item starting with it,
 * Escape closes and returns focus to the button. The disabled item is
 * skipped, and the destructive one is last, after a separator.
 */
export const Primary: Story = {};

/**
 * A user menu at the end of a header: `iconOnly` would also work. Most items
 * are links, through `href`, alongside a command. This is the main place a
 * menu holds links: a few related ones next to actions, not the site's main
 * sections.
 */
export const UserMenu: Story = {
  args: {
    label: "Ada Lovelace",
    icon: User,
    intent: "ghost",
    align: "end",
    children: (
      <>
        <MenuItem href="#profile" icon={User}>
          Profile
        </MenuItem>
        <MenuItem href="#settings" icon={Settings}>
          Settings
        </MenuItem>
        <MenuItem href="https://example.com/help" external>
          Help centre
        </MenuItem>
        <MenuSeparator />
        <MenuItem onSelect={fn()}>Sign out</MenuItem>
      </>
    ),
  },
  decorators: [
    (Story) => (
      <div className="flex justify-end">
        <Story />
      </div>
    ),
  ],
};

/**
 * Checkbox and radio items for settings that change in place. They keep the
 * menu open, so several can be set in a row; the check mark and dot show the
 * state as well as `aria-checked`.
 */
export const CheckboxAndRadio: Story = {
  render: (args) => <SettingsDemo {...args} />,
};

/** `iconOnly` with `icon`: a square "more" button, named by `label`. */
export const IconOnly: Story = {
  args: {
    iconOnly: true,
    icon: EllipsisVertical,
    intent: "ghost",
    label: "More actions for Atlas",
  },
};

/**
 * `Menu` shown on its own, with a `label`. It is one tab stop; the arrow keys
 * move inside it. Use it for a toolbar's overflow panel or a context area
 * that is always visible.
 */
export const StandaloneMenu: Story = {
  render: () => (
    <Menu label="Text formatting" className="w-60">
      <MenuGroup label="Style">
        <MenuCheckboxItem defaultChecked shortcut="⌘B">
          Bold
        </MenuCheckboxItem>
        <MenuCheckboxItem shortcut="⌘I">Italic</MenuCheckboxItem>
      </MenuGroup>
      <MenuSeparator />
      <MenuItem onSelect={fn()}>Clear formatting</MenuItem>
    </Menu>
  ),
};

const SettingsDemo = (
  args: React.ComponentProps<typeof DropdownMenu>,
): React.ReactElement => {
  const [grid, setGrid] = useState(true);
  const [rulers, setRulers] = useState(false);
  const [zoom, setZoom] = useState("100");
  return (
    <div className="flex flex-col gap-(--space-3)">
      <DropdownMenu {...args} label="View">
        <MenuCheckboxItem checked={grid} onCheckedChange={setGrid}>
          Show grid
        </MenuCheckboxItem>
        <MenuCheckboxItem checked={rulers} onCheckedChange={setRulers}>
          Show rulers
        </MenuCheckboxItem>
        <MenuSeparator />
        <MenuRadioGroup label="Zoom" value={zoom} onValueChange={setZoom}>
          <MenuRadioItem value="50">50%</MenuRadioItem>
          <MenuRadioItem value="100">100%</MenuRadioItem>
          <MenuRadioItem value="200">200%</MenuRadioItem>
        </MenuRadioGroup>
      </DropdownMenu>
      <p className="m-0 text-body-sm text-foreground-muted">
        Grid {grid ? "on" : "off"}, rulers {rulers ? "on" : "off"}, zoom {zoom}
        %.
      </p>
    </div>
  );
};
