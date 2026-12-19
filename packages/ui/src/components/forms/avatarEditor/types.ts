import type { AvatarVariants } from "../../content/avatar/styles";

/**
 * Every piece of text `AvatarEditor` shows or announces. Pass any of them to
 * translate or reword it; the rest keep their defaults.
 *
 * @public
 */
interface IAvatarEditorMessages {
  /** The trigger's accessible name. Default: "Change picture for `name`". */
  readonly trigger?: string;
  /** Menu item that opens the file picker with no picture yet. Default: "Upload photo". */
  readonly upload?: string;
  /** The same item when there is a picture. Default: "Replace photo". */
  readonly replace?: string;
  /** Menu item that removes the picture. Default: "Remove photo". */
  readonly remove?: string;
  /** The crop dialog's heading. Default: "Crop your photo". */
  readonly cropTitle?: string;
  /** Instructions under the heading. */
  readonly cropHint?: string;
  /** The crop area's accessible name. Default: "Photo position". */
  readonly position?: string;
  /** The zoom slider's label. Default: "Zoom". */
  readonly zoom?: string;
  /** Zoom out button. Default: "Zoom out". */
  readonly zoomOut?: string;
  /** Zoom in button. Default: "Zoom in". */
  readonly zoomIn?: string;
  /** Save button. Default: "Save". */
  readonly save?: string;
  /** Cancel button. Default: "Cancel". */
  readonly cancel?: string;
  /** Announced after a save. Default: "Picture updated". */
  readonly updated?: string;
  /** Announced after a removal. Default: "Picture removed". */
  readonly removed?: string;
  /** Shown when the file's type is not in `accept`. */
  readonly typeError?: string;
  /** Shown when the file is larger than `maxSize`; receives the formatted limit. */
  readonly sizeError?: (limit: string) => string;
  /** Shown when the file cannot be read as an image. */
  readonly readError?: string;
}

/**
 * The props of `AvatarEditor`.
 *
 * @public
 */
interface IAvatarEditorProps {
  /**
   * Whose picture it is. Required: it gives the initials when there is no
   * picture, and it names the trigger ("Change picture for Ada Lovelace").
   */
  readonly name: string;

  /**
   * The picture's URL, controlled. `null` is no picture. Pass it with
   * `onImageChange`, upload the file you receive, and set `src` to the
   * uploaded URL. Leave it `undefined` for an uncontrolled editor.
   */
  readonly src?: string | null;

  /**
   * The starting picture of an uncontrolled editor. After a save it shows
   * the cropped picture itself, from an object URL.
   *
   * @default null
   */
  readonly defaultSrc?: string | null;

  /**
   * Called with the cropped picture as a square `File` after Save, or with
   * `null` after Remove. Called in both modes; uploading it is the app's job.
   */
  readonly onImageChange?: (file: File | null) => void;

  /**
   * The file types offered in the picker and checked when a file is chosen,
   * in the HTML `accept` format.
   *
   * @default image/png,image/jpeg,image/webp,image/gif
   */
  readonly accept?: string;

  /**
   * The largest file accepted, in bytes, checked before cropping.
   *
   * @default 10485760 (10 MB)
   */
  readonly maxSize?: number;

  /**
   * The width and height of the saved picture, in pixels.
   *
   * @default 512
   */
  readonly outputSize?: number;

  /**
   * The saved picture's format, passed to `canvas.toBlob`.
   *
   * @default image/png
   */
  readonly outputType?: "image/png" | "image/jpeg" | "image/webp";

  /**
   * Shows the Remove item when there is a picture.
   *
   * @default true
   */
  readonly allowRemove?: boolean;

  /**
   * The avatar's size: 40px (`sm`), 56px (`md`) or 72px (`lg`).
   *
   * @default lg
   */
  readonly size?: AvatarVariants["size"];

  /**
   * The avatar's shape, and the shape of the crop window.
   *
   * @default round
   */
  readonly shape?: AvatarVariants["shape"];

  /** Disables the trigger. */
  readonly disabled?: boolean;

  /** Text overrides, for translation or wording. */
  readonly messages?: IAvatarEditorMessages;

  /** Class for the wrapper. */
  readonly className?: string;
}

export type { IAvatarEditorMessages, IAvatarEditorProps };
