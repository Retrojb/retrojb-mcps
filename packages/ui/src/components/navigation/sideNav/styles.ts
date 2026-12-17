import { tv, type VariantProps } from "../../../lib/tv";

/** The package-wide focus indicator. See `actions/Button/styles.ts`. */
const FOCUS_RING =
  "outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus";

/**
 * The media query for each `pinnedFrom` breakpoint, in step with the
 * `--breakpoint-*` values in `styles/theme.css` and the `sm:` to `xl:` classes
 * below. `SideNav` listens to it to close the drawer when the viewport widens
 * into the pinned layout.
 *
 * @internal
 */
const SIDE_NAV_PIN_QUERIES = {
  sm: "(min-width: 40rem)",
  md: "(min-width: 48rem)",
  lg: "(min-width: 64rem)",
  xl: "(min-width: 80rem)",
} as const;

/**
 * The class recipe behind `SideNav`, `SideNavSection` and `SideNavItem`,
 * callable on its own to style a router link this package does not own as a
 * side navigation link.
 *
 * @remarks
 * ### Why it lives outside `SideNav.tsx`
 *
 * `SideNav.tsx` carries `"use client"`, which marks everything that module
 * exports as client-only. Kept here, the recipe stays callable from a server
 * component. See `buttonStyle` for the full note.
 *
 * ### Why the pinned list is shown and hidden with CSS
 *
 * The pinned `<nav>` is `display: none` below `pinnedFrom`, so the server
 * renders the right layout and there is no flash before hydration. Only the
 * drawer needs JavaScript, because a modal dialog left open while hidden would
 * still make the page inert.
 *
 * @example
 * ```tsx
 * const slots = sideNavStyles();
 * <NextLink href="/docs/install" className={slots.item()}>Install</NextLink>
 * ```
 *
 * @see packages/ui/src/components/navigation/sideNav/SideNavSpec.yaml
 *
 * @public
 */
const sideNavStyles = tv({
  slots: {
    /*
     * The pinned column. Its edge is `--border-strong` (5.93 / 4.83:1 on
     * `--surface-base`) because it is the boundary of the navigation region
     * against content of the same colour (1.4.11). `overflow-y-auto` lets a
     * long list scroll inside the column; the caller decides its height, which
     * is usually the height of the row it sits in.
     */
    pinned: [
      "box-border w-[16rem] shrink-0 flex-col overflow-y-auto p-(--space-3)",
      "border-0 border-e border-solid border-border-strong",
      "bg-surface-base text-foreground",
    ],
    /*
     * Widens `Drawer`'s 50vw cap, which leaves 160px on a 320px screen: too
     * narrow for a link label. 85vw keeps a strip of the scrim showing, so it
     * still reads as a panel over the page that a tap outside closes.
     */
    drawer: "max-w-[85vw]",
    drawerHeader: "mb-(--space-2) flex justify-end",
    nav: "flex flex-col gap-(--space-4)",
    section: "flex flex-col gap-(--space-1)",
    /*
     * `--foreground-muted` in the overline role, 8.91 / 7.25:1 on
     * `--surface-base` and 9.55 / 5.67:1 on `--surface-overlay`, the drawer.
     */
    sectionTitle: "m-0 px-(--space-3) text-overline text-foreground-muted",
    /*
     * A collapsible section's header, restyled from `accordionStyles` to read
     * as the static section title does: the overline role in
     * `--foreground-muted`, 8.91 / 7.25:1 on `--surface-base` and 9.55 /
     * 5.67:1 on `--surface-overlay`. 32px tall (`--control-height-sm`), which
     * clears the 24px minimum in 2.5.8, and the full width of the column.
     */
    sectionTrigger: [
      "min-h-(--control-height-sm) px-(--space-3) py-0",
      "text-overline text-foreground-muted hover:text-foreground",
    ],
    // The panel holds only the list, which brings its own gap.
    sectionPanel: "p-0 pt-(--space-1)",
    // The list reset: there is no preflight, so the UA margin, padding and
    // bullets would show.
    list: "m-0 flex list-none flex-col gap-(--space-1) p-0",
    /*
     * One link. 40px tall (`--control-height-md`) and the full width of the
     * column, so it clears the 24px minimum in 2.5.8 with room to spare.
     * `min-h` rather than `h`, so a 1.4.12 text-spacing override grows it.
     *
     * Resting: `--foreground-muted`. Hover: `--foreground` on
     * `--surface-raised-1`, which is decoration.
     *
     * Current (`aria-current="page"`) changes three things, so colour is
     * never the only cue (1.4.1): a 3px `--accent` bar at the inline start,
     * the semibold weight, and `--accent-text`. The bar is the cue that has to
     * clear 1.4.11: `--accent` measures 8.82 / 9.72:1 on `--surface-base` and
     * 9.45 / 7.60:1 on `--surface-overlay`. Forced-colors mode repaints the
     * bar's background away, so the current link is underlined there instead.
     */
    item: [
      "relative box-border flex min-h-(--control-height-md) w-full items-center",
      "rounded-control px-(--space-3)",
      "text-label-md no-underline",
      "text-foreground-muted hover:bg-surface-raised-1 hover:text-foreground",
      "transition-colors motion-reduce:transition-none",
      FOCUS_RING,
      "before:absolute before:inset-y-(--space-2) before:start-0 before:w-[3px]",
      "before:rounded-full before:bg-accent before:opacity-0",
      "aria-[current=page]:font-semibold aria-[current=page]:text-accent-text",
      "aria-[current=page]:before:opacity-100",
      "forced-colors:aria-[current=page]:underline",
    ],
  },

  variants: {
    /*
     * From which breakpoint the list is pinned beside the content. `never`
     * keeps the pinned column hidden at every width, so the list is only ever
     * the drawer.
     */
    pinnedFrom: {
      never: { pinned: "hidden" },
      sm: { pinned: "hidden sm:flex" },
      md: { pinned: "hidden md:flex" },
      lg: { pinned: "hidden lg:flex" },
      xl: { pinned: "hidden xl:flex" },
    },
  },

  defaultVariants: {
    pinnedFrom: "never",
  },
});

/**
 * The variant props of {@link sideNavStyles}: `pinnedFrom`.
 *
 * @remarks
 * `ISideNavProps` extends this and redeclares the variant with a description.
 * Add a variant to `sideNavStyles` and redeclare it in `types.ts`.
 *
 * @public
 */
type SideNavVariants = VariantProps<typeof sideNavStyles>;

export { SIDE_NAV_PIN_QUERIES, sideNavStyles };
export type { SideNavVariants };
