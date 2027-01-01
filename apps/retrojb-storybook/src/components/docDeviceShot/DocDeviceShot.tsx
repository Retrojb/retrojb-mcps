import { Unstyled } from "@storybook/addon-docs/blocks";
import type { ReactElement } from "react";
import styles from "./DocDeviceShot.module.css";

interface IDocDeviceShotProps {
  /** The light-theme screenshot, imported from the page's `assets` folder. */
  readonly light: string;
  /** The dark-theme screenshot. */
  readonly dark: string;
  /**
   * What the screenshots show, for the image descriptions and the caption.
   * Describe the screen, not the theme: the theme is added.
   */
  readonly description: string;
  /** The device and OS the screenshots were taken on. */
  readonly device?: string;
}

/**
 * Two simulator screenshots of a native component, light and dark, side by
 * side in a phone outline.
 *
 * ```mdx
 * import light from "./assets/Button-light.png";
 * import dark from "./assets/Button-dark.png";
 *
 * <DocDeviceShot light={light} dark={dark} description="Every intent and size" />
 * ```
 *
 * The images are made by `npm run doc-shots -w @retrojb/retrojb-native-ui`,
 * which writes them to `src/stories/<group>/nativeDocs/assets`. They are static,
 * so rerun it after any styling change to the component.
 */
const DocDeviceShot = ({
  light,
  dark,
  description,
  device = "iPhone 17 Pro simulator, Expo Go",
}: IDocDeviceShotProps): ReactElement => (
  <Unstyled>
    <figure className={styles.figure}>
      <div className={styles.row}>
        <img
          className={styles.device}
          src={light}
          alt={`${description}, light theme.`}
          loading="lazy"
        />
        <img
          className={styles.device}
          src={dark}
          alt={`${description}, dark theme.`}
          loading="lazy"
        />
      </div>
      <figcaption className={styles.caption}>
        Light and dark, on the {device}.
      </figcaption>
    </figure>
  </Unstyled>
);

export { DocDeviceShot };
export type { IDocDeviceShotProps };
