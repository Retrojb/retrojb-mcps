import { tv } from "../../../../lib/tv";

/**
 * The shared recipe behind `Emphasis`: only the slant.
 *
 * Colour, size, line height and family are inherited from the surrounding
 * text, so there is no colour pairing to measure here (1.4.3). A UA stylesheet
 * makes `<em>` italic already; the class states it so it survives a CSS reset,
 * and React Native has no UA stylesheet at all.
 *
 * @public
 */
const emphasisStyles = tv({ base: ["italic"] });

export { emphasisStyles };
