import type { ComponentPropsWithRef, ReactNode } from "react";

import type { FileUploadVariants } from "./styles";
import type { FileUrlRejectionReason, IFileRejection } from "./validation";

/**
 * What the app reports about one file while it uploads it.
 *
 * @public
 */
interface IFileStatus {
  /** Upload progress from 0 to 100. Shows a progress bar under the file. */
  readonly progress?: number;
  /** An error for this file, shown under it in the danger colour. */
  readonly error?: ReactNode;
}

/**
 * The words `FileUpload` shows, so they can be translated.
 *
 * @public
 */
interface IFileUploadMessages {
  /** The button text. @default Choose files, or Choose file when single */
  readonly button?: string;
  /** The drop zone's hint. @default or drag them here */
  readonly drop?: string;
  /** The accessible name of a file's remove button, given the file name. */
  readonly remove?: (name: string) => string;
  /** The error for a file whose type is not in `accept`. */
  readonly type?: (name: string) => string;
  /** The error for a file larger than `maxSize`. */
  readonly size?: (name: string, max: string) => string;
  /** The error for a file past `maxFiles`. */
  readonly count?: (name: string, max: number) => string;
}

/**
 * The props of `FileUpload`: a labelled file picker, with an optional drop
 * zone, that hands the chosen files to the app.
 *
 * @public
 */
interface IFileUploadProps
  extends
    Omit<
      ComponentPropsWithRef<"input">,
      "type" | "value" | "defaultValue" | "onChange" | "size" | "children"
    >,
    FileUploadVariants {
  /**
   * The visible label. Required: it names the hidden file input and the
   * group of controls (4.1.2, 3.3.2).
   */
  readonly label: ReactNode;

  /** Helper text, such as the allowed types and size. */
  readonly description?: ReactNode;

  /**
   * An error from the app, such as a failed upload of the whole set. Files
   * rejected by `accept`, `maxSize` or `maxFiles` are reported on their own.
   */
  readonly error?: ReactNode;

  /**
   * `dropzone` puts the button in a dashed region that also accepts dropped
   * files. `button` is the button alone.
   *
   * @default dropzone
   */
  readonly variant?: FileUploadVariants["variant"];

  /**
   * The selected files. Controlled: pass it with `onFilesChange`. Leave it
   * `undefined` to let the component keep the list.
   */
  readonly files?: readonly File[];

  /** The files selected on mount, while uncontrolled. @default [] */
  readonly defaultFiles?: readonly File[];

  /**
   * Called with the whole list whenever files are added or removed. Files
   * that fail a check are not in it. Upload them from here; the component
   * does not send anything.
   */
  readonly onFilesChange?: (files: File[]) => void;

  /** Called with the files a pick or drop turned away, and why. */
  readonly onReject?: (rejections: IFileRejection[]) => void;

  /** The largest file accepted, in bytes. */
  readonly maxSize?: number;

  /** The most files the list holds. Only applies with `multiple`. */
  readonly maxFiles?: number;

  /**
   * Upload state for a file, from the app: progress and an error. Called for
   * each file in the list.
   */
  readonly fileStatus?: (file: File) => IFileStatus | undefined;

  /** The words the component shows. */
  readonly messages?: IFileUploadMessages;

  /** Wrapper class. `className` goes to the hidden input. */
  readonly rootClassName?: string;
}

/**
 * The props of `FileUrlInput`: a field for the link to a file, checked and
 * handed to the app when the user adds it.
 *
 * @public
 */
interface IFileUrlInputProps extends Omit<
  ComponentPropsWithRef<"form">,
  "onSubmit" | "children"
> {
  /** The visible label. Required: it names the field (4.1.2, 3.3.2). */
  readonly label: ReactNode;

  /** Helper text, such as the allowed types. */
  readonly description?: ReactNode;

  /** An error from the app, such as a URL that did not download. */
  readonly error?: ReactNode;

  /**
   * File extensions the URL must end in, as in the `accept` attribute
   * (`.png,.jpg`). MIME entries are ignored, because a URL has none; check
   * the response in the app.
   */
  readonly accept?: string;

  /**
   * Called with the URL when the user adds one that passes the checks. The
   * field then clears. Fetch it from here.
   */
  readonly onAddUrl: (url: string) => void;

  /** Called when a URL fails a check, with the reason. */
  readonly onReject?: (url: string, reason: FileUrlRejectionReason) => void;

  /** The Add button's text. @default Add */
  readonly addLabel?: string;

  /** The error text for each reason a URL is turned away. */
  readonly messages?: Partial<Record<FileUrlRejectionReason, string>>;

  /** Disables the field and the button. */
  readonly disabled?: boolean;
}

export type {
  IFileStatus,
  IFileUploadMessages,
  IFileUploadProps,
  IFileUrlInputProps,
};
