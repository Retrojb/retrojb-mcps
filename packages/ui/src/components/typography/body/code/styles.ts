/*
 * The variant definitions for `Code` (inline) and `CodeBlock` (a `<pre>`), in
 * their own module beside the components — see the note in
 * `actions/Button/styles.ts`. Neither component has `"use client"`.
 *
 *
 * FONT SIZE IN `em`
 *
 * `text-code` is `0.9em`, not a `rem` step, so inline code follows the text it
 * sits in: `<code>` inside a `SectionHeading` is heading-sized, inside a caption
 * caption-sized. The 0.9 evens out monospace faces, which run large for their
 * nominal size. Because it is relative, it must be applied once per nesting
 * level — `CodeBlock` puts it on the `<pre>` and leaves the inner `<code>` to
 * inherit, or the two would compound to 0.81em.
 *
 * `font-mono` goes on the inner `<code>` as well. A UA stylesheet gives `<code>`
 * `font-family: monospace` alone, and that exact value triggers the legacy
 * monospace font-size quirk (13px, whatever the context). Any other stack —
 * ours ends in `monospace` but is not only that — avoids it.
 */
import {
  codeBlockStyles as codeBlockCoreStyles,
  codeStyles as codeCoreStyles,
} from "@retrojb/ui-core";
import { tv } from "../../../../lib/tv";

const codeStyles = tv({
  extend: codeCoreStyles,
  base: [
    /*
     * A long identifier wraps rather than overflowing at 320 CSS px (1.4.10),
     * and `box-decoration-clone` gives each wrapped fragment its own padding and
     * border so the second line does not start flush against the edge.
     */
    "wrap-break-word box-decoration-clone",
  ],
});

const codeBlockStyles = tv({
  extend: codeBlockCoreStyles,
  slots: {
    /*
     * `overflow-x-auto` and `whitespace-pre`: code keeps its line breaks and
     * indentation and scrolls sideways instead of wrapping, because a wrapped
     * line of code reads as two statements. 1.4.10 exempts content that needs
     * two-dimensional layout to be understood, and code is the usual example.
     *
     * The block is a focusable region (see `CodeBlock.tsx`), so it carries the
     * shared focus ring.
     */
    root: [
      "overflow-x-auto whitespace-pre",
      "outline-offset-2 focus-visible:outline-2 focus-visible:outline-focus",
    ],
  },
});

export { codeBlockStyles, codeStyles };
