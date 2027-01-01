/*
 * File checks shared by `FileUpload` and `FileUrlInput`. Pure functions, no
 * React, so an app can run the same checks on the server before it trusts an
 * upload. The browser's own `accept` filter is a hint the user can bypass, so
 * the component checks every file it is given, picked or dropped.
 */

/**
 * What the checks read from a file: a browser `File` has all three, and so
 * does a picked asset on a phone once its fields are named alike.
 */
interface IFileLike {
  readonly name: string;
  readonly type: string;
  readonly size: number;
}

/** Why a file was turned away. */
type FileRejectionReason = "type" | "size" | "count";

/**
 * A file the component did not accept, and why.
 *
 * @public
 */
interface IFileRejection<TFile extends IFileLike = IFileLike> {
  readonly file: TFile;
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
const validateFiles = <TFile extends IFileLike>(
  files: readonly TFile[],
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
): { accepted: TFile[]; rejected: IFileRejection<TFile>[] } => {
  const accepted: TFile[] = [];
  const rejected: IFileRejection<TFile>[] = [];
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

export { acceptList, formatBytes, matchesAccept, validateFiles };
export type { FileRejectionReason, IFileLike, IFileRejection };
