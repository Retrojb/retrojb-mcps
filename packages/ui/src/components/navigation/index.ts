/*
 * Navigation: `Link` and `TabGroup`.
 *
 * A category entry point: it re-exports what the package root exports from this
 * group, so the group can be imported (or given a subpath) on its own. Add a
 * component here when you add it to `src/index.ts`.
 */
export { Link, linkStyle, type ILinkProps, type LinkVariants } from "./Link";

export {
  Tab,
  TabGroup,
  TabList,
  TabPanel,
  tabGroupStyles,
  type ITabGroupProps,
  type ITabListProps,
  type ITabPanelProps,
  type ITabProps,
  type TabActivation,
  type TabGroupVariants,
} from "./TabGroup";
