import {
  Button,
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  InteractiveCard,
  type IInteractiveCardLinkProps,
} from "@retrojb/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentType } from "react";
import { fn } from "storybook/test";
import { MOUNTAINS } from "../../story-data/cardMedia";

/*
 * The props are a union — link mode or button mode, picked by `href` — and
 * Storybook's arg inference collapses a union to `never`. So the stories take one
 * flat shape, and `render` hands it to whichever mode `href` selects.
 */
type StoryArgs = Pick<
  IInteractiveCardLinkProps,
  | "as"
  | "title"
  | "children"
  | "media"
  | "actions"
  | "size"
  | "orientation"
  | "mediaRatio"
  | "headingLevel"
  | "elevation"
  | "hoverElevation"
> & {
  readonly href?: string;
  readonly disabled?: boolean;
  readonly onClick?: () => void;
};

const renderCard = ({ href, disabled, onClick, ...args }: StoryArgs) =>
  href === undefined ? (
    <InteractiveCard {...args} disabled={disabled} onClick={onClick} />
  ) : (
    <InteractiveCard {...args} href={href} />
  );

const meta = {
  title: "Containers/InteractiveCard",
  // Cast for the same reason as `StoryArgs`; autodocs still reads the real props.
  component: InteractiveCard as ComponentType<StoryArgs>,
  render: renderCard,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    as: {
      control: "inline-radio",
      options: ["div", "article", "section", "li"],
    },
    size: { control: "inline-radio", options: ["sm", "md"] },
    orientation: {
      control: "inline-radio",
      options: ["vertical", "horizontal"],
    },
    mediaRatio: {
      control: "inline-radio",
      options: ["16/9", "4/3", "3/2", "1/1"],
    },
    headingLevel: { control: "inline-radio", options: [2, 3, 4, 5, 6] },
    elevation: {
      control: "inline-radio",
      options: ["flat", "raised-1", "raised-2"],
    },
    hoverElevation: {
      control: "inline-radio",
      options: ["none", "control-hover", "raised-1", "raised-2", "overlay"],
    },
    title: { control: "text" },
    href: { control: "text" },
    children: { control: "text" },
    media: { table: { disable: true } },
    actions: { table: { disable: true } },
    onClick: { table: { disable: true } },
  },
  args: {
    title: "Atlas",
    href: "#atlas",
    children: "Mapping pipeline · updated 2 hours ago",
  },
  /*
   * A resizable frame rather than a fixed width. The card fills whatever it is
   * given, so dragging the corner is the quickest way to see that — and, for the
   * horizontal story, to watch it stack below 28rem.
   */
  decorators: [
    (Story, { parameters }) => (
      <div
        className={`${(parameters["frameWidth"] as string | undefined) ?? "w-96"} max-w-full resize-x overflow-auto p-(--space-2)`}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The default: link mode, because `href` is set, at `elevation="raised-2"`
 * with `hoverElevation="control-hover"`.
 *
 * Click anywhere on the card and the link activates. Tab to it and the focus ring
 * outlines the whole card. A screen reader announces "Atlas, link", then the
 * description — the title is the name, and the copy is attached with
 * `aria-describedby` rather than read as one long link.
 */
export const Primary: Story = {};

/**
 * No `href`, so the control is a `<button type="button">`. Use it for an action
 * that does not navigate — creating something, opening a dialog.
 */
export const ButtonMode: Story = {
  args: {
    href: undefined,
    title: "Start from a blank project",
    children: "No template, no sample data.",
    onClick: fn(),
  },
};

/**
 * Button mode with the native `disabled` attribute. The button leaves the tab
 * order, the card dims and the hover state switches off. Link mode has no
 * disabled state — an `<a>` cannot be disabled, so the type does not offer one.
 */
export const Disabled: Story = {
  args: {
    href: undefined,
    title: "Import from GitHub",
    children: "Connect a GitHub account in Settings first.",
    disabled: true,
    onClick: fn(),
  },
};

/**
 * Secondary controls in `actions` sit above the overlay. Click "Star" and only
 * the star handler fires; click anywhere else and the card's link does. In tab
 * order they come after the primary control.
 */
export const WithActions: Story = {
  args: {
    actions: (
      <>
        <Button size="sm" intent="secondary" text="Star Atlas" onClick={fn()} />
        <Button size="sm" intent="ghost" text="Share Atlas" onClick={fn()} />
      </>
    ),
  },
};

/**
 * With media. The image is `alt=""` here, and that is the right call in an
 * interactive card more often than not: the illustration restates the title, and
 * a non-empty alt would be read alongside it on every card.
 */
export const WithMedia: Story = {
  args: {
    media: <img src={MOUNTAINS} alt="" />,
    title: "Ridge trail",
    children: "9.4 km, 620 m of climbing.",
  },
};

/**
 * Horizontal, with media. Widen the panel past 28rem and the media moves to the
 * start side; narrow it and the card stacks. The switch follows the card's width,
 * not the viewport's.
 */
export const HorizontalWithMedia: Story = {
  args: {
    orientation: "horizontal",
    media: <img src={MOUNTAINS} alt="" />,
    title: "Ridge trail",
    children: "9.4 km, 620 m of climbing.",
  },
  // `frameWidth` is a width utility: 40rem.
  parameters: { frameWidth: "w-160" },
};

/**
 * The three resting levels, each with its default hover shadow. `flat` has no
 * shadow and lightens its fill on hover instead. `raised-1` suits a card
 * directly on the page; `raised-2`, the default, a card on a raised surface.
 * Hover each one: the edge turns accent, the title underlines, and the shadow
 * changes to `hoverElevation`.
 */
export const Elevation: Story = {
  render: (args) => (
    <ul className="m-0 grid list-none gap-(--space-4) p-0">
      {(["flat", "raised-1", "raised-2"] as const).map((elevation) => (
        <li key={elevation}>
          {renderCard({
            ...args,
            elevation,
            title: `elevation="${elevation}"`,
          })}
        </li>
      ))}
    </ul>
  ),
};

/**
 * `hoverElevation` sets the hover shadow separately from the resting level.
 * `none` keeps the resting shadow on hover; `overlay` lifts the card well
 * clear of the page.
 */
export const HoverElevation: Story = {
  render: (args) => (
    <ul className="m-0 grid list-none gap-(--space-4) p-0">
      {(["none", "control-hover", "overlay"] as const).map((hoverElevation) => (
        <li key={hoverElevation}>
          {renderCard({
            ...args,
            hoverElevation,
            title: `hoverElevation="${hoverElevation}"`,
          })}
        </li>
      ))}
    </ul>
  ),
};

/**
 * Interactive cards inside a `Card`. The default `raised-2` is the level for a
 * raised element on a raised one, so the inner cards lift off the outer card
 * without an override. Hovering the outer card does not underline the inner
 * titles: the interactive card has its own hover group.
 *
 * Do not put an interactive card inside another interactive card. Their
 * overlays would cover each other, and a link inside a link is invalid HTML.
 */
export const OnACard: Story = {
  render: (args) => (
    <Card elevated>
      <CardHeader>
        <CardTitle>Recent projects</CardTitle>
      </CardHeader>
      <CardBody>
        <ul className="m-0 grid list-none gap-(--space-3) p-0">
          {["Atlas", "Beacon"].map((title) => (
            <li key={title}>
              {renderCard({ ...args, title, headingLevel: 4, size: "sm" })}
            </li>
          ))}
        </ul>
      </CardBody>
    </Card>
  ),
  parameters: { frameWidth: "w-[28rem]" },
};
