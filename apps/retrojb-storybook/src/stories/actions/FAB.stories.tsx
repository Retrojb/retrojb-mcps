import { useState, type ReactElement, type ReactNode } from "react";

import {
  Bookmark,
  BookmarkCheck,
  Download,
  Heart,
  PencilLine,
  Plus,
  Share2,
  Trash2,
} from "lucide-react";
import {
  Button,
  CardBody,
  CardHeader,
  CardTitle,
  FAB,
  GraphicCard,
  MenuItem,
  MenuSeparator,
} from "@retrojb/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { MOUNTAINS } from "../../story-data/cardMedia";

/*
 * A frame standing in for the viewport. `contain: layout` makes it the
 * containing block for `position: fixed`, so a fixed FAB pins to the frame
 * instead of to the whole docs page.
 */
const Frame = ({ children }: { children: ReactNode }): ReactElement => (
  <div className="relative box-border flex min-h-[20rem] flex-col gap-(--space-4) overflow-hidden rounded-control border border-border-strong bg-background p-(--space-4) [contain:layout]">
    {children}
  </div>
);

const meta = {
  title: "Actions/FAB",
  component: FAB,
  parameters: {
    layout: "padded",
  },
  // No `autodocs` tag: the docs page is `FAB.mdx`.
  argTypes: {
    intent: { control: "inline-radio", options: ["primary", "secondary"] },
    size: { control: "inline-radio", options: ["md", "lg"] },
    extended: { control: "boolean" },
    position: { control: "inline-radio", options: ["fixed", "absolute"] },
    placement: {
      control: "select",
      options: ["bottom-end", "bottom-start", "top-end", "top-start"],
    },
    hideFrom: {
      control: "select",
      options: [undefined, "sm", "md", "lg", "xl"],
    },
    label: { control: "text" },
    disabled: { control: "boolean" },
    icon: { table: { disable: true } },
    pressedIcon: { table: { disable: true } },
    children: { table: { disable: true } },
    onClick: { table: { disable: true } },
    onPressedChange: { table: { disable: true } },
    onOpenChange: { table: { disable: true } },
  },
  args: {
    label: "New note",
    icon: Plus,
    onClick: fn(),
  },
  decorators: [
    (Story) => (
      <Frame>
        <p className="m-0 max-w-prose text-body-md text-foreground-muted">
          The frame stands in for the screen. A fixed FAB sits 16px from its
          bottom and end edges.
        </p>
        <Story />
      </Frame>
    ),
  ],
} satisfies Meta<typeof FAB>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The default: an action FAB, `intent="primary"`, `size="lg"`,
 * `position="fixed"` and `placement="bottom-end"`. 48px is the one size that
 * meets the 44px target in WCAG 2.5.5, which matters for a button people
 * reach for with a thumb. `label` is its accessible name.
 */
export const Primary: Story = {};

/**
 * `extended` shows `label` beside the icon, as a pill. The visible text and
 * the accessible name are the same words, so speech users can say what they
 * see (2.5.3). Use it where there is room and the icon alone is not obvious.
 */
export const Extended: Story = {
  args: { extended: true, label: "New note", icon: PencilLine },
};

const FavoriteCard = (): ReactElement => {
  const [favorite, setFavorite] = useState(false);
  const [saved, setSaved] = useState(true);
  return (
    <div className="grid max-w-[60rem] grid-cols-[repeat(auto-fill,minmax(16rem,1fr))] gap-(--space-4)">
      <GraphicCard
        media={
          // One wrapper: the media region stretches it, and it is the
          // positioned parent the FAB pins to.
          <div>
            <img
              src={MOUNTAINS}
              alt="Three purple peaks under a pale moon at dusk"
            />
            <FAB
              label="Favorite"
              icon={Heart}
              intent="secondary"
              size="md"
              position="absolute"
              placement="top-end"
              pressed={favorite}
              onPressedChange={setFavorite}
            />
          </div>
        }
      >
        <CardHeader>
          <CardTitle>Ridge trail</CardTitle>
        </CardHeader>
        <CardBody>
          {favorite ? "In your favorites." : "Not a favorite."}
        </CardBody>
      </GraphicCard>
      <GraphicCard
        media={
          <div>
            <img src={MOUNTAINS} alt="" />
            <FAB
              label="Save"
              icon={Bookmark}
              pressedIcon={BookmarkCheck}
              intent="secondary"
              size="md"
              position="absolute"
              placement="top-end"
              pressed={saved}
              onPressedChange={setSaved}
            />
          </div>
        }
      >
        <CardHeader>
          <CardTitle>Lake loop</CardTitle>
        </CardHeader>
        <CardBody>{saved ? "Saved for later." : "Not saved."}</CardBody>
      </GraphicCard>
    </div>
  );
};

