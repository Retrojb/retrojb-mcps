/**
 * Splits a recipe's class string into the classes that style text and the ones
 * that style the box.
 *
 * React Native has no style inheritance: a `text-*` class on a `Pressable` does
 * nothing, because the colour, size and weight have to be on the `Text` that
 * draws the label. The web recipes put `text-accent-foreground` and
 * `text-label-md` on the same element as `bg-accent` and `h-(--control-height-md)`
 * because the DOM cascades. This is the one place the two models disagree for
 * `Button`, so the native component splits the string rather than carrying a
 * second recipe.
 *
 * A class counts as text when its utility, after any variants such as `dark:` or
 * `disabled:`, styles text: it starts with `text-` (the type roles such as
 * `text-label-md`, and colours such as `text-foreground`), `font-`, `leading-`
 * or `tracking-`, or is one of the bare text decorations (`italic`,
 * `underline`, `uppercase` and the like).
 *
 * @example
 * ```ts
 * splitTextClasses("h-(--control-height-md) bg-accent text-label-md");
 * // { box: "h-(--control-height-md) bg-accent", text: "text-label-md" }
 * ```
 *
 * @public
 */
const TEXT_UTILITY =
  /^(?:(?:text|font|leading|tracking)-|(?:italic|not-italic|underline|no-underline|line-through|uppercase|lowercase|capitalize|normal-case|truncate)$)/;

export const splitTextClasses = (
  classes: string,
): { readonly box: string; readonly text: string } => {
  const box: string[] = [];
  const text: string[] = [];
  for (const token of classes.split(/\s+/).filter(Boolean)) {
    // Split on the last `:` outside brackets so `[&:hover]:x` is not cut early.
    const utility = token.slice(token.lastIndexOf(":") + 1);
    (TEXT_UTILITY.test(utility) ? text : box).push(token);
  }
  return { box: box.join(" "), text: text.join(" ") };
};
