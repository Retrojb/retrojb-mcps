/*
 * File checks shared by `FileUpload` and `FileUrlInput`. Pure functions, no
 * React, so an app can run the same checks on the server before it trusts an
 * upload. The browser's own `accept` filter is a hint the user can bypass, so
 * the component checks every file it is given, picked or dropped.
 */

/** Why a file was turned away. */
type FileRejectionReason = "type" | "size" | "count";

/**
 * A file the component did not accept, and why.
 *
 * @public
 */
interface IFileRejection {
  readonly file: File;
  readonly reason: FileRejectionReason;
}

/** Splits an `accept` string into trimmed, lower-case entries. */
const acceptList = (accept: string | undefined): string[] =>
  (accept ?? "")
    .split(",")
    .map((entry) => entry.trim().toLowerCase())
    .filter((entry) => entry.length > 0);

/**
 * Whether a file name and MIME type match `accept`, using the same rules as
 * the HTML attribute: `.ext`, `type/subtype` and `type/*`. An empty `accept`
 * matches everything.
 */
const matchesAccept = (
  name: string,
  mime: string,
  accept: string | undefined,
): boolean => {
  const entries = acceptList(accept);
  if (entries.length === 0) return true;
  const lowerName = name.toLowerCase();
  const lowerMime = mime.toLowerCase();
  return entries.some((entry) => {
    if (entry.startsWith(".")) return lowerName.endsWith(entry);
    if (entry.endsWith("/*")) return lowerMime.startsWith(entry.slice(0, -1));
    return lowerMime === entry;
  });
};

/**
 * Splits files into those that pass `accept`, `maxSize` and `maxFiles`, and
 * those that do not. `alreadySelected` counts towards `maxFiles`.
 */
const validateFiles = (
  files: readonly File[],
  {
    accept,
    maxSize,
    maxFiles,
    alreadySelected = 0,
  }: {
    readonly accept?: string | undefined;
    readonly maxSize?: number | undefined;
    readonly maxFiles?: number | undefined;
    readonly alreadySelected?: number;
  },
): { accepted: File[]; rejected: IFileRejection[] } => {
  const accepted: File[] = [];
  const rejected: IFileRejection[] = [];
  for (const file of files) {
    if (!matchesAccept(file.name, file.type, accept)) {
      rejected.push({ file, reason: "type" });
    } else if (maxSize !== undefined && file.size > maxSize) {
      rejected.push({ file, reason: "size" });
    } else if (
      maxFiles !== undefined &&
      alreadySelected + accepted.length >= maxFiles
    ) {
      rejected.push({ file, reason: "count" });
    } else {
      accepted.push(file);
    }
  }
  return { accepted, rejected };
};

/** A byte count as "1.2 MB", in the user's number format. */
const formatBytes = (bytes: number, locale?: string): string => {
  const units = ["B", "KB", "MB", "GB"];
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  const digits = unit === 0 || value >= 10 ? 0 : 1;
  return `${new Intl.NumberFormat(locale, { maximumFractionDigits: digits }).format(value)} ${units[unit] ?? "B"}`;
};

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
