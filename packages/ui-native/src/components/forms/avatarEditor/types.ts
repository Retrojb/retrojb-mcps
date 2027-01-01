import type {
  AvatarEditorVariants,
  AvatarVariants,
  IAvatarEditorWords,
} from "@retrojb/ui-core";

import type { INativePickedFile } from "../fileUpload/types";

/**
 * Props of the native `AvatarEditor`.
 *
 * @public
 */
interface INativeAvatarEditorProps {
  /** The person's name. It names the button and gives the initials. */
  readonly name: string;
  /** The picture's URI. Give it to control the editor. */
  readonly src?: string | null;
  /** The picture at the start, when uncontrolled. */
  readonly defaultSrc?: string | null;
  /**
   * Called with the picked and cropped image, or `null` after a removal. The
   * app uploads it.
   */
  readonly onImageChange?: (file: INativePickedFile | null) => void;
  /**
   * Accepted image types, checked after the pick.
   *
   * @default image/png,image/jpeg,image/webp,image/gif
   */
  readonly accept?: string;
  /**
   * The largest file, in bytes. Checked when the system reports a size.
   *
   * @default 10485760
   */
  readonly maxSize?: number;
  /** Adds a remove entry to the menu once there is a picture. */
  readonly allowRemove?: boolean;
  /** Avatar size. */
  readonly size?: AvatarVariants["size"];
  /** Avatar shape. Also the crop shape on Android. */
  readonly shape?: AvatarEditorVariants["shape"];
  /** Stops the menu from opening. */
  readonly disabled?: boolean;
  /** Replaces any of the default words. */
  readonly messages?: Partial<IAvatarEditorWords> & {
    readonly trigger?: string;
  };
  /** Classes added to the wrapper, merged after the recipe's. */
  readonly className?: string;
}

export type { INativeAvatarEditorProps };
