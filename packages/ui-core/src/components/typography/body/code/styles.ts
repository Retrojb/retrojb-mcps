/*
 * The shared half of the `Code` (inline) and `CodeBlock` recipes. The web layer
 * adds wrapping, scrolling and the focus ring; the native components add their
 * own scroll container.
 *
 * `text-code` is `0.9em`, so inline code follows the text it sits in. It must
 * be applied once per nesting level: `CodeBlock` puts it on the root and leaves
 * the inner element to inherit, or the two would compound to 0.81em.
 */
import { tv } from "../../../../lib/tv";

const codeStyles = tv({
  base: [
    "font-mono text-code",
    "bg-surface-raised-1 text-foreground",
    /*
     * `border-border`, the decorative one, deliberately. The chip is not a
     * control and not a region, it is text identified by its monospace face, so
     * 1.4.11 does not apply.
     */
    "rounded-xs border border-border",
    "px-(--space-1)",
  ],
});

const codeBlockStyles = tv({
  slots: {
    /*
     * `border-border-strong` here, unlike inline `Code`: the block is a
     * focusable region on the web, and its edge shows where the scrollable
     * area ends. 4.17 / 4.42:1 on --background, 6.36 / 4.51:1 against its own
     * --surface-raised-1 fill.
     */
    root: [
      "m-0 min-w-0",
      "font-mono text-code",
      "bg-surface-raised-1 text-foreground",
      "rounded-control border border-border-strong",
      "p-(--space-4)",
    ],
    code: "font-mono",
  },
});

export { codeBlockStyles, codeStyles };
