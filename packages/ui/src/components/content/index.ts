/*
 * Content: avatar, chip, icon and tag.
 *
 * A category entry point: it re-exports what the package root exports from this
 * group, so the group can be imported (or given a subpath) on its own. Add a
 * component here when you add it to `src/index.ts`.
 */
export {
  Icon,
  iconStyles,
  type IIconDecorativeProps,
  type IIconLabelledProps,
  type IIconProps,
  type IconTone,
  type IconVariants,
} from "./icon";

export { Tag, tagStyles, type ITagProps, type TagVariants } from "./tag";

export {
  Avatar,
  avatarStyles,
  type AvatarVariants,
  type IAvatarProps,
} from "./avatar";

export { Chip, chipStyles, type ChipVariants, type IChipProps } from "./chip";

export {
  KeyInfo,
  KeyInfoList,
  keyInfoStyles,
  type IKeyInfoListProps,
  type IKeyInfoProps,
  type KeyInfoColor,
  type KeyInfoTone,
  type KeyInfoVariants,
} from "./keyInfo";
