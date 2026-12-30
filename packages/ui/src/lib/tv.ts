/*
 * The `tv` instance and merge helpers now live in `@retrojb/ui-core`, so the web
 * components and `@retrojb/ui-native` merge classes by the same rules. This file
 * keeps every existing `lib/tv` import working and the package's public
 * exports unchanged.
 */
export {
  BEVELS,
  SHADOW_ROLES,
  TYPE_ROLES,
  cn,
  cx,
  tv,
  type Bevel,
  type ShadowRole,
  type TypeRole,
  type VariantProps,
} from "@retrojb/ui-core";
