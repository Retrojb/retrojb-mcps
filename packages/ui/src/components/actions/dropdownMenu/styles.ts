import { tv, type VariantProps } from "../../../lib/tv";

/** The package-wide focus indicator, drawn inward inside the menu. */
const ITEM_FOCUS =
  "-outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus";

/**
 * The class recipe behind `DropdownMenu`, `Menu` and the menu items, callable
 * on its own to match markup this package does not own.
 *
 * @remarks
 * ### Why it lives outside the components
 *
 * The components carry `"use client"`, which marks everything their modules
 * export as client-only. Kept here, the recipe stays callable from a server
 * component. See `buttonStyle` for the full note.
 *
 * ### Why the popup uses anchor positioning
 *
 * The popup is an absolutely positioned sibling of the trigger, opening below
 * it, as `ComboBox`'s listbox does. Where CSS anchor positioning is supported,
 * `styles/index.css` restates that against the trigger and adds
 * `position-try-fallbacks`, so a menu near the bottom or the end of the
 * viewport flips to fit. No JavaScript measures anything.
 *
 * @example
 * ```tsx
 * const slots = menuStyles();
 * <div role="menu" className={slots.menu()}>…</div>
 * ```
 *
 * @see packages/ui/src/components/actions/dropdownMenu/DropdownMenuSpec.yaml
 * @see packages/ui/src/components/actions/dropdownMenu/MenuSpec.yaml
 *
 * @public
 */
const menuStyles = tv({
  slots: {
    // The anchor for the popup. `inline-block` so it hugs the trigger.
    root: "relative inline-block",
    /*
     * The menu surface. `--border-strong` edge, 4.16–6.36:1 light and
     * 3.78–5.12:1 dark, so the menu reads as a box at 3:1 even where the
     * overlay fill matches the page (1.4.11). The shadow is decoration.
     * `max-w` keeps it on screen at 320px (1.4.10). `[&[hidden]]:hidden`
     * restates the attribute, which the `flex` would otherwise beat.
     */
    menu: [
      "box-border flex min-w-48 max-w-[min(20rem,calc(100vw-2rem))] flex-col",
      "m-0 rounded-control border border-solid border-border-strong",
      "bg-surface-overlay p-(--space-1) text-foreground shadow-overlay",
      "max-h-[min(24rem,70vh)] overflow-y-auto overscroll-contain",
      "[&[hidden]]:hidden",
    ],
    /*
     * The button around a custom `trigger`, such as an `Avatar`. Every
     * browser style is reset, so it is exactly the size of what it holds.
     * The shared focus outline follows its radius: pass `triggerClassName`
     * with `rounded-circle` for a round avatar. A slight darkening on hover
     * says it can be pressed; the content keeps its own colours.
     */
    customTrigger: [
      "m-0 inline-flex appearance-none border-0 bg-transparent p-0 [font-family:inherit]",
      "cursor-pointer rounded-control",
      "transition-[filter] motion-reduce:transition-none hover:brightness-95",
      "outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus",
      "disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:brightness-100",
    ],
    // The popup's position under the trigger; `align` sets the inline side.
    popup: "absolute top-full z-10 mt-(--space-1)",
    /*
     * One item: an action, a link, a checkbox or a radio. 40px tall
     * (`--control-height-md`), clearing 2.5.8. `min-h` so 1.4.12 text
     * spacing grows it. Text is `--foreground` on `--surface-overlay`,
     * 20.31 / 13.46:1 light / dark minimum across the surfaces.
     *
     * The focused item gets a raised fill *and* the outline, drawn inward so
     * the menu's overflow clip does not cut it; focus is never fill alone.
     */
    item: [
      "box-border flex w-full min-h-(--control-height-md) items-center gap-(--space-2)",
      "m-0 appearance-none border-0 bg-transparent [font-family:inherit]",
      "cursor-pointer rounded-control px-(--space-3) text-start text-body-sm text-foreground no-underline",
      "hover:bg-surface-raised-1 focus-visible:bg-surface-raised-1",
      "transition-colors motion-reduce:transition-none",
      ITEM_FOCUS,
      "disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-transparent",
    ],
    // The leading icon or check mark column, kept even when empty so labels
    // line up.
    indicator: "inline-flex size-4 shrink-0 items-center justify-center",
    itemLabel: "min-w-0 flex-1 truncate",
    // A keyboard shortcut hint. `--foreground-muted`, 6.25–9.55 / 5.67–7.68:1.
    shortcut: "ms-auto ps-(--space-4) text-caption text-foreground-muted",
    groupLabel:
      "m-0 px-(--space-3) pt-(--space-2) pb-(--space-1) text-overline text-foreground-muted",
    // Decorative `--border`, separating groups; it identifies nothing.
    separator: "my-(--space-1) h-px shrink-0 border-0 bg-border",
  },

  variants: {
    /*
     * Which edge of the trigger the popup lines up with. `start` for a
     * trigger at the left of a row, `end` for one at the right, such as the
     * user menu in an `AppHeader`.
     */
    align: {
      start: { popup: "start-0" },
      end: { popup: "end-0" },
    },
    /*
     * `danger` for an item that destroys data. `--danger` text, 6.26–9.56 /
     * 7.04–9.54:1. Pair it with words that say what is lost.
     */
    intent: {
      default: {},
      danger: { item: "text-danger" },
    },
    /*
     * The room around the items. `comfortable` pads the popup and the group
     * labels more, makes each item 48px tall (`--control-height-lg`) with the
     * medium body text, and puts more space between an item's icon and label,
     * for short menus such as an account menu where scanning matters more
     * than fitting many rows.
     */
    density: {
      default: {},
      comfortable: {
        menu: "min-w-56 p-(--space-2)",
        item: "min-h-(--control-height-lg) gap-(--space-3) px-(--space-4) text-body-md",
        groupLabel: "px-(--space-4) pt-(--space-3) pb-(--space-2)",
        separator: "my-(--space-2)",
      },
    },
  },

  defaultVariants: {
    align: "start",
    intent: "default",
    density: "default",
  },
});

/**
 * The variant props of {@link menuStyles}: `align` and `intent`.
 *
 * @public
 */
type MenuVariants = VariantProps<typeof menuStyles>;

export { menuStyles };
export type { MenuVariants };
