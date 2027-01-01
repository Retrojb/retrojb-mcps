/*
 * The native layer of the card recipe.
 *
 * `wide` is not a prop. The card measures its own width and turns it on once
 * it reaches `CONTAINER_BREAKPOINTS.md`, which switches a horizontal card to a
 * row. The web does this with `@md:`.
 *
 * `pressable` is the pressed fill of an `InteractiveCard`, the web's hover fill:
 * a flat card lightens, as it does on hover. The hover underline, the accent
 * edge and the hover shadow have no touch counterpart.
 */
import { cardStyles as cardCoreStyles, tv } from "@retrojb/ui-core";

const cardStyles = tv({
  extend: cardCoreStyles,
  slots: {
    // `h-full` would size the card against a parent with no height, which Yoga
    // resolves to the parent's content and stretches the card past it.
    root: "h-auto",
    // The pressable region of an `InteractiveCard`: the media and the text, not
    // the actions, which stay separate controls.
    main: "flex min-w-0 flex-1 flex-col",
    // Pins a stretched media child, since there is no `*:absolute` selector.
    mediaFill: "absolute inset-0",
  },
  variants: {
    wide: { true: {}, false: {} },
    /*
     * The pressed fill goes on the `main` region, so it shows over the media
     * and the text and not over the actions.
     */
    pressable: {
      true: { main: "active:bg-surface-raised-1" },
      false: {},
    },
  },
  compoundVariants: [
    {
      orientation: "horizontal",
      wide: true,
      class: {
        layout: "flex-row",
        main: "flex-row",
        media: "aspect-auto w-2/5 min-h-24",
      },
    },
  ],
  defaultVariants: { wide: false, pressable: false },
});

export { cardStyles };
