/**
 * The container widths the recipes switch at, in px at the default 16px root.
 * The web writes them as Tailwind's `@sm:` and `@md:` (24rem, 28rem), which
 * React Native cannot read, so the native components compare a measured width
 * with these.
 *
 * Both are wider than a phone held upright (about 390 to 430 pt), so a
 * container the full width of the screen stays in its narrow layout there.
 */
const CONTAINER_BREAKPOINTS = { sm: 384, md: 448 } as const;

type ContainerBreakpoint = keyof typeof CONTAINER_BREAKPOINTS;

export { CONTAINER_BREAKPOINTS };
export type { ContainerBreakpoint };
