/*
 * File checks shared by `FileUpload` and `FileUrlInput`. The file checks moved
 * to `@retrojb/ui-core`, so the native `FileUpload` runs the same ones; this
 * module keeps the browser-only URL check and the `File` typing.
 */
import {
  acceptList,
  formatBytes,
  matchesAccept,
  validateFiles as validateFileLikes,
  type FileRejectionReason,
  type IFileRejection as ICoreFileRejection,
} from "@retrojb/ui-core";

/**
 * A file the component did not accept, and why.
 *
 * @public
 */
type IFileRejection = ICoreFileRejection<File>;

/**
 * Splits files into those that pass `accept`, `maxSize` and `maxFiles`, and
 * those that do not. `alreadySelected` counts towards `maxFiles`.
 */
const validateFiles = (
  files: readonly File[],
  options: {
    readonly accept?: string | undefined;
    readonly maxSize?: number | undefined;
    readonly maxFiles?: number | undefined;
    readonly alreadySelected?: number;
  },
): { accepted: File[]; rejected: IFileRejection[] } =>
  validateFileLikes(files, options);

/** Why a pasted URL was turned away. */
type FileUrlRejectionReason = "invalid" | "protocol" | "type";

/**
 * Checks a pasted file URL: it must parse, use `http:` or `https:`, and its
 * path must match `accept` by extension. Returns the reason it fails, or
 * `null` when it passes. MIME entries in `accept` cannot be checked from a URL
 * and are ignored here; the app checks the response.
 */
const validateFileUrl = (
  raw: string,
  accept: string | undefined,
): FileUrlRejectionReason | null => {
  let url: URL;
  try {
    url = new URL(raw.trim());
  } catch {
    return "invalid";
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return "protocol";
  const extensions = acceptList(accept).filter((entry) =>
    entry.startsWith("."),
  );
  if (extensions.length === 0) return null;
  const path = url.pathname.toLowerCase();
  return extensions.some((ext) => path.endsWith(ext)) ? null : "type";
};

export {
  acceptList,
  formatBytes,
  matchesAccept,
  validateFiles,
  validateFileUrl,
};
export type { FileRejectionReason, FileUrlRejectionReason, IFileRejection };
