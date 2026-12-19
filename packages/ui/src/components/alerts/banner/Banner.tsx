"use client";

import {
  ChevronDown,
  CircleAlert,
  CircleCheck,
  Info,
  TriangleAlert,
  X,
  type LucideIcon,
} from "lucide-react";
import { type ReactElement, useEffect, useId, useRef, useState } from "react";

import { useControllableState } from "../../../hooks/useControllableState";
import { Button } from "../../actions/Button";
import { Icon } from "../../content/icon";
import { ALERT_TONE_LABELS, type AlertTone } from "../tone";
import { bannerStyles } from "./styles";
import type { BannerLiveness, IBannerProps } from "./types";

/** The custom property a sticky `AppHeader` offsets itself by. */
const HEIGHT_PROPERTY = "--retrojb-banner-height";

const TONE_ICON = {
  info: Info,
  success: CircleCheck,
  caution: TriangleAlert,
  danger: CircleAlert,
} as const satisfies Record<AlertTone, LucideIcon>;

const LIVE_ROLES = {
  off: undefined,
  polite: "status",
  assertive: "alert",
} as const satisfies Record<BannerLiveness, string | undefined>;

const TABBABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** The first element after `node` in Tab order, or `null`. */
const nextTabbable = (node: HTMLElement): HTMLElement | null => {
  for (const candidate of document.querySelectorAll<HTMLElement>(TABBABLE)) {
    if (
      !node.contains(candidate) &&
      node.compareDocumentPosition(candidate) &
        Node.DOCUMENT_POSITION_FOLLOWING &&
      candidate.getClientRects().length > 0
    ) {
      return candidate;
    }
  }
  return null;
};

/**
 * A full-width notice across the top of the site, with a heading and body
 * text. Below the `md` breakpoint the body is collapsed under the heading,
 * which opens it like an accordion. It sticks to the top above the
 * `AppHeader`, can be dismissed, and can announce itself when it appears.
 *
 * @remarks
 * ### Why the body collapses below `md`
 *
 * A site notice pinned to the top of a phone screen, above a pinned header,
 * can take a third of the viewport before the page starts. Below `md` only
 * the heading shows, as a disclosure button with a chevron, the same pattern
 * as `Accordion`. The body opens on demand. From `md` up there is room, so
 * the body is always shown and the heading is plain text.
 *
 * ### Why it moves a sticky `AppHeader` down
 *
 * Two bars pinned at `top: 0` cover each other. While it is open and sticky,
 * the banner writes its height to `--retrojb-banner-height` on the document,
 * and a sticky `AppHeader` pins at that offset instead of `0`, so the header
 * sits under the banner. Render the banner before the header, as a sibling,
 * and show one sticky banner at a time.
 *
 * ### Why a live banner renders on the client
 *
 * A screen reader announces changes inside a live region it is already
 * watching. A region that arrives with its text already in it is often
 * announced by nothing, the failure `InlineAlert` describes. With `live` set,
 * the region renders first and the content one commit later.
 *
 * ### Where focus goes after a dismiss
 *
 * The close button disappears with the banner, so focus would fall back to
 * the start of the page. It moves to the next element in Tab order after the
 * banner instead, usually the first link in the header.
 *
 * ### When to use `InlineAlert` or `ToastAlert` instead
 *
 * A banner is about the whole site or session: maintenance, an outage, a
 * trial ending. A message about one part of a page belongs beside it, in an
 * `InlineAlert`. A short confirmation of something the user just did is a
 * `ToastAlert`.
 *
 * @example
 * ```tsx
 * <Banner tone="caution" title="Scheduled maintenance on Saturday">
 *   The site is read-only from 02:00 to 04:00 UTC.
 * </Banner>
 * ```
 *
 * @a11y Renders a `<section>` region landmark named by the heading, with the
 * tone's icon and a hidden tone word ("Caution:") before the heading, so the
 * tone is not carried by colour alone. Below `md` the heading holds a button
 * with `aria-expanded` and `aria-controls` that shows the body; Enter or
 * Space toggles it. From `md` up the heading is plain text and the body is
 * always shown. The close button is named by `dismissLabel`; after it, focus
 * moves to the next element in Tab order. With `live` the banner is a
 * `status` or `alert` region announced when it appears. WCAG 1.3.1, 1.4.1,
 * 1.4.3, 1.4.10, 1.4.11, 1.4.12, 2.1.1, 2.3.3, 2.4.3, 2.4.6, 2.4.7, 2.5.8,
 * 4.1.2, 4.1.3.
 *
 * @see packages/ui/src/components/alerts/banner/BannerSpec.yaml
 * @see apps/retrojb-storybook/src/stories/alerts/Banner.stories.tsx
 * @see apps/retrojb-storybook/src/stories/alerts/Banner.mdx
 * @see apps/retrojb-storybook/src/stories/alerts/accessibilityDocs/BannerAccessibility.mdx
 * @see packages/ui/src/components/alerts/inlineAlert/InlineAlertSpec.yaml
 * @see packages/ui/src/components/navigation/appHeader/AppHeaderSpec.yaml
 *
 * @public
 */
