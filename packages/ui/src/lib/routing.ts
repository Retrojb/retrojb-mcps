const SCHEME = /^[a-z][a-z0-9+.-]*:/i;

interface IRoutingCandidate {
  readonly href?: string | undefined;
  readonly target?: string | undefined;
  readonly download?: unknown;
}

/**
 * Whether a link should go through the router the app registered with
 * `RetroUIProvider`, or render as a plain `<a>`.
 *
 * A router can only navigate within its own app, so only an in-app path is
 * handed to it. Everything else keeps the browser's own behaviour: a URL with a
 * scheme (`https:`, `mailto:`, `tel:`), a protocol-relative URL (`//cdn.test`),
 * a bare fragment (`#top`), a link that opens somewhere other than this
 * window (`target="_blank"`), and a download.
 *
 * No directive: this is a pure function, callable from a server component.
 *
 * @internal
 */
const shouldUseRouter = ({
  href,
  target,
  download,
}: IRoutingCandidate): boolean => {
  if (typeof href !== "string" || href.length === 0) return false;
  if (SCHEME.test(href) || href.startsWith("//") || href.startsWith("#")) {
    return false;
  }
  if (target !== undefined && target !== "" && target !== "_self") return false;
  return download === undefined || download === false;
};

export { shouldUseRouter };
export type { IRoutingCandidate };
