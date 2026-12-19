import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Avatar,
  DropdownMenu,
  MenuGroup,
  MenuItem,
  MenuSeparator,
  Paragraph,
} from "@retrojb/ui";
import { LogOut, Settings, UserRound } from "lucide-react";
import { fn } from "storybook/test";

/*
 * A sample picture as an inline SVG, so the stories need no network and no
 * binary asset. A plain gradient with a head-and-shoulders shape.
 */
const SAMPLE_PICTURE = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#956fb1"/><stop offset="1" stop-color="#219a2f"/></linearGradient></defs><rect width="64" height="64" fill="url(#g)"/><circle cx="32" cy="25" r="11" fill="#fefdff"/><path d="M12 64c2-14 10-20 20-20s18 6 20 20z" fill="#fefdff"/></svg>`,
)}`;

const row = "flex flex-wrap items-center gap-(--space-4)";

const meta = {
  title: "Content/Avatar",
  component: Avatar,
  parameters: {
    layout: "centered",
  },
  // No `autodocs` tag: the docs page is `Avatar.mdx`, and Storybook refuses to
  // index both for one stories file. See `templates/Component.mdx`.
  argTypes: {
    name: { control: "text" },
    src: { control: "text" },
    initials: { control: "text" },
    shape: { control: "inline-radio", options: ["round", "square"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    elevated: { control: "boolean" },
    decorative: { control: "boolean" },
  },
  args: {
    name: "Ada Lovelace",
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The default: `shape="round"`, `size="md"` (56px), `elevated`, and no
 * picture, so it shows the initials from `name`.
 */
export const Primary: Story = {};

/**
 * `round` for a person, `square` for a team, organisation or project, each
 * with a picture and with initials.
 */
export const Shapes: Story = {
  render: (args) => (
    <div className={row}>
      <Avatar {...args} shape="round" src={SAMPLE_PICTURE} />
      <Avatar {...args} shape="round" />
      <Avatar
        {...args}
        name="Retro Studio"
        shape="square"
        src={SAMPLE_PICTURE}
      />
      <Avatar {...args} name="Retro Studio" shape="square" />
    </div>
  ),
};

/**
 * 40, 56 and 72px, in both shapes: 40px is the base and each size adds 16px.
 * Density does not change these sizes.
 */
export const Sizes: Story = {
  render: (args) => (
    <div className="grid gap-(--space-4)">
      {(["round", "square"] as const).map((shape) => (
        <div key={shape} className={row}>
          <Avatar {...args} shape={shape} size="sm" />
          <Avatar {...args} shape={shape} size="md" />
          <Avatar {...args} shape={shape} size="lg" />
          <Avatar {...args} shape={shape} size="lg" src={SAMPLE_PICTURE} />
        </div>
      ))}
    </div>
  ),
};

/**
 * What shows when there is no usable picture: initials from the first and
 * last word, one initial for a single word, an `initials` override, and the
 * person glyph from `initials=""`. The last avatar's `src` does not exist, so
 * it falls back to its initials.
 */
export const Fallbacks: Story = {
  render: (args) => (
    <div className={row}>
      <Avatar {...args} name="Grace Brewster Murray Hopper" />
      <Avatar {...args} name="Cher" />
      <Avatar {...args} name="李小龙" initials="李" />
      <Avatar {...args} name="Anonymous visitor" initials="" />
      <Avatar
        {...args}
        name="Broken Picture"
        src="/this-picture-does-not-exist.png"
        data-testid="broken"
      />
    </div>
  ),
};

/**
 * Avatars are elevated by default, with the `raised-1` shadow. Pass
 * `elevated={false}` for a flat one, such as in a dense list. The border stays
 * either way, and is all that is left in forced-colors mode.
 */
export const Flat: Story = {
  args: { size: "lg", src: SAMPLE_PICTURE },
  render: (args) => (
    <div className={row}>
      <Avatar {...args} />
      <Avatar {...args} elevated={false} />
      <Avatar {...args} shape="square" name="Retro Studio" />
      <Avatar {...args} shape="square" name="Retro Studio" elevated={false} />
    </div>
  ),
};

/**
 * Beside a visible name, the avatar is `decorative`, so a screen reader reads
 * "Ada Lovelace" once, from the text.
 */
export const BesideAName: Story = {
  name: "Beside a name",
  args: { decorative: true },
  render: (args) => (
    <div className="flex flex-wrap items-center gap-(--space-3)">
      <Avatar {...args} src={SAMPLE_PICTURE} />
      <Paragraph size="sm">{args.name}</Paragraph>
    </div>
  ),
};

/**
 * An avatar that opens the user's settings menu. Pass it to `DropdownMenu`'s
 * `trigger`, so the menu still renders the button around it, with its keyboard
 * behaviour and `aria-expanded`. `label` names the button, and the avatar is
 * `decorative` so the name is not read twice. `rounded-circle` on
 * `triggerClassName` makes the focus outline follow the circle.
 */
export const SettingsMenu: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="flex min-h-64 items-start justify-end">
      <DropdownMenu
        label="Account menu for Ada Lovelace"
        align="end"
        trigger={<Avatar {...args} decorative src={SAMPLE_PICTURE} size="sm" />}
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
    </div>
  ),
};
