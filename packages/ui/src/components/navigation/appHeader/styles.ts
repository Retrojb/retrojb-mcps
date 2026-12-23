import { tv, type VariantProps } from "../../../lib/tv";

/** The package-wide focus indicator. See `actions/Button/styles.ts`. */
const FOCUS_RING =
  "outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus";

/**
 * The class recipe behind `AppHeader` and `AppHeaderNavItem`, callable on its
 * own to style a router link this package does not own as a header link.
 *
 * @remarks
 * ### Why it lives outside `AppHeader.tsx`
 *
 * `AppHeader.tsx` carries `"use client"`, which marks everything that module
 * exports as client-only. Kept here, the recipe stays callable from a server
 * component. See `buttonStyle` for the full note.
 *
 * ### Why the layout is one three-column grid
 *
 * Both layouts are `1fr`, `minmax(0, auto)`, `1fr`. The two `1fr` columns hold
 * the start and end sections and can never shrink below their content, so the
 * menu button and the user section always fit. The middle column takes its
 * content's width when there is room and shrinks to zero when there is not, so
 * the middle item (the links in the full layout, the logo in the compact one)
 * sits at the true centre of the bar and is what gives way on a 320px screen.
 *
 * Switching layout is only a change of column for the logo and of `display`
 * for the menu button and the links, so it is a media query and needs no
 * JavaScript, no resize listener, and no flash on the first render.
 *
 * @example
 * ```tsx
 * const slots = appHeaderStyles();
 * <NextLink href="/docs" className={slots.item()}>Docs</NextLink>
 * ```
 *
 * @see packages/ui/src/components/navigation/appHeader/AppHeaderSpec.yaml
 *
 * @public
 */
