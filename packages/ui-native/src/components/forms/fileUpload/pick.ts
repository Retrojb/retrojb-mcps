import { acceptList } from "@retrojb/ui-core";

import type { FileUploadSource, INativePickedFile } from "./types";

/**
 * Opens the system picker and returns what was chosen. The two Expo packages
 * are imported when a picker opens, not when this package loads, so an app that
 * never opens one does not need them installed.
 */

const IMAGE_TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  gif: "image/gif",
  webp: "image/webp",
  heic: "image/heic",
  heif: "image/heif",
  avif: "image/avif",
};

/** A MIME type from a file name's extension, for an asset that came with none. */
const mimeFromName = (name: string): string => {
  const extension = name.split(".").pop()?.toLowerCase() ?? "";
  return IMAGE_TYPES[extension] ?? "";
};

/** The last path segment of a URI, for an asset that came with no name. */
const nameFromUri = (uri: string): string =>
  decodeURIComponent(uri.split("?")[0]?.split("/").pop() ?? "file");

interface IPickOptions {
  readonly source: FileUploadSource;
  readonly accept?: string | undefined;
  readonly multiple: boolean;
  readonly maxFiles?: number | undefined;
}

const pickFiles = async ({
  source,
  accept,
  multiple,
  maxFiles,
}: IPickOptions): Promise<INativePickedFile[]> => {
  if (source === "photos") {
    const ImagePicker = await import("expo-image-picker");
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsMultipleSelection: multiple,
      selectionLimit: multiple ? (maxFiles ?? 0) : 1,
      quality: 1,
    });
    if (result.canceled) return [];
    return result.assets.map((asset) => {
      const name = asset.fileName ?? nameFromUri(asset.uri);
      return {
        uri: asset.uri,
        name,
        type: asset.mimeType ?? mimeFromName(name),
        size: asset.fileSize ?? 0,
      };
    });
  }

  const DocumentPicker = await import("expo-document-picker");
  // The system filter takes MIME types only; extensions are checked after.
  const mime = acceptList(accept).filter((entry) => !entry.startsWith("."));
  const result = await DocumentPicker.getDocumentAsync({
    type: mime.length > 0 ? mime : "*/*",
    multiple,
    copyToCacheDirectory: true,
  });
  if (result.canceled) return [];
  return result.assets.map((asset) => ({
    uri: asset.uri,
    name: asset.name,
    type: asset.mimeType ?? mimeFromName(asset.name),
    size: asset.size ?? 0,
  }));
};

export { mimeFromName, nameFromUri, pickFiles };
