/**
 * How a notice is announced when its message changes: `polite` waits for the
 * screen reader to finish, `assertive` interrupts it, `off` says nothing.
 *
 * @public
 */
type AlertLiveness = "off" | "polite" | "assertive";

export type { AlertLiveness };
