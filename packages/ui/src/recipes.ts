/*
 * The `@retrojb/ui/recipes` subpath: class recipes and the `tv` instance, with
 * nothing that touches the DOM.
 *
 * Exists so a second renderer (`@retrojb/ui-native`) can reuse the recipes
 * without importing the package root, whose barrel pulls in every component and
 * with them `react-dom` and `lucide-react`. Each recipe is re-exported straight
 * from its `styles.ts`, never through a component barrel, for the same reason.
 *
 * Rules for this file:
 *   - Re-export from `styles.ts` and `lib/tv` only.
 *   - Import nothing from `react`, `react-dom` or a `.tsx` file.
 *   - `check:recipes-entry` (scripts/check-recipes-entry.mjs) fails the build
 *     when `dist/recipes.js` reaches a module that breaks either rule.
 *
 * Add a recipe here when a native component needs it. This is a prototype
 * surface, so it starts with `Button` and `Paragraph`.
 */
export {
  buttonStyle,
  type ButtonVariants,
} from "./components/actions/Button/styles";
export {
  paragraphStyles,
  type ParagraphVariants,
} from "./components/typography/body/paragraph/styles";
export { cn, cx, tv, type VariantProps } from "./lib/tv";
