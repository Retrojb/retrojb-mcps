import type { ComponentPropsWithRef, ReactNode } from "react";

import type { KeyInfoVariants } from "./styles";

/**
 * The marker colours that come from semantic tokens.
 *
 * @public
 */
type KeyInfoTone = NonNullable<KeyInfoVariants["tone"]>;

/**
 * The palette steps `color` offers. Each clears 3:1 on every surface.
 *
 * @public
 */
type KeyInfoColor = NonNullable<KeyInfoVariants["color"]>;

/**
 * The props of `KeyInfo`: a coloured marker and the words it stands for.
 *
 * @public
 */
interface IKeyInfoProps
  extends
    Omit<ComponentPropsWithRef<"span">, "color">,
    Omit<KeyInfoVariants, "orientation"> {
  /**
   * What the marker stands for: a map layer, a chart series, a status.
   * Required, because the marker on its own is only a colour and a shape.
   */
  readonly label: ReactNode;

  /**
   * The figure of a `metric`, shown under the label. Ignored by the other
   * variants.
   */
  readonly value?: ReactNode;

  /**
   * `legend` for a key in a map or chart legend, `metric` for a label with a
   * value, `presence` for a status beside a name ("Online", "Away").
   *
   * @default legend
   */
  readonly variant?: KeyInfoVariants["variant"];

  /**
   * The marker's shape. In a legend with several series, vary the shape as
   * well as the colour, so the key does not depend on colour alone.
   *
   * @default dot
   */
  readonly marker?: KeyInfoVariants["marker"];

  /**
   * The marker colour, from the semantic tones.
   *
   * @default neutral
   */
  readonly tone?: KeyInfoVariants["tone"];

  /**
   * A palette step for the marker, for a legend with more series than tones.
   * Overrides `tone`.
   */
  readonly color?: KeyInfoVariants["color"];
}

/**
 * The props of `KeyInfoList`: a labelled list of keys, such as a map legend.
 *
 * @public
 */
interface IKeyInfoListProps
  extends ComponentPropsWithRef<"ul">, Pick<KeyInfoVariants, "orientation"> {
  /**
   * The list's accessible name: what the keys are a legend for ("Flood
   * zones"). Required, because a list of colours with no subject is not a
   * legend.
   */
  readonly label: string;

  /** The keys, as `KeyInfo` elements. Each renders as an `<li>`. */
  readonly children?: ReactNode;

  /**
   * A row that wraps, or a column.
   *
   * @default horizontal
   */
  readonly orientation?: KeyInfoVariants["orientation"];
}

export type { IKeyInfoListProps, IKeyInfoProps, KeyInfoColor, KeyInfoTone };
