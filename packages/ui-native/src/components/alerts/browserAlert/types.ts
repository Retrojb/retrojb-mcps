/**
 * Props of the native `BrowserAlert`.
 *
 * @public
 */
interface INativeBrowserAlertProps {
  /** Whether the alert is showing. The caller owns it and sets it from `onOpenChange`. */
  readonly open: boolean;
  /** The title. Required, as on the web. */
  readonly title: string;
  /** The message. A string, because the system alert takes no other content. */
  readonly children?: string;
  /** What the confirm button says. @default OK */
  readonly confirmLabel?: string;
  /** Runs when the confirm button is pressed. The alert closes either way. */
  readonly onConfirm?: () => void;
  /** Adds a cancel button with this label, which makes it a confirmation. */
  readonly cancelLabel?: string;
  /** Runs when the cancel button is pressed. */
  readonly onCancel?: () => void;
  /**
   * `danger` styles the confirm button as destructive. The other tones look the
   * same, because the system draws the alert.
   *
   * @default info
   */
  readonly tone?: "info" | "success" | "caution" | "danger";
  /** Called with `false` when the alert closes by any route. */
  readonly onOpenChange?: (open: boolean) => void;
}

export type { INativeBrowserAlertProps };
