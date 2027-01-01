/** The characters a person sees as one, so an emoji or a combined accent is not cut. */
const graphemes = (text: string): string[] => {
  const intl = Intl as unknown as {
    Segmenter?: new (
      locale?: string,
      options?: { granularity: "grapheme" },
    ) => { segment: (input: string) => Iterable<{ segment: string }> };
  };
  if (intl.Segmenter !== undefined) {
    const segmenter = new intl.Segmenter(undefined, {
      granularity: "grapheme",
    });
    return Array.from(segmenter.segment(text), (part) => part.segment);
  }
  return Array.from(text);
};

/**
 * The letters an avatar shows when it has no picture: the first two graphemes
 * of `override`, or the first letter of the first and last word of `name`.
 */
const initialsFor = (name: string, override: string | undefined): string => {
  if (override !== undefined) {
    return graphemes(override.trim()).slice(0, 2).join("");
  }
  const words = name.trim().split(/\s+/u).filter(Boolean);
  const first = words[0];
  if (first === undefined) return "";
  const last = words.length > 1 ? words[words.length - 1] : undefined;
  return [first, last]
    .filter((word): word is string => word !== undefined)
    .map((word) => graphemes(word)[0] ?? "")
    .join("");
};

export { graphemes, initialsFor };
