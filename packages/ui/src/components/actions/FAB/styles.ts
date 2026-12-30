import { fabStyles as fabCoreStyles } from "@retrojb/ui-core";
import { tv, type VariantProps } from "../../../lib/tv";

/**
 * The class recipe behind `FAB`, callable on its own to style an element this
 * package does not own.
 *
 * @remarks
 * ### Why it lives outside `FAB.tsx`
 *
 * `FAB.tsx` carries `"use client"`, which marks everything its module exports
 * as client-only. Kept here, the recipe stays callable from a server
 * component. See `buttonStyle` for the full note.
 *
 * ### Why there are two slots
 *
 * `root` places the FAB (`position`, `placement`, `hideFrom`) and `button`
 * draws it. In action and toggle mode both go on the one `<button>`. In menu
 * mode `root` goes on the `DropdownMenu` wrapper, so the menu popup is
 * positioned against the FAB, and `button` goes on the menu's trigger.
 *
 * ### Why the inset is a custom property
 *
 * A fixed FAB sits 16px (`--space-4`) from the viewport edges and an absolute
 * one 12px (`--space-3`) inside its parent. `position` sets `--fab-inset` and
 * `placement` reads it, so the two variants need no compound for each pair.
 * Both follow density.
 *
 * @example
 * ```tsx
 * const slots = fabStyles({ position: "absolute", placement: "top-end" });
 * <button className={cn(slots.root(), slots.button())}>…</button>
 * ```
 *
 * @see packages/ui/src/components/actions/FAB/FABSpec.yaml
 *
 * @public
 */
const fabStyles = tv({
  extend: fabCoreStyles,
  slots: {
    // Named again, with no class, so TypeScript knows the slot when `position`,
    // `placement` and `hideFrom` give it classes below. The child's `slots`
    // type replaces the parent's rather than merging with it.
    root: "",
    button: [
      "box-border",
      "m-0 appearance-none border-solid [font-family:inherit]",
      "whitespace-nowrap",
      "cursor-pointer select-none",
      "transition-[color,background-color,border-color,outline-color,box-shadow] motion-reduce:transition-none",
      "outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus",
      "disabled:cursor-not-allowed",
      "aria-pressed:[&_svg]:fill-current",
    ],
  },

  variants: {
    intent: {
      primary: { button: "hover:bg-accent-hover" },
      secondary: { button: "hover:bg-surface-base" },
    },

    position: {
      fixed: { root: "fixed z-40 [--fab-inset:var(--space-4)]" },
      absolute: { root: "absolute z-10 [--fab-inset:var(--space-3)]" },
    },

    placement: {
      "bottom-end": { root: "end-(--fab-inset) bottom-(--fab-inset)" },
      "bottom-start": { root: "start-(--fab-inset) bottom-(--fab-inset)" },
      "top-end": { root: "end-(--fab-inset) top-(--fab-inset)" },
      "top-start": { root: "start-(--fab-inset) top-(--fab-inset)" },
    },

    hideFrom: {
      sm: { root: "sm:hidden" },
      md: { root: "md:hidden" },
      lg: { root: "lg:hidden" },
      xl: { root: "xl:hidden" },
    },
  },
});

/**
 * The variant props of {@link fabStyles}: `intent`, `size`, `extended`,
 * `position`, `placement` and `hideFrom`.
 *
 * @remarks
 * `IFABBaseProps` extends this and redeclares each variant with a description.
 * Add a variant to `fabStyles` and redeclare it in `types.ts`.
 *
 * @public
 */
type FABVariants = VariantProps<typeof fabStyles>;

export { fabStyles };
export type { FABVariants };
