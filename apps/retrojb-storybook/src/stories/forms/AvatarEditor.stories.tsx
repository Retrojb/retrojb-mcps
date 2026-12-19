import { AvatarEditor } from "@retrojb/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState, type ReactElement } from "react";
import { fn } from "storybook/test";

/*
 * A sample picture as an inline SVG, so the stories need no network: the same
 * gradient and head-and-shoulders shape the Avatar stories use.
 */
const SAMPLE_PICTURE = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#956fb1"/><stop offset="1" stop-color="#219a2f"/></linearGradient></defs><rect width="64" height="64" fill="url(#g)"/><circle cx="32" cy="25" r="11" fill="#fefdff"/><path d="M12 64c2-14 10-20 20-20s18 6 20 20z" fill="#fefdff"/></svg>`,
)}`;

const meta = {
  title: "Forms/AvatarEditor",
  component: AvatarEditor,
  parameters: {
    layout: "centered",
  },
  // No `autodocs` tag: the docs page is `AvatarEditor.mdx`, and Storybook
  // refuses to index both for one stories file.
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    shape: { control: "inline-radio", options: ["round", "square"] },
    outputType: {
      control: "inline-radio",
      options: ["image/png", "image/jpeg", "image/webp"],
    },
    allowRemove: { control: "boolean" },
    disabled: { control: "boolean" },
    onImageChange: { table: { disable: true } },
    messages: { table: { disable: true } },
  },
  args: {
    name: "Ada Lovelace",
    onImageChange: fn(),
  },
} satisfies Meta<typeof AvatarEditor>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Uncontrolled, starting with no picture: `size="lg"` (72px), `shape="round"`.
 * Press the avatar and choose Upload photo. After picking a file, the crop
 * dialog opens: drag the photo, click a point to centre it, or use the arrow
 * keys, and zoom with the slider, the buttons or + and -. Save shows the
 * cropped picture and calls `onImageChange` with it as a 512px PNG `File`.
 */
export const Primary: Story = {};

/**
 * Starting with a picture, from `defaultSrc`. The menu offers Replace photo
 * and Remove photo. Remove calls `onImageChange(null)` and the initials come
 * back.
 */
export const WithPicture: Story = {
  args: { defaultSrc: SAMPLE_PICTURE },
};

/**
 * `shape="square"` for a team or organisation. The crop window is the same
 * shape, so it shows exactly what will be saved.
 */
export const Square: Story = {
  args: { name: "Retro Studio", shape: "square", defaultSrc: SAMPLE_PICTURE },
};

/**
 * `allowRemove={false}`, for an account that must have a picture. The menu
 * offers only Replace photo.
 */
export const RemoveNotAllowed: Story = {
  args: { allowRemove: false, defaultSrc: SAMPLE_PICTURE },
};

const ControlledEditor = (): ReactElement => {
  const [src, setSrc] = useState<string | null>(SAMPLE_PICTURE);
  const [log, setLog] = useState("No change yet.");
  return (
    <div className="flex flex-col items-center gap-(--space-3)">
      <AvatarEditor
        name="Ada Lovelace"
        src={src}
        onImageChange={(file) => {
          if (file === null) {
            setSrc(null);
            setLog("Removed.");
            return;
          }
          // An app would upload `file` here and store the URL it gets back.
          // The story waits half a second to stand in for that.
          setLog(`Uploading ${file.name}, ${String(file.size)} bytes…`);
          window.setTimeout(() => {
            setSrc(URL.createObjectURL(file));
            setLog(`Saved ${file.name} (${file.type}).`);
          }, 500);
        }}
      />
      <p className="m-0 text-body-sm text-foreground-muted">{log}</p>
    </div>
  );
};

/**
 * Controlled with `src` and `onImageChange`. The editor does not show the new
 * picture itself: the app uploads the `File` it receives and sets `src` to
 * the stored URL. Here a half-second delay stands in for the upload, and the
 * avatar changes only when it finishes.
 */
export const Controlled: Story = {
  render: () => <ControlledEditor />,
};

/**
 * `accept` and `maxSize` are checked when a file is chosen. A file of the
 * wrong type, or over the limit, shows an error under the avatar and is not
 * opened. Here only PNG files up to 200 KB are accepted.
 */
export const Restricted: Story = {
  args: { accept: "image/png", maxSize: 200 * 1024 },
};

/**
 * Every string can be replaced with `messages`, here in French. The trigger's
 * name, the menu items, the dialog, the errors and the announcements all
 * follow.
 */
export const Translated: Story = {
  args: {
    defaultSrc: SAMPLE_PICTURE,
    messages: {
      trigger: "Changer la photo de Ada Lovelace",
      upload: "Importer une photo",
      replace: "Remplacer la photo",
      remove: "Supprimer la photo",
      cropTitle: "Recadrer votre photo",
      cropHint:
        "Faites glisser la photo ou utilisez les flèches, puis zoomez. Cliquez sur un point pour le centrer.",
      position: "Position de la photo",
      zoom: "Zoom",
      zoomOut: "Zoom arrière",
      zoomIn: "Zoom avant",
      save: "Enregistrer",
      cancel: "Annuler",
      updated: "Photo mise à jour",
      removed: "Photo supprimée",
    },
  },
};
