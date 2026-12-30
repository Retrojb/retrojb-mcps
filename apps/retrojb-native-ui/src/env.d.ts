declare namespace NodeJS {
  interface ProcessEnv {
    /** Show one section only: buttons, paragraph, shadows, density, overlays or probes. */
    EXPO_PUBLIC_SECTION?: string;
    /** Set the app density at start: compact, comfort or spacious. */
    EXPO_PUBLIC_DENSITY?: string;
    /** `open` presents the overlay lab bottom sheet at start. */
    EXPO_PUBLIC_SHEET?: string;
    /** Force the theme at start, so a screenshot needs no tap. */
    EXPO_PUBLIC_THEME?: string;
  }
}
