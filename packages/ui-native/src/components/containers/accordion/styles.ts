/*
 * The native layer of the `Accordion` recipe: the header is a `Pressable` and
 * gets the pressed fill, the web's hover fill. The row layout is a `View` inside
 * it (see `AccordionItem.tsx`), because `flex-row` on a `Pressable` was not
 * applied in the `Banner` check.
 */
import { accordionStyles as accordionCoreStyles, tv } from "@retrojb/ui-core";

const accordionStyles = tv({
  extend: accordionCoreStyles,
  slots: {
    trigger: "active:bg-surface-raised-1",
    triggerRow: "w-full flex-row items-center justify-between gap-(--space-3)",
  },
});

export { accordionStyles };
