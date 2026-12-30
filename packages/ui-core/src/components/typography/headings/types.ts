import type { HeadingVariants } from "./styles";

/**
 * A heading level: `1` renders `<h1>` on the web, `6` renders `<h6>`.
 *
 * Choose it from the document outline, not from how large the heading should
 * look, which is `size`. Levels should not skip on the way down, and a page has
 * one `<h1>` (1.3.1). React Native's `heading` role has no level, so the native
 * components accept the prop and ignore it.
 */
type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

/** The type roles a heading may be drawn at. */
type HeadingSize = NonNullable<HeadingVariants["size"]>;

export type { HeadingLevel, HeadingSize };
