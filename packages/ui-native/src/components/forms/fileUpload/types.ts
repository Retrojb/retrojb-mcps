import type {
  FileUploadVariants,
  IFileRejection,
  IFileUploadWords,
} from "@retrojb/ui-core";
import type { ReactNode } from "react";
import type { ViewProps } from "react-native";

/**
 * A file the system picker returned. `type` is the MIME type, so the file has
 * the shape the checks in `@retrojb/ui-core` read.
 *
 * @public
 */
interface INativePickedFile {
  /** A local URI the app can read or upload from. */
  readonly uri: string;
  readonly name: string;
  /** The MIME type, or an empty string when the system gave none. */
  readonly type: string;
  /** Size in bytes, or 0 when the system gave none. */
  readonly size: number;
}

/** Where a file comes from. */
type FileUploadSource = "files" | "photos";

/** What an app tells `FileUpload` about one file's upload. */
interface INativeFileStatus {
  readonly progress?: number;
  readonly error?: ReactNode;
}

/**
 * Props of the native `FileUpload`.
 *
 * @public
 */
interface INativeFileUploadProps
  extends Omit<ViewProps, "children" | "className">, FileUploadVariants {
  /** The visible label, and the button's accessible name with its text. */
  readonly label: ReactNode;
  /** Help text under the picker. */
  readonly description?: ReactNode;
  /** The error. It wins over the rejection messages. */
  readonly error?: ReactNode;
  /**
   * `dropzone` frames the button in a dashed box with a hint. There is
   * nothing to drop on a phone, so it is a framing only.
   *
   * @default dropzone
   */
  readonly variant?: FileUploadVariants["variant"];
  /**
   * Where the files come from: the system file browser, or the photo library.
   *
   * @default files
   */
  readonly source?: FileUploadSource;
  /** The chosen files. Give it to control the component. */
  readonly files?: readonly INativePickedFile[];
  /** The chosen files at the start, when uncontrolled. */
  readonly defaultFiles?: readonly INativePickedFile[];
  /** Called with the whole list after a file is added or removed. */
  readonly onFilesChange?: (files: INativePickedFile[]) => void;
  /** Called with the files that were turned away and why. */
  readonly onReject?: (rejections: IFileRejection<INativePickedFile>[]) => void;
  /**
   * Accepted types, as for the web: MIME types, `type/*` and `.ext`. MIME types
   * narrow the system picker, and everything is checked again after the pick.
   */
  readonly accept?: string;
  /** Lets more than one file be chosen. */
  readonly multiple?: boolean;
  /** The largest file, in bytes. */
  readonly maxSize?: number;
  /** The most files, when `multiple`. */
  readonly maxFiles?: number;
  /** Progress and errors to draw under a file. */
  readonly fileStatus?: (
    file: INativePickedFile,
  ) => INativeFileStatus | undefined;
  /** Replaces any of the default words. */
  readonly messages?: Partial<IFileUploadWords>;
  /** Stops the picker and the remove buttons. */
  readonly disabled?: boolean;
  /** Adds an asterisk to the label. */
  readonly required?: boolean;
  /** Classes added to the picker box. */
  readonly className?: string;
  /** Classes added to the wrapper. */
  readonly rootClassName?: string;
}

export type {
  FileUploadSource,
  INativeFileStatus,
  INativeFileUploadProps,
  INativePickedFile,
};
