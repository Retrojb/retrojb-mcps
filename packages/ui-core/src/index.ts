/*
 * `@retrojb/ui-core`: the part of `@retrojb/ui` that does not depend on how it
 * is drawn. The tailwind-variants recipes, their variant types and the `tv`
 * instance, for the web components in `@retrojb/ui` and the native ones in
 * `@retrojb/ui-native`.
 *
 * The directory tree mirrors `packages/ui/src`, so a recipe is found at the
 * same path in both packages: `components/typography/body/paragraph/styles.ts`.
 *
 * Rules for this package, enforced by `check:pure` and by `tsconfig.json`
 * (no DOM lib, no `@types/react`):
 *   - A recipe holds only classes that mean the same on the web and in React
 *     Native. A class that needs a browser (`text-pretty`, `wrap-break-word`,
 *     `marker:`, `focus-visible:`) goes in the web package's `styles.ts`, which
 *     extends the recipe here. A class that needs React Native goes in the
 *     native package's.
 *   - A variant is declared here whenever either renderer accepts it, with an
 *     empty class when only one renders it. That keeps the prop names and
 *     defaults identical, and `check:native-contract` in `packages/ui` fails
 *     when the web recipe, this one and the component spec disagree.
 *   - Write `flex-row` wherever a row is meant. A browser's `flex` is a row and
 *     React Native's is a column, so a bare `flex` lays out differently.
 *   - No import of `react`, `react-dom`, `react-native` or a `.tsx` file.
 */
export {
  cn,
  cx,
  tv,
  BEVELS,
  SHADOW_ROLES,
  TYPE_ROLES,
  type Bevel,
  type ShadowRole,
  type TypeRole,
  type VariantProps,
} from "./lib/tv";
export * from "./components/typography";
export * from "./components/actions";
export * from "./components/alerts";
export * from "./components/containers";
export * from "./components/forms";
export {
  comboBoxFilter,
  highlightSegments,
  type ComboBoxFilter,
  type IComboBoxMatch,
  type IHighlightSegment,
  type IMatchRange,
} from "./lib/comboBoxFilter";
export {
  acceptList,
  formatBytes,
  matchesAccept,
  validateFiles,
  type FileRejectionReason,
  type IFileLike,
  type IFileRejection,
} from "./lib/fileValidation";
export * from "./components/content";
export {
  AVATAR_EDITOR_ACCEPT,
  AVATAR_EDITOR_MAX_SIZE,
  AVATAR_EDITOR_WORDS,
  fileUploadWords,
  type IAvatarEditorWords,
  type IFileUploadWords,
} from "./lib/formMessages";
export { graphemes, initialsFor } from "./lib/initials";
export {
  clampNumber,
  decimalsOf,
  parseNumber,
  percentOf,
  snapToStep,
} from "./lib/numeric";