const Banner = ({
  title,
  children,
  tone = "info",
  sticky = true,
  live = "off",
  dismissible = true,
  open: openProp,
  defaultOpen = true,
  onOpenChange,
  defaultExpanded = false,
  dismissLabel = "Dismiss",
  toneLabel,
  headingLevel = 2,
  className,
  ref,
  ...props
}: IBannerProps): ReactElement | null => {
  const [open, setOpen] = useControllableState<boolean>({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const [expanded, setExpanded] = useState(defaultExpanded);

  /*
   * A live banner fills its region a frame after the region mounts, so the
   * screen reader is already watching it. Closing resets it, during render,
   * so the next open is announced too.
   */
  const [filled, setFilled] = useState(false);
  const [wasOpen, setWasOpen] = useState(open);
  if (wasOpen !== open) {
    setWasOpen(open);
    if (!open) setFilled(false);
  }
  useEffect(() => {
    if (!open || live === "off" || filled) return undefined;
    const frame = window.requestAnimationFrame(() => {
      setFilled(true);
    });
    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [open, live, filled]);
  const ready = live === "off" || filled;

  const ids = useId();
  const titleId = `${ids}-title`;
  const bodyId = `${ids}-body`;
  const hasBody = children != null && children !== false;

  const rootRef = useRef<HTMLElement | null>(null);
  const setRootRef = (node: HTMLElement | null): void => {
    rootRef.current = node;
    if (typeof ref === "function") ref(node);
    else if (ref != null)
      (ref as { current: HTMLElement | null }).current = node;
  };

  // While open and sticky, publish the banner's height for `AppHeader`.
  useEffect(() => {
    const node = rootRef.current;
    const root = document.documentElement;
    if (!open || sticky !== true || node === null) return undefined;
    const publish = (): void => {
      root.style.setProperty(HEIGHT_PROPERTY, `${String(node.offsetHeight)}px`);
    };
    publish();
    const observer = new ResizeObserver(publish);
    observer.observe(node);
    return () => {
      observer.disconnect();
      root.style.removeProperty(HEIGHT_PROPERTY);
    };
  }, [open, sticky]);

  const dismiss = (): void => {
    const node = rootRef.current;
    if (node !== null && node.contains(document.activeElement)) {
      nextTabbable(node)?.focus();
    }
    setOpen(false);
  };

  if (!open) return null;

  const slots = bannerStyles({ tone, sticky });
  const Heading = `h${String(headingLevel)}` as "h2" | "h3" | "h4";
  const toneWord = (
    <span className={slots.toneLabel()}>
      {`${toneLabel ?? ALERT_TONE_LABELS[tone]}: `}
    </span>
  );

  return (
    <section
      {...props}
      ref={setRootRef}
      aria-labelledby={ready ? titleId : undefined}
      role={live === "off" ? undefined : LIVE_ROLES[live]}
      data-tone={tone}
      className={slots.root({ class: className })}
    >
      {ready ? (
        <div className={slots.row()}>
          <Icon icon={TONE_ICON[tone]} tone={tone} className={slots.icon()} />
          <div className={slots.content()}>
            <Heading id={titleId} className={slots.heading()}>
              {hasBody ? (
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={bodyId}
                  className={slots.toggle()}
                  onClick={() => {
                    setExpanded((current) => !current);
                  }}
                >
                  <span>
                    {toneWord}
                    {title}
                  </span>
                  <Icon icon={ChevronDown} className={slots.chevron()} />
                </button>
              ) : null}
              <span className={hasBody ? slots.title() : undefined}>
                {toneWord}
                {title}
              </span>
            </Heading>
            {hasBody ? (
              <div id={bodyId} data-open={expanded} className={slots.body()}>
                {children}
              </div>
            ) : null}
          </div>
          {dismissible ? (
            <Button
              iconOnly
              intent="ghost"
              size="sm"
              startIcon={X}
              aria-label={dismissLabel}
              onClick={dismiss}
              className={slots.dismiss()}
            />
          ) : null}
        </div>
      ) : null}
    </section>
  );
};

export { Banner };
