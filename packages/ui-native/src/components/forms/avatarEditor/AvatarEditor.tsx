import {
  AVATAR_EDITOR_ACCEPT,
  AVATAR_EDITOR_MAX_SIZE,
  AVATAR_EDITOR_WORDS,
  avatarEditorStyles,
  formatBytes,
  validateFiles,
} from "@retrojb/ui-core";
import { type ReactElement, useState } from "react";
import { Text, View } from "react-native";

import { useControlled } from "../../../hooks/useControlled";
import { useAnnounce } from "../../alerts/useAnnounce";
import { Menu } from "../../actions/dropdownMenu/Menu";
import { Avatar } from "../../content/avatar";
import { mimeFromName, nameFromUri } from "../fileUpload/pick";
import type { INativePickedFile } from "../fileUpload/types";
import type { INativeAvatarEditorProps } from "./types";

const PICK = "pick";
const REMOVE = "remove";

/**
 * An avatar that opens a menu to upload, replace or remove a photo. The native
 * counterpart of the web `AvatarEditor`: the photo library opens through
 * `expo-image-picker`, and the system's own crop screen replaces the web's crop
 * and zoom dialog. The app receives the cropped image and uploads it.
 *
 * @public
 */
const AvatarEditor = ({
  name,
  src: srcProp,
  defaultSrc = null,
  onImageChange,
  accept = AVATAR_EDITOR_ACCEPT,
  maxSize = AVATAR_EDITOR_MAX_SIZE,
  allowRemove = true,
  size = "lg",
  shape,
  disabled = false,
  messages: messagesProp,
  className,
}: INativeAvatarEditorProps): ReactElement => {
  const messages = {
    ...AVATAR_EDITOR_WORDS,
    trigger: `Change picture for ${name}`,
    ...messagesProp,
  };
  const slots = avatarEditorStyles({ shape });
  const [src, setSrc] = useControlled<string | null>(srcProp, defaultSrc);
  const controlled = srcProp !== undefined;
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  useAnnounce("polite", status === "" ? undefined : status);
  const hasPicture = src !== null && src !== "";

  const pick = async (): Promise<void> => {
    let file: INativePickedFile;
    try {
      const ImagePicker = await import("expo-image-picker");
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 1,
        ...(shape === "square" ? {} : { shape: "oval" as const }),
      });
      const asset = result.canceled ? undefined : result.assets[0];
      if (asset === undefined) return;
      const fileName = asset.fileName ?? nameFromUri(asset.uri);
      file = {
        uri: asset.uri,
        name: fileName,
        type: asset.mimeType ?? mimeFromName(fileName),
        size: asset.fileSize ?? 0,
      };
    } catch {
      setError(messages.readError);
      return;
    }
    const { rejected } = validateFiles([file], { accept, maxSize });
    const reason = rejected[0]?.reason;
    if (reason !== undefined) {
      setError(
        reason === "size"
          ? messages.sizeError(formatBytes(maxSize))
          : messages.typeError,
      );
      return;
    }
    setError("");
    if (!controlled) setSrc(file.uri);
    onImageChange?.(file);
    setStatus(messages.updated);
  };

  const remove = (): void => {
    setError("");
    if (!controlled) setSrc(null);
    onImageChange?.(null);
    setStatus(messages.removed);
  };

  const face = (
    <View
      accessible
      accessibilityRole="button"
      accessibilityLabel={messages.trigger}
      accessibilityState={{ disabled }}
      className={slots.trigger()}
    >
      <Avatar
        decorative
        name={name}
        {...(hasPicture ? { src } : {})}
        {...(shape === undefined ? {} : { shape })}
        size={size}
      />
      <View className={`${slots.badge()} items-center justify-center`}>
        <Text aria-hidden className="text-label-sm text-foreground">
          {"\u270e"}
        </Text>
      </View>
    </View>
  );

  return (
    <View className={slots.root({ class: className })}>
      {disabled ? (
        <View className="opacity-60">{face}</View>
      ) : (
        <Menu
          actions={[
            {
              id: PICK,
              label: hasPicture ? messages.replace : messages.upload,
            },
            ...(hasPicture && allowRemove
              ? [
                  {
                    id: REMOVE,
                    label: messages.remove,
                    intent: "danger" as const,
                  },
                ]
              : []),
          ]}
          onAction={(id) => {
            if (id === PICK) void pick();
            else if (id === REMOVE) remove();
          }}
        >
          {face}
        </Menu>
      )}
      {error === "" ? null : (
        <Text accessibilityLiveRegion="polite" className={slots.error()}>
          {error}
        </Text>
      )}
    </View>
  );
};

export { AvatarEditor };