/**
 * A controlled toggle on a `GraphicCard`'s image: `pressed` with
 * `onPressedChange`, `position="absolute"`, `placement="top-end"`. The media
 * region stretches each direct child over the image, so the image and the FAB
 * go in one wrapper, which is also the positioned parent the FAB pins to.
 *
 * The name stays "Favorite" and `aria-pressed` carries the state. Pressed,
 * the heart fills, so the state is a change of shape and not only of colour.
 * The second card passes `pressedIcon` to swap to a different icon instead.
 * `secondary` keeps a `--border-strong` edge over the photo.
 */
export const FavoriteOnImage: Story = {
  render: () => <FavoriteCard />,
};

/**
 * An uncontrolled toggle: `defaultPressed` sets the starting state and the
 * FAB keeps its own. `onPressedChange` still reports each change.
 */
export const UncontrolledToggle: Story = {
  args: {
    label: "Favorite",
    icon: Heart,
    defaultPressed: false,
    onPressedChange: fn(),
  },
};

const ResponsiveMenu = (): ReactElement => (
  <>
    <div className="hidden flex-wrap gap-(--space-2) md:flex">
      <Button startIcon={Share2} intent="secondary" text="Share" />
      <Button startIcon={Download} intent="secondary" text="Download" />
      <Button startIcon={Trash2} intent="danger" text="Delete" />
    </div>
    <FAB label="Photo actions" icon={Plus} hideFrom="md" onOpenChange={fn()}>
      <MenuItem icon={Share2} onSelect={fn()}>
        Share
      </MenuItem>
      <MenuItem icon={Download} onSelect={fn()}>
        Download
      </MenuItem>
      <MenuSeparator />
      <MenuItem icon={Trash2} intent="danger" onSelect={fn()}>
        Delete
      </MenuItem>
    </FAB>
  </>
);

/**
 * Menu mode on small screens. Menu items as `children` make the FAB the
 * trigger of a `DropdownMenu`, with its keyboard behaviour: Enter, Space or
 * Arrow Down open it, Escape closes it and returns focus to the FAB. From a
 * bottom corner it opens upward, lined up with the FAB's edge.
 *
 * `hideFrom="md"` hides the FAB from 48rem, where the same actions show as
 * buttons in the page. Resize the viewport across 48rem to see the swap. The
 * hidden FAB is `display: none`, so it is out of the tab order too.
 */
export const MenuOnSmallScreens: Story = {
  render: () => <ResponsiveMenu />,
};

/**
 * The four corners, with `position="absolute"` inside a positioned parent.
 * `start` and `end` are logical, so they swap in a right-to-left page.
 */
export const Placements: Story = {
  render: () => (
    <div className="relative h-60 rounded-control border border-border-strong bg-surface-base">
      <FAB
        label="Top start"
        icon={Plus}
        position="absolute"
        placement="top-start"
      />
      <FAB
        label="Top end"
        icon={Plus}
        position="absolute"
        placement="top-end"
      />
      <FAB
        label="Bottom start"
        icon={Plus}
        position="absolute"
        placement="bottom-start"
      />
      <FAB
        label="Bottom end"
        icon={Plus}
        position="absolute"
        placement="bottom-end"
      />
    </div>
  ),
};

/**
 * `primary` and `secondary` at `lg` (48px) and `md` (40px), plain and
 * extended. Both sizes meet the 24px minimum in 2.5.8; only `lg` meets the
 * 44px target in 2.5.5.
 */
export const IntentsAndSizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-(--space-4) [&>*]:static">
      <FAB label="Add" icon={Plus} />
      <FAB label="Add" icon={Plus} size="md" />
      <FAB label="Add" icon={Plus} intent="secondary" />
      <FAB label="Add" icon={Plus} intent="secondary" size="md" />
      <FAB label="New note" icon={PencilLine} extended />
      <FAB
        label="New note"
        icon={PencilLine}
        extended
        intent="secondary"
        size="md"
      />
      <FAB label="Add" icon={Plus} disabled />
    </div>
  ),
};
