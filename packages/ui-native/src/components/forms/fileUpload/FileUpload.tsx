import {
  fieldStyles,
  fileUploadStyles,
  fileUploadWords,
  formatBytes,
  validateFiles,
  type IFileRejection,
} from "@retrojb/ui-core";
import { type ReactElement, type ReactNode, useState } from "react";
import { Text, View } from "react-native";

import { useControlled } from "../../../hooks/useControlled";
import { useAnnounce } from "../../alerts/useAnnounce";
import { ProgressBar } from "../../alerts/progressBar";
import { Button } from "../../actions/Button";
import { FormText, present } from "../Text";
import { pickFiles } from "./pick";
import type { INativeFileUploadProps, INativePickedFile } from "./types";

const NO_FILES: readonly INativePickedFile[] = [];

const rejectionText = (
  rejections: readonly IFileRejection<INativePickedFile>[],
  words: ReturnType<typeof fileUploadWords>,
  maxSize: number | undefined,
  maxFiles: number | undefined,
): string[] =>
  rejections.map(({ file, reason }) =>
    reason === "type"
      ? words.type(file.name)
      : reason === "size"
        ? words.size(file.name, formatBytes(maxSize ?? 0))
        : words.count(file.name, maxFiles ?? 0),
  );

/**
 * A labelled file picker that hands the chosen files to the app, as a button
 * in a dashed frame or on its own. The native counterpart of the web
 * `FileUpload`: the system file browser or photo library opens when the button
 * is pressed, `accept`, `maxSize` and `maxFiles` are checked by the same code,
 * and the app does the upload. There is no drag and drop on a phone.
 *
 * @public
 */
const FileUpload = ({
  label,
  description,
  error,
  variant = "dropzone",
  source = "files",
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
  disabled = false,
  required,
  className,
  rootClassName,
  ...props
}: INativeFileUploadProps): ReactElement => {
  const words = { ...fileUploadWords(multiple), ...messages };
  const slots = fileUploadStyles({ variant });
  const field = fieldStyles();
  const [list, setList] = useControlled<readonly INativePickedFile[]>(
    files,
    defaultFiles,
    onFilesChange === undefined
      ? undefined
      : (next) => onFilesChange([...next]),
  );
  const [rejections, setRejections] = useState<
    IFileRejection<INativePickedFile>[]
  >([]);
  const [opening, setOpening] = useState(false);

  const texts = rejectionText(rejections, words, maxSize, maxFiles);
  const shownError: ReactNode = present(error)
    ? error
    : texts.length > 0
      ? texts.join(" ")
      : null;
  useAnnounce(
    "polite",
    typeof shownError === "string" ? shownError : undefined,
  );

  const addFiles = (incoming: readonly INativePickedFile[]): void => {
    if (disabled || incoming.length === 0) return;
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

  const open = (): void => {
    if (disabled || opening) return;
    setOpening(true);
    void pickFiles({ source, accept, multiple, maxFiles })
      .then(addFiles)
      .catch(() => {
        setRejections([]);
      })
      .finally(() => {
        setOpening(false);
      });
  };

  const removeFile = (index: number): void => {
    setList(list.filter((_, i) => i !== index));
    setRejections([]);
  };

  const button = (
    <Button
      intent="secondary"
      disabled={disabled || opening}
      accessibilityHint={
        typeof description === "string" ? description : undefined
      }
      onPress={open}
    >
      {words.button}
    </Button>
  );

  return (
    <View className={field.root({ class: rootClassName })} {...props}>
      <FormText
        node={
          typeof label === "string" && required === true ? `${label} *` : label
        }
        className={field.label()}
      />
      <View
        className={
          variant === "dropzone"
            ? slots.dropzone({
                class: ["items-center", disabled && "opacity-60", className],
              })
            : slots.input({ class: ["self-start", className] })
        }
      >
        {button}
      </View>
      <FormText node={description} className={field.description()} />
      <FormText node={shownError} className={field.error()} role="alert" />
      {list.length > 0 ? (
        <View className={slots.list()}>
          {list.map((file, index) => {
            const status = fileStatus?.(file);
            return (
              <View
                key={`${String(index)}-${file.uri}`}
                className={slots.file()}
              >
                <View className={slots.fileText()}>
                  <Text numberOfLines={1} className={slots.fileName()}>
                    {file.name}
                  </Text>
                  <Text className={slots.fileMeta()}>
                    {file.size > 0 ? formatBytes(file.size) : file.type}
                  </Text>
                  {status?.progress === undefined ? null : (
                    <ProgressBar
                      label={file.name}
                      labelHidden
                      size="sm"
                      value={status.progress}
                    />
                  )}
                  <FormText
                    node={status?.error}
                    className={slots.fileError()}
                  />
                </View>
                <Button
                  intent="ghost"
                  size="sm"
                  accessibilityLabel={words.remove(file.name)}
                  disabled={disabled}
                  onPress={() => removeFile(index)}
                >
                  {"\u00d7"}
                </Button>
              </View>
            );
          })}
        </View>
      ) : null}
    </View>
  );
};

export { FileUpload };
