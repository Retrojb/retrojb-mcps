import { tv } from "../../../../lib/tv";

/**
 * The shared recipe behind `Strong`: only the weight.
 *
 * `font-bold` reads `--font-weight-bold`, which `theme.css` maps to
 * `--font-weight-700` (700). It is an absolute weight, not `bolder`, so the
 * result does not depend on the parent's weight. Colour, size, line height and
 * family are inherited from the surrounding text (1.4.3).
 *
 * @public
 */
const strongStyles = tv({ base: ["font-bold"] });

export { strongStyles };
