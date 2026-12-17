import { KeyInfo, KeyInfoList } from "@retrojb/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Content/KeyInfo",
  component: KeyInfo,
  subcomponents: { KeyInfoList },
  parameters: {
    layout: "padded",
  },
  // No `autodocs` tag: the docs page is `KeyInfo.mdx`.
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["legend", "metric", "presence"],
    },
    marker: {
      control: "inline-radio",
      options: ["dot", "square", "line", "ring"],
    },
    tone: {
      control: "inline-radio",
      options: ["neutral", "info", "success", "caution", "danger"],
    },
    color: {
      control: "select",
      options: [
        undefined,
        "primary-6",
        "primary-8",
        "secondary-6",
        "secondary-8",
        "neutral-5",
        "neutral-7",
      ],
    },
    label: { control: "text" },
    value: { control: "text" },
  },
  args: {
    label: "Flood zone",
    variant: "legend",
    marker: "dot",
    tone: "info",
  },
  decorators: [
    (Story) => (
      <div className="bg-surface-base p-(--space-4)">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof KeyInfo>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The default: a `legend` key with a `dot` marker. */
export const Primary: Story = {};

/**
 * Every tone, including `caution`. The label says what each colour means, so
 * the marker is hidden from screen readers.
 */
export const Tones: Story = {
  render: () => (
    <KeyInfoList label="Tones">
      <KeyInfo label="Neutral" tone="neutral" />
      <KeyInfo label="Info" tone="info" />
      <KeyInfo label="Success" tone="success" />
      <KeyInfo label="Caution" tone="caution" />
      <KeyInfo label="Danger" tone="danger" />
    </KeyInfoList>
  ),
};

/**
 * A map legend in a `KeyInfoList`, using palette colours for series that have
 * no meaning beyond being different. Each has a different marker as well, so
 * the legend still works in greyscale.
 */
export const MapLegend: Story = {
  render: () => (
    <KeyInfoList label="Land use" orientation="vertical">
      <KeyInfo label="Residential" color="primary-8" marker="square" />
      <KeyInfo label="Commercial" color="primary-6" marker="dot" />
      <KeyInfo label="Parks" color="secondary-8" marker="ring" />
      <KeyInfo label="Farmland" color="secondary-6" marker="square" />
      <KeyInfo label="Rail" color="neutral-7" marker="line" />
      <KeyInfo label="Unclassified" color="neutral-5" marker="dot" />
    </KeyInfoList>
  ),
};

/** `variant="metric"`: a label with a figure under it. */
export const Metrics: Story = {
  render: () => (
    <KeyInfoList label="This week" className="gap-x-(--space-7)">
      <KeyInfo variant="metric" label="Open tickets" value="128" tone="info" />
      <KeyInfo variant="metric" label="Resolved" value="342" tone="success" />
      <KeyInfo variant="metric" label="Overdue" value="9" tone="danger" />
    </KeyInfoList>
  ),
};

/**
 * `variant="presence"`: a status beside a name. It states the status where it
 * is shown and is not announced when it changes.
 */
export const Presence: Story = {
  render: () => (
    <ul className="m-0 flex list-none flex-col gap-(--space-2) p-0 text-body-md text-foreground">
      <li className="flex items-center gap-(--space-3)">
        Ada Lovelace{" "}
        <KeyInfo variant="presence" label="Online" tone="success" />
      </li>
      <li className="flex items-center gap-(--space-3)">
        Grace Hopper{" "}
        <KeyInfo variant="presence" label="Away" tone="caution" marker="ring" />
      </li>
      <li className="flex items-center gap-(--space-3)">
        Alan Turing{" "}
        <KeyInfo
          variant="presence"
          label="Offline"
          tone="neutral"
          marker="ring"
        />
      </li>
    </ul>
  ),
};
