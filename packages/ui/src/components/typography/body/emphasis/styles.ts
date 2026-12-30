import { emphasisStyles as emphasisCoreStyles } from "@retrojb/ui-core";

/**
 * The class recipe behind `Emphasis`, callable on its own to style an element
 * this package does not own.
 *
 * @remarks
 * ### Why it lives outside `Emphasis.tsx`
 *
 * Neither file carries `"use client"`, so both render in a server component.
 * The recipe still sits in its own module, as every `styles.ts` in this package
 * does, so adding a hook to `Emphasis` later cannot turn `emphasisStyles` into
 * a client-only export.
 *
 * ### Why there is no `EmphasisVariants` type
 *
 * The recipe is a base class list with no variants, like `codeStyles`, so there
 * is nothing for a variants type to describe.
 *
 * @example
 * ```tsx
 * <i className={emphasisStyles()}>never</i>
 * ```
 *
 * @see packages/ui/src/components/typography/body/emphasis/EmphasisSpec.yaml
 *
 * @public
 */
const emphasisStyles = emphasisCoreStyles;

export { emphasisStyles };
