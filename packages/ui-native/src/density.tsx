import scales from "@retrojb/tokens/density.json";
import { type ReactElement, type ReactNode } from "react";
import { ScopedVariables, Uniwind } from "uniwind";

/**
 * The spacing scales the web library offers through `data-density`.
 *
 * @public
 */
export type Density = "compact" | "comfort" | "spacious";

/** The themes `setDensity` writes to. Uniwind keeps variable overrides per theme. */
const THEMES = ["light", "dark"] as const;

let current: Density = "comfort";

/**
 * Sets the spacing density for the whole app.
 *
 * @remarks
 * Overwrites the `--space-*` variables for every theme, so each component that
 * pads or gaps with `p-(--space-4)` and its siblings re-renders at the new
 * scale. Control heights (`--control-height-*`) do not change, as on the web.
 * Call it once at startup from a stored preference, or from a settings screen.
 * To change only part of the tree, wrap it in `DensityScope` instead.
 *
 * It does nothing for a custom theme other than `light` and `dark`.
 *
 * @example
 * ```ts
 * setDensity("compact");
 * ```
 *
 * @public
 */
export const setDensity = (density: Density): void => {
  for (const theme of THEMES)
    Uniwind.updateCSSVariables(theme, scales[density]);
  current = density;
};

/**
 * The density last passed to `setDensity`, or `"comfort"` before any call. It
 * does not read `DensityScope`.
 *
 * @public
 */
export const getDensity = (): Density => current;

/**
 * Applies a density to the children only, leaving the app-level density alone.
 *
 * @example
 * ```tsx
 * <DensityScope density="compact">
 *   <Button>Smaller gaps</Button>
 * </DensityScope>
 * ```
 *
 * @public
 */
export const DensityScope = ({
  density,
  children,
}: {
  readonly density: Density;
  readonly children: ReactNode;
}): ReactElement => (
  <ScopedVariables variables={scales[density]}>{children}</ScopedVariables>
);
