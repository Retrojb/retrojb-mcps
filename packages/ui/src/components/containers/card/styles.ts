/*
 * The variant definition, in its own module beside the components rather than
 * inside them — see the note in `actions/Button/styles.ts`.
 *
 * One slot recipe for the whole family. `Card`, `InteractiveCard` and
 * `GraphicCard` draw the same box with the same padding scale; what differs is
 * which slots they render and two state variants (`interactive`, `disabled`) that
 * only `InteractiveCard` turns on. Three `tv()` definitions would mean three copies
 * of the surface and its contrast notes, true in however many someone remembered to
 * update — the same reason the alerts share `../alerts/tone.ts`.
 *
 * `cardStyles()` is exported for markup this package does not own: a server-rendered
 * card around a router's `<Link>`, say. Every slot is callable from a server
 * component.
 *
 *
 * HUGGING THE CONTAINER
 *
 * The root is `w-full min-w-0 h-full`. `w-full` because the root is also an
 * `@container`, and `container-type: inline-size` stops an element sizing itself
 * from its content — inside a shrink-to-fit parent (a centring flex box, an
 * `inline-block`) a container with no width of its own collapses to zero. `min-w-0`
 * because a flex or grid item defaults to `min-width: auto`, which lets a long word
 * or a wide image push the card past its track. `h-full` so cards in a grid row
 * stretch to one height and the footer can pin to the bottom with `mt-auto`.
 *
 * The container query is on the root and the layout switch is on `layout`, one
 * level down, because a container query styles a container's *descendants* — never
 * the container itself.
 */
import {
  cardStyles as cardCoreStyles,
  type CardVariants as CardCoreVariants,
} from "@retrojb/ui-core";

import { tv } from "../../../lib/tv";

const cardStyles = tv({
  extend: cardCoreStyles,
  slots: {
    // The container the layout query reads, the hover group, and the
    // border-box and list reset that an unreset element needs.
    root: "group/card @container box-border list-none",
    media: [
      "*:absolute *:inset-0 *:block *:size-full",
      "[&_img]:size-full [&_img]:object-cover",
      "[&_video]:size-full [&_video]:object-cover",
    ],
    // The one real control of an `InteractiveCard`, and its stretched
    // overlay. Reset, because there is no preflight.
    action: [
      "m-0 border-0 bg-transparent p-0 text-start",
      "[font:inherit] text-inherit no-underline",
      "cursor-pointer",
      "focus-visible:outline-none",
      "after:absolute after:-inset-px after:rounded-control",
      "after:outline-offset-2 focus-visible:after:outline-2 focus-visible:after:outline-focus",
      "disabled:cursor-not-allowed",
    ],
  },
  variants: {
    orientation: {
      horizontal: {
        layout: "@md:flex-row",
        media: "@md:aspect-auto @md:w-2/5 @md:min-h-24",
      },
    },
    interactive: {
      true: {
        root: [
          "group/interactive-card",
          "transition-[color,background-color,border-color,box-shadow] motion-reduce:transition-none",
        ],
      },
    },
    elevated: {
      true: { root: "in-data-[surface=overlay]:shadow-none" },
    },
    elevation: {
      "raised-1": { root: "in-data-[surface=overlay]:shadow-none" },
      "raised-2": { root: "in-data-[surface=overlay]:shadow-none" },
    },
  },
  compoundVariants: [
    {
      interactive: true,
      disabled: false,
      class: {
        root: "hover:border-accent",
        title: [
          "group-hover/interactive-card:underline",
          "underline-offset-[0.15em] decoration-[0.08em]",
        ],
      },
    },
    {
      interactive: true,
      disabled: false,
      elevation: "flat",
      class: { root: "hover:bg-surface-raised-1" },
    },
    ...(
      [
        ["control-hover", "hover:shadow-control-hover"],
        ["raised-1", "hover:shadow-raised-1"],
        ["raised-2", "hover:shadow-raised-2"],
        ["overlay", "hover:shadow-overlay"],
      ] as const
    ).map(([hoverElevation, shadow]) => ({
      interactive: true,
      disabled: false,
      elevation: ["raised-1", "raised-2"] as ("raised-1" | "raised-2")[],
      hoverElevation,
      class: {
        root: [shadow, "in-data-[surface=overlay]:hover:shadow-none"],
      },
    })),
  ],
});

export { cardStyles };
export type CardVariants = CardCoreVariants;
