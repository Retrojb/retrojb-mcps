import { useState } from "react";

import { FileUpload, FileUrlInput, type IFileStatus } from "@retrojb/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

const MB = 1024 * 1024;

const meta = {
  title: "Forms/FileUpload",
  component: FileUpload,
  subcomponents: { FileUrlInput },
  parameters: {
    layout: "padded",
  },
  // No `autodocs` tag: the docs page is `FileUpload.mdx`.
  argTypes: {
    variant: { control: "inline-radio", options: ["dropzone", "button"] },
    multiple: { control: "boolean" },
    accept: { control: "text" },
    maxSize: { control: "number" },
    maxFiles: { control: "number" },
    disabled: { control: "boolean" },
    files: { table: { disable: true } },
    onFilesChange: { table: { disable: true } },
    onReject: { table: { disable: true } },
    fileStatus: { table: { disable: true } },
  },
  args: {
    label: "Attachments",
    description: "PNG, JPG or PDF, up to 5 MB each.",
    variant: "dropzone",
    multiple: true,
    accept: ".png,.jpg,.jpeg,.pdf",
    maxSize: 5 * MB,
    maxFiles: 4,
    onFilesChange: fn(),
    onReject: fn(),
  },
  decorators: [
    (Story) => (
      <div className="max-w-[32rem]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FileUpload>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The default: `variant="dropzone"`. Drop files on the dashed area, or use
 * the button, which works from the keyboard. Files that fail `accept`,
 * `maxSize` or `maxFiles` are listed in the error and announced. The
 * component only selects files; `onFilesChange` is where an app uploads them.
 */
export const Primary: Story = {};

/** `variant="button"`: the button alone, for a tight layout. */
export const ButtonOnly: Story = {
  args: {
    variant: "button",
    multiple: false,
    label: "Profile photo",
    description: "PNG or JPG.",
    accept: ".png,.jpg,.jpeg",
  },
};

/**
 * Uploading is the app's job. This story fakes one: each added file climbs to
 * 100%, and files over 2 MB fail, reported back through `fileStatus`.
 */
export const WithUploadProgress: Story = {
  render: (args) => <ProgressDemo {...args} />,
};

/**
 * `FileUrlInput`, for a file that is already online. It checks that the link
 * is a full `http` or `https` URL ending in an accepted extension, then hands
 * it to the app and clears. Press Enter or Add.
 */
export const FromUrl: Story = {
  render: () => <UrlDemo />,
};

/** An app error for the whole field, and the disabled state. */
export const ErrorAndDisabled: Story = {
  render: (args) => (
    <div className="flex flex-col gap-(--space-6)">
      <FileUpload
        {...args}
        error="The upload service is unavailable. Try again in a minute."
      />
      <FileUpload {...args} label="Signed contract" disabled />
    </div>
  ),
};

const ProgressDemo = (
  args: React.ComponentProps<typeof FileUpload>,
): React.ReactElement => {
  const [status, setStatus] = useState(new Map<File, IFileStatus>());

  const upload = (files: File[]): void => {
    for (const file of files) {
      if (status.has(file)) continue;
      let progress = 0;
      const timer = window.setInterval(() => {
        progress += 20;
        setStatus((prev) => {
          const next = new Map(prev);
          if (file.size > 2 * MB && progress >= 60) {
            next.set(file, {
              error:
                "Upload failed: files over 2 MB are rejected by this demo.",
            });
            window.clearInterval(timer);
          } else {
            next.set(file, { progress: Math.min(progress, 100) });
            if (progress >= 100) window.clearInterval(timer);
          }
          return next;
        });
      }, 400);
    }
  };

  return (
    <FileUpload
      {...args}
      onFilesChange={upload}
      fileStatus={(file) => status.get(file)}
    />
  );
};

const UrlDemo = (): React.ReactElement => {
  const [urls, setUrls] = useState<string[]>([]);
  return (
    <div className="flex flex-col gap-(--space-3)">
      <FileUrlInput
        label="Image link"
        description="A link to a PNG or JPG."
        accept=".png,.jpg,.jpeg"
        onAddUrl={(url) => setUrls((prev) => [...prev, url])}
      />
      {urls.length > 0 ? (
        <ul className="m-0 ps-(--space-5) text-body-sm text-foreground">
          {urls.map((url) => (
            <li key={url} className="break-all">
              {url}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
};