const appHeaderStyles = tv({
  slots: {
    /*
     * `box-border` because the package ships no preflight, so the padding
     * would otherwise add to `w-full`. The bottom edge is `--border-strong`
     * (5.93 / 4.83:1 on `--surface-base`), not the decorative `--border`: it is
     * the boundary of the banner region against page content of the same
     * colour, so it has to be visible (1.4.11).
     */
    root: [
      "box-border grid w-full grid-cols-[1fr_minmax(0,auto)_1fr] items-center",
      "min-h-(--control-height-lg) gap-x-(--space-3) px-(--space-4)",
      "border-0 border-b border-solid border-border-strong",
      "bg-surface-base text-foreground",
    ],
    // `Button` sets its own display; the breakpoint `hidden` below wins only
    // from the breakpoint up.
    menu: "col-start-1 row-start-1 justify-self-start",
    /*
     * The logo is the item that gives way in the compact layout. `min-w-0`
     * lets the grid shrink it, and `overflow-hidden` with the ellipsis cuts a
     * text logo off at the end rather than pushing the user section off the
     * screen (1.4.10). The 4px padding is the room the logo link's focus ring
     * needs inside the clip (2px offset plus 2px width).
     */
    logo: [
      "col-start-2 row-start-1 justify-self-center",
      "box-border flex min-w-0 max-w-full items-center overflow-hidden p-(--space-1)",
      "text-ellipsis whitespace-nowrap",
    ],
    /*
     * Hidden until the full layout's breakpoint. `display: none` also takes the
     * links out of the accessibility tree, which is why the same links have to
     * be in a `SideNav` for small screens.
     *
     * A row of links that is wider than the middle column scrolls inside it
     * rather than overflowing the page (1.4.10). The 4px padding is the focus
     * ring's room inside the scroll clip, as in `TabGroup`.
     */
    nav: [
      "col-start-2 row-start-1 hidden",
      "box-border min-w-0 max-w-full overflow-x-auto p-(--space-1)",
    ],
    // The list reset: there is no preflight, so the UA margin, padding and
    // bullets would show.
    list: "m-0 flex list-none items-center gap-(--space-1) p-0",
    listItem: "shrink-0",
    /*
     * No `min-w-0`: the end column's minimum is this section's content width,
     * which is what stops a long logo from sliding under the avatar.
     */
    user: "col-start-3 row-start-1 flex items-center justify-self-end gap-(--space-2)",
    /*
     * One centre link. 40px tall (`--control-height-md`), so it clears the 24px
     * minimum in 2.5.8. `min-h` rather than `h`, so a 1.4.12 text-spacing
     * override grows it instead of clipping it.
     *
     * Resting: `--foreground-muted`, 8.91 / 7.25:1 on `--surface-base`. Hover:
     * `--foreground` on `--surface-raised-1`, which is decoration.
     *
     * Current (`aria-current="page"`) changes two things, so colour is never
     * the only cue (1.4.1): the text goes to `--foreground`, and a 3px
     * `--accent` bar appears under it. The bar is the cue that has to clear
     * 1.4.11: `--accent` measures 8.82 / 9.72:1 on `--surface-base`. The
     * weight does not change, because a bolder label is wider and would shove
     * the links beside it.
     *
     * Forced-colors mode repaints the bar's background away, so the current
     * link is underlined there instead.
     */
    item: [
      "relative box-border inline-flex min-h-(--control-height-md) items-center",
      "rounded-control px-(--space-3)",
      "whitespace-nowrap text-label-md no-underline",
      "text-foreground-muted hover:bg-surface-raised-1 hover:text-foreground",
      "transition-colors motion-reduce:transition-none",
      FOCUS_RING,
      "after:absolute after:inset-x-(--space-3) after:bottom-0 after:h-[3px]",
      "after:rounded-full after:bg-accent after:opacity-0",
      "aria-[current=page]:text-foreground aria-[current=page]:after:opacity-100",
      "forced-colors:aria-[current=page]:underline",
    ],
  },

  variants: {
    /*
     * The centre links' size, set per `AppHeaderNavItem`. `md` is the 40px link
     * described on `item`. `lg` is 48px (`--control-height-lg`) with the
     * larger label and more padding, for a header whose links are the main way
     * round the site. The indicator bar follows the padding.
     */
    size: {
      md: {},
      lg: {
        item: [
          "min-h-(--control-height-lg) px-(--space-4) text-label-lg",
          "after:inset-x-(--space-4)",
        ],
      },
    },

    /*
     * `full` is 64px tall (48px of content plus 8px above and below), and
     * `compact` is 48px, the height of the menu button it holds.
     */
    variant: {
      full: { root: "py-(--space-2)" },
      compact: { root: "py-0" },
    },

    /*
     * Where a `full` header switches to its full layout. The classes are in the
     * compound variants below, because `compact` ignores this.
     */
    collapseBelow: {
      sm: {},
      md: {},
      lg: {},
      xl: {},
    },

    /*
     * Hides the menu button from a breakpoint up, for a compact header whose
     * `SideNav` is pinned there and no longer needs opening.
     */
    hideMenuFrom: {
      sm: { menu: "sm:hidden" },
      md: { menu: "md:hidden" },
      lg: { menu: "lg:hidden" },
      xl: { menu: "xl:hidden" },
    },

    /*
     * `z-40` sits under `Drawer`'s `z-50`, which is in the top layer anyway.
     * The offset is `--retrojb-banner-height`, which a sticky `Banner` sets
     * while it is open, so the header pins under the banner instead of
     * behind it. With no banner it is `0px`.
     */
    sticky: {
      true: { root: "sticky top-[var(--retrojb-banner-height,0px)] z-40" },
    },
  },

  /*
   * The full layout from `collapseBelow` up: the menu button goes, the logo
   * moves to the start column, and the links appear in the middle. Below it a
   * `full` header looks the same as a `compact` one.
   */
  compoundVariants: [
    {
      variant: "full",
      collapseBelow: "sm",
      class: {
        menu: "sm:hidden",
        logo: "sm:col-start-1 sm:justify-self-start",
        nav: "sm:block",
      },
    },
    {
      variant: "full",
      collapseBelow: "md",
      class: {
        menu: "md:hidden",
        logo: "md:col-start-1 md:justify-self-start",
        nav: "md:block",
      },
    },
    {
      variant: "full",
      collapseBelow: "lg",
      class: {
        menu: "lg:hidden",
        logo: "lg:col-start-1 lg:justify-self-start",
        nav: "lg:block",
      },
    },
    {
      variant: "full",
      collapseBelow: "xl",
      class: {
        menu: "xl:hidden",
        logo: "xl:col-start-1 xl:justify-self-start",
        nav: "xl:block",
      },
    },
  ],

  defaultVariants: {
    variant: "full",
    collapseBelow: "md",
    sticky: false,
    size: "md",
  },
});

/**
 * The variant props of {@link appHeaderStyles}: `variant`, `collapseBelow`,
 * `hideMenuFrom`, `sticky` and `size` (the nav items').
 *
 * @remarks
 * `IAppHeaderProps` extends this and redeclares each variant with a
 * description. Add a variant to `appHeaderStyles` and redeclare it in
 * `types.ts`.
 *
 * @public
 */
type AppHeaderVariants = VariantProps<typeof appHeaderStyles>;

export { appHeaderStyles };
export type { AppHeaderVariants };
