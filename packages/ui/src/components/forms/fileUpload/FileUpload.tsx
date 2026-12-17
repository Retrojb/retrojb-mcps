"use client";

import { Upload, X } from "lucide-react";
import {
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
  type ReactElement,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import { useControllableState } from "../../../hooks/useControllableState";
import { useFieldIds } from "../../../hooks/useFieldIds";
import { Button } from "../../actions/Button";
import { ProgressBar } from "../../alerts/progressBar";
import { Input } from "../Input";
import { fieldStyles } from "../Field/styles";
import { fileUploadStyles } from "./styles";
import type {
  IFileUploadMessages,
  IFileUploadProps,
  IFileUrlInputProps,
} from "./types";
import {
  formatBytes,
  type FileUrlRejectionReason,
  type IFileRejection,
  validateFiles,
  validateFileUrl,
} from "./validation";

const NO_FILES: readonly File[] = [];

const defaultMessages = (multiple: boolean): Required<IFileUploadMessages> => ({
  button: multiple ? "Choose files" : "Choose file",
  drop: multiple ? "or drag them here" : "or drag it here",
  remove: (name) => `Remove ${name}`,
  type: (name) => `${name} is not an accepted file type.`,
  size: (name, max) => `${name} is larger than ${max}.`,
  count: (name, max) =>
    `${name} was not added: the limit is ${String(max)} files.`,
});

/** A stable key for a file within one list. */
const fileKey = (file: File, index: number): string =>
  `${String(index)}-${file.name}-${String(file.size)}-${String(file.lastModified)}`;

/**
 * A labelled file picker that hands the chosen files to the app, as a button
 * or as a drop zone that also accepts dragged files. It checks `accept`,
 * `maxSize` and `maxFiles` and reports what it turns away; the app does the
 * upload.
 *
 * @remarks
 * ### Why the component does not upload
 *
 * Where files go, how they are signed and how a failure is retried are the
 * app's decisions, and they differ between apps. The component selects and
 * checks files, lists them, and calls `onFilesChange`. The app uploads from
 * there and reports progress and errors back through `fileStatus`. The
 * hidden native input is kept in step with the list, so a plain form
 * submission still posts the files.
 *
 * ### Why there is always a button
 *
 * Dragging is a pointer gesture. The drop zone is only a bigger target around
 * a real `Button`, which opens the browser's file picker from the keyboard,
 * a switch or a screen reader (2.1.1, 2.5.7).
 *
 * ### Why the checks run here as well as in the picker
 *
 * `accept` filters the browser's picker, but a dropped file skips it, and the
 * picker can be told to show all files. So every file is checked here. The
 * checks are a convenience, not a security boundary: check again on the
 * server.
 *
 * ### When to use `FileUrlInput` instead
 *
 * When the file is already online and the user has its link. Both can sit in
 * one form.
 *
 * @example
 * ```tsx
 * <FileUpload
 *   label="Attachments"
 *   description="PNG or PDF, up to 5 MB each."
 *   multiple
 *   accept=".png,.pdf"
 *   maxSize={5 * 1024 * 1024}
 *   onFilesChange={upload}
 *   fileStatus={(file) => progress.get(file)}
 * />
 * ```
 *
 * @a11y Renders a `<label>`, a visually hidden native `<input type="file">`
 * and a `Button` that opens it. The button is named by the label and its own
 * text through `aria-labelledby`, and described by the description and
 * errors. Turned-away files are listed in the error text, which is a polite
 * live region, so a rejection is announced (4.1.3). Each selected file has a
 * remove button named "Remove" and the file name; after removing, focus
 * returns to the choose button. A file's upload progress is a `ProgressBar`
 * named by the file name. The drop zone's dashed edge turns solid accent
 * while a file is over it, so the state is shape and colour. Focus is a 2px
 * outline at a 2px offset. WCAG 1.3.1, 1.4.1, 1.4.3, 1.4.10, 1.4.11, 2.1.1,
 * 2.4.3, 2.4.7, 2.5.7, 2.5.8, 3.3.1, 3.3.2, 4.1.2, 4.1.3.
 *
 * @see packages/ui/src/components/forms/fileUpload/FileUploadSpec.yaml
 * @see apps/retrojb-storybook/src/stories/forms/FileUpload.stories.tsx
 * @see apps/retrojb-storybook/src/stories/forms/FileUpload.mdx
 * @see apps/retrojb-storybook/src/stories/forms/accessibilityDocs/FileUploadAccessibility.mdx
 * @see packages/ui/src/components/forms/Input/InputSpec.yaml
 *
 * @public
 */
const FileUpload = ({
  label,
  description,
  error,
  variant = "dropzone",
  files,
  defaultFiles = NO_FILES,
  onFilesChange,
  onReject,
  accept,
  multiple = false,
  maxSize,
  maxFiles,
  fileStatus,
  messages,
  disabled,
  required,
  id,
  name,
  className,
  rootClassName,
  ...props
}: IFileUploadProps): ReactElement => {
  const words = { ...defaultMessages(multiple), ...messages };
  const slots = fileUploadStyles({ variant });
  const field = fieldStyles();

  const [list, setList] = useControllableState<readonly File[]>({
    value: files,
    defaultValue: defaultFiles,
    onChange:
      onFilesChange === undefined
        ? undefined
        : (next) => onFilesChange([...next]),
  });
  const [rejections, setRejections] = useState<IFileRejection[]>([]);
  const [dragging, setDragging] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const rejectionText = rejections.map(({ file, reason }) =>
    reason === "type"
      ? words.type(file.name)
      : reason === "size"
        ? words.size(file.name, formatBytes(maxSize ?? 0))
        : words.count(file.name, maxFiles ?? 0),
  );
  const shownError: ReactNode =
    error != null && error !== false
      ? error
      : rejectionText.length > 0
        ? rejectionText.join(" ")
        : null;

  const ids = useFieldIds({ id, description, error: shownError });
  const labelId = `${ids.baseId}-label`;
  const buttonId = `${ids.baseId}-button`;
  const hintId = `${ids.baseId}-hint`;

  /*
   * Keep the native input's `files` in step with the list, so a form that
   * posts natively sends what is shown. `DataTransfer` is the only way to
   * build a `FileList`; it is missing in some test environments, where the
   * input is simply left as it is.
   */
  useEffect(() => {
    const input = inputRef.current;
    if (input === null || typeof DataTransfer === "undefined") return;
    try {
      const transfer = new DataTransfer();
      for (const file of list) transfer.items.add(file);
      input.files = transfer.files;
    } catch {
      // Leave the input alone where the platform refuses.
    }
  }, [list]);

  const addFiles = (incoming: readonly File[]): void => {
    if (disabled === true || incoming.length === 0) return;
    const pool = multiple ? incoming : incoming.slice(0, 1);
    const { accepted, rejected } = validateFiles(pool, {
      accept,
      maxSize,
      maxFiles: multiple ? maxFiles : 1,
      alreadySelected: multiple ? list.length : 0,
    });
    setRejections(rejected);
    if (rejected.length > 0) onReject?.(rejected);
    if (accepted.length > 0) {
      setList(multiple ? [...list, ...accepted] : accepted);
    }
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    addFiles(Array.from(event.target.files ?? []));
  };

  const removeFile = (index: number): void => {
    setList(list.filter((_, i) => i !== index));
    setRejections([]);
    // The removed row's button is gone, so focus would fall to the page.
    buttonRef.current?.focus();
  };

  const hasFiles = (event: DragEvent<HTMLElement>): boolean =>
    Array.from(event.dataTransfer.types).includes("Files");

  const dropHandlers =
    variant === "dropzone"
      ? {
          onDragEnter: (event: DragEvent<HTMLDivElement>): void => {
            if (!hasFiles(event) || disabled === true) return;
            event.preventDefault();
            setDragging(true);
          },
          onDragOver: (event: DragEvent<HTMLDivElement>): void => {
            if (!hasFiles(event) || disabled === true) return;
            event.preventDefault();
            event.dataTransfer.dropEffect = "copy";
          },
          onDragLeave: (event: DragEvent<HTMLDivElement>): void => {
            // Ignore leaving into a child of the zone.
            if (
              event.relatedTarget instanceof Node &&
              event.currentTarget.contains(event.relatedTarget)
            ) {
              return;
            }
            setDragging(false);
          },
          onDrop: (event: DragEvent<HTMLDivElement>): void => {
            if (disabled === true) return;
            event.preventDefault();
            setDragging(false);
            addFiles(Array.from(event.dataTransfer.files));
          },
        }
      : {};

  const button = (
    <Button
      ref={buttonRef}
      id={buttonId}
      intent="secondary"
      startIcon={Upload}
      text={words.button}
      disabled={disabled}
      aria-labelledby={`${labelId} ${buttonId}`}
      aria-describedby={ids.describedBy}
      onClick={() => inputRef.current?.click()}
    />
  );

  return (
    <div className={field.root({ class: rootClassName })}>
      <label id={labelId} htmlFor={ids.controlId} className={field.label()}>
        {label}
        {required === true ? <span aria-hidden="true"> *</span> : null}
      </label>

      <input
        {...props}
        ref={inputRef}
        id={ids.controlId}
        type="file"
        name={name}
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        required={required === true && list.length === 0}
        // The visible button is the control people reach; the input is what
        // the label names and what the form submits.
        tabIndex={-1}
        aria-describedby={ids.describedBy}
        aria-invalid={ids.hasError || undefined}
        onChange={(event) => {
          handleChange(event);
          // Clear it so picking the same file again still fires a change. The
          // effect above restores the list.
          event.target.value = "";
        }}
        className={slots.input({ class: className })}
      />

      {variant === "dropzone" ? (
        <div
          {...dropHandlers}
          data-dragging={dragging}
          data-disabled={disabled === true}
          className={slots.dropzone()}
        >
          {button}
          <p id={hintId} className={slots.hint()}>
            {words.drop}
          </p>
        </div>
      ) : (
        <div>{button}</div>
      )}

      {ids.hasDescription ? (
        <p id={ids.descriptionId} className={field.description()}>
          {description}
        </p>
      ) : null}

      {/* Always rendered, so a rejection added later is announced. */}
      <p
        id={ids.errorId}
        aria-live="polite"
        className={field.error()}
        hidden={!ids.hasError}
      >
        {shownError}
      </p>

      {list.length > 0 ? (
        <ul className={slots.list()}>
          {list.map((file, index) => {
            const status = fileStatus?.(file);
            const fileError = status?.error;
            return (
              <li key={fileKey(file, index)} className={slots.file()}>
                <div className={slots.fileText()}>
                  <span className={slots.fileName()}>{file.name}</span>
                  <span className={slots.fileMeta()}>
                    {formatBytes(file.size)}
                  </span>
                  {status?.progress === undefined ? null : (
                    <ProgressBar
                      label={file.name}
                      labelHidden
                      size="sm"
                      value={status.progress}
                    />
                  )}
                  {fileError != null && fileError !== false ? (
                    <span className={slots.fileError()}>{fileError}</span>
                  ) : null}
                </div>
                <Button
                  iconOnly
                  startIcon={X}
                  intent="ghost"
                  size="sm"
                  aria-label={words.remove(file.name)}
                  disabled={disabled}
                  onClick={() => removeFile(index)}
                />
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
};

const DEFAULT_URL_MESSAGES: Record<FileUrlRejectionReason, string> = {
  invalid: "Enter a full link, starting with https://.",
  protocol: "The link must start with https:// or http://.",
  type: "That link is not to an accepted file type.",
};

/**
 * A labelled field for the link to a file that is already online, with an
 * Add button. It checks the URL and its extension, then hands it to the app
 * and clears.
 *
 * @public
 */
const FileUrlInput = ({
  label,
  description,
  error,
  accept,
  onAddUrl,
  onReject,
  addLabel = "Add",
  messages,
  disabled,
  className,
  ...props
}: IFileUrlInputProps): ReactElement => {
  const slots = fileUploadStyles();
  const [value, setValue] = useState("");
  const [reason, setReason] = useState<FileUrlRejectionReason | null>(null);
  const inputId = `${useId()}-url`;

  const text = { ...DEFAULT_URL_MESSAGES, ...messages };
  const shownError: ReactNode =
    error != null && error !== false
      ? error
      : reason === null
        ? null
        : text[reason];

  /*
   * A `<form>`, so Enter in the field adds the URL as a native submit would.
   * Its submit is stopped, so it never navigates or posts the page.
   */
  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (disabled === true) return;
    const url = value.trim();
    const failed = validateFileUrl(url, accept);
    setReason(failed);
    if (failed !== null) {
      onReject?.(url, failed);
      return;
    }
    onAddUrl(url);
    setValue("");
  };

  return (
    <form
      noValidate
      className={slots.urlRow({ class: className })}
      onSubmit={handleSubmit}
      {...props}
    >
      <Input
        id={inputId}
        rootClassName={slots.urlField()}
        type="url"
        inputMode="url"
        autoComplete="url"
        spellCheck={false}
        label={label}
        description={description}
        error={shownError}
        value={value}
        disabled={disabled}
        onValueChange={(next) => {
          setValue(next);
          if (reason !== null) setReason(null);
        }}
      />
      <Button
        type="submit"
        intent="secondary"
        text={addLabel}
        disabled={disabled === true || value.trim().length === 0}
      />
    </form>
  );
};

export { FileUpload, FileUrlInput };
