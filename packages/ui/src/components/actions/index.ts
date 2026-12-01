/*
 * Actions: components that trigger something.
 *
 * A category entry point: it re-exports what the package root exports from this
 * group, so the group can be imported (or given a subpath) on its own. Add a
 * component here when you add it to `src/index.ts`.
 */
export {
  Button,
  buttonStyle,
  type IButtonBaseProps,
  type IButtonChildrenProps,
  type IButtonIconOnlyProps,
  type IButtonProps,
  type IButtonTextProps,
  type ButtonVariants,
} from "./Button";
