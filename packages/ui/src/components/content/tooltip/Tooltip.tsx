"use client";

import {
  CircleAlert,
  CircleCheck,
  Info,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import {
  cloneElement,
  type CSSProperties,
  type FocusEvent,
  type PointerEvent,
  type ReactElement,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import { useControllableState } from "../../../hooks/useControllableState";
import { useIsomorphicLayoutEffect } from "../../../hooks/useIsomorphicLayoutEffect";
import { ALERT_TONE_LABELS, type AlertTone } from "../../alerts/tone";
import { Icon } from "../icon";
import { tooltipStyles } from "./styles";
import type { ITooltipProps, TooltipPlacement } from "./types";

/** The space between the trigger and the bubble, room for the nubbin, in px. */
const GAP = 8;

/** The least space kept between the bubble and the viewport edge, in px. */
const MARGIN = 8;

/** How long the bubble waits after the pointer leaves before it closes, in ms. */
const CLOSE_DELAY = 150;

/** How close the nubbin may come to a corner, so it clears the radius, in px. */
const NUBBIN_INSET = 12;

type Side = "top" | "bottom" | "left" | "right";

const OPPOSITE = {
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left",
} as const satisfies Record<Side, Side>;

const TONE_ICON = {
  info: Info,
  success: CircleCheck,
  caution: TriangleAlert,
  danger: CircleAlert,
} as const satisfies Record<AlertTone, LucideIcon>;

interface IPosition {
  readonly left: number;
  readonly top: number;
  readonly side: Side;
  readonly nubbin: number;
}

/** `start` and `end` as physical sides, for the writing direction. */
const physicalSide = (placement: TooltipPlacement, rtl: boolean): Side => {
  if (placement === "start") return rtl ? "right" : "left";
  if (placement === "end") return rtl ? "left" : "right";
  return placement;
};

const clamp = (value: number, low: number, high: number): number =>
  Math.min(Math.max(value, low), Math.max(low, high));

/**
 * Where the bubble goes: on the preferred side, or the opposite one when only
 * that has room; centred on the trigger, then shifted to stay inside the
 * viewport, with the nubbin moved back to point at the trigger's centre.
 */
const place = (
  trigger: DOMRect,
  bubble: DOMRect,
  preferred: Side,
  viewportWidth: number,
  viewportHeight: number,
): IPosition => {
  const room: Record<Side, number> = {
    top: trigger.top - GAP - MARGIN,
    bottom: viewportHeight - trigger.bottom - GAP - MARGIN,
    left: trigger.left - GAP - MARGIN,
    right: viewportWidth - trigger.right - GAP - MARGIN,
  };
  const needs = (s: Side): number =>
    s === "top" || s === "bottom" ? bubble.height : bubble.width;

  const flipped = OPPOSITE[preferred];
  const side =
    room[preferred] < needs(preferred) && room[flipped] >= needs(flipped)
      ? flipped
      : preferred;

  if (side === "top" || side === "bottom") {
    const centre = trigger.left + trigger.width / 2;
    const left = clamp(
      centre - bubble.width / 2,
      MARGIN,
      viewportWidth - MARGIN - bubble.width,
    );
    return {
      side,
      left,
      top:
        side === "top"
          ? trigger.top - GAP - bubble.height
          : trigger.bottom + GAP,
      nubbin: clamp(centre - left, NUBBIN_INSET, bubble.width - NUBBIN_INSET),
    };
  }

  const centre = trigger.top + trigger.height / 2;
  const top = clamp(
    centre - bubble.height / 2,
    MARGIN,
    viewportHeight - MARGIN - bubble.height,
  );
  return {
    side,
    top,
    left:
      side === "left" ? trigger.left - GAP - bubble.width : trigger.right + GAP,
    nubbin: clamp(centre - top, NUBBIN_INSET, bubble.height - NUBBIN_INSET),
  };
};

/**
 * A short text hint that appears beside a control on hover or keyboard focus,
 * with a nubbin pointing at it. It is neutral by default; `tone="info"`,
 * `"success"`, `"caution"` or `"danger"` adds a coloured edge, an icon and a
 * spoken tone word for a hint with a meaning.
 *
 * @remarks
 * ### Why it uses the popover API
 *
 * A tooltip inside a scrolling panel, a card with `overflow: hidden` or a
 * modal dialog would be clipped or covered if it were positioned in place.
 * `popover="manual"` puts the bubble in the top layer, above every `z-index`
 * and outside every clip, while it stays in the trigger's subtree so React
 * events and `aria-describedby` work as usual. Its position is measured from
 * the trigger and set as `position: fixed` coordinates, and is measured again
 * on scroll and resize while it is open.
 *
 * ### Why it flips and shifts
 *
 * `placement` is a preference. When the preferred side has no room in the
 * viewport and the opposite side has, the bubble flips. It is then shifted
 * along the edge to stay 8px inside the viewport, and the nubbin moves the
 * other way, so it still points at the centre of the trigger.
 *
 * ### Why it stays open while the pointer is on it
 *
 * WCAG 1.4.13 asks that content shown on hover can itself be hovered, so a
 * user with screen magnification can move over to read it. Leaving the
 * trigger starts a 150ms grace period; reaching the bubble in that time keeps
 * it open. Escape closes it without moving the pointer or focus.
 *
 * ### Why the tone is spoken as a word
 *
 * The coloured edge and the icon show the tone; neither reaches a screen
 * reader. A hidden "Caution:" before the text does, using the same words as
 * the alerts. A neutral tooltip has no word, because it has no tone to report.
 *
 * ### When to use `InlineAlert` instead
 *
 * Only hover and focus show a tooltip, and touch users rarely find it. A
 * message the user needs, an error or a warning about the page, belongs in
 * the page.
 *
 * @example
 * ```tsx
 * <Tooltip content="Copies the link to your clipboard">
 *   <Button text="Share" />
 * </Tooltip>
 * ```
 *
 * @a11y Renders the trigger inside a `<span>`, followed by a `<span>` with
 * `role="tooltip"` whose id is appended to the trigger's `aria-describedby`,
 * or to its `aria-labelledby` with `relationship="label"`. Keyboard focus
 * opens it at once and blur closes it; Escape closes it from anywhere. The
 * pointer can move onto it without it closing. A toned bubble adds an icon and
 * a hidden tone word, so colour is not the only cue. Text is 20.31 / 13.46:1
 * on the overlay surface, and the edge clears 3:1. It stays inside a 320px
 * viewport. WCAG 1.3.1, 1.4.1, 1.4.3, 1.4.10, 1.4.11, 1.4.13, 2.1.1, 2.4.7,
 * 4.1.2.
 *
 * @see packages/ui/src/components/content/tooltip/TooltipSpec.yaml
 * @see apps/retrojb-storybook/src/stories/content/Tooltip.stories.tsx
 * @see apps/retrojb-storybook/src/stories/content/Tooltip.mdx
 * @see apps/retrojb-storybook/src/stories/content/accessibilityDocs/TooltipAccessibility.mdx
 * @see packages/ui/src/components/alerts/inlineAlert/InlineAlertSpec.yaml
 *
 * @public
 */
const Tooltip = ({
  content,
  children,
  placement = "top",
  tone,
  relationship = "description",
  delay = 300,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  toneLabel,
  rootClassName,
  className,
  id,
  style,
  ref,
  ...props
}: ITooltipProps): ReactElement => {
  const [open, setOpen] = useControllableState({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });

  const generatedId = useId();
  const bubbleId = id ?? `${generatedId}-tooltip`;

  const rootRef = useRef<HTMLSpanElement>(null);
  const bubbleRef = useRef<HTMLSpanElement | null>(null);
  const setBubbleRef = useCallback(
    (node: HTMLSpanElement | null): void => {
      bubbleRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref != null)
        (ref as { current: HTMLSpanElement | null }).current = node;
    },
    [ref],
  );

  /*
   * Three reasons to be open, tracked separately, so moving the pointer away
   * does not close a bubble the keyboard opened, and the reverse. The bubble
   * is open while any of them holds.
   */
  const hovered = useRef(false);
  const focused = useRef(false);
  const touched = useRef(false);

  // The latest `open`, read by timers that outlive the render that set them.
  const openRef = useRef(open);
  useIsomorphicLayoutEffect(() => {
    openRef.current = open;
  }, [open]);

  const timer = useRef<number | undefined>(undefined);
  const request = useCallback(
    (next: boolean, wait: number): void => {
      window.clearTimeout(timer.current);
      const apply = (): void => {
        if (next !== openRef.current) setOpen(next);
      };
      if (wait <= 0) apply();
      else timer.current = window.setTimeout(apply, wait);
    },
    [setOpen],
  );
  const settle = useCallback(
    (wait: number): void => {
      request(hovered.current || focused.current || touched.current, wait);
    },
    [request],
  );
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handlePointerEnter = (event: PointerEvent<HTMLSpanElement>): void => {
    // A touch also fires enter and leave around every tap; taps are handled
    // on pointerup instead.
    if (event.pointerType === "touch") return;
    hovered.current = true;
    request(true, openRef.current ? 0 : delay);
  };

  const handlePointerLeave = (event: PointerEvent<HTMLSpanElement>): void => {
    if (event.pointerType === "touch") return;
    hovered.current = false;
    settle(CLOSE_DELAY);
  };

  const handlePointerUp = (event: PointerEvent<HTMLSpanElement>): void => {
    if (event.pointerType !== "touch") return;
    touched.current = true;
    request(true, 0);
  };

  const handleFocus = (event: FocusEvent<HTMLSpanElement>): void => {
    // Keyboard and programmatic focus only. A mouse click focuses a button
    // too, and the pointer is already handled by hover.
    if (!event.target.matches(":focus-visible")) return;
    focused.current = true;
    request(true, 0);
  };

  const handleBlur = (event: FocusEvent<HTMLSpanElement>): void => {
    if (
      event.relatedTarget instanceof Node &&
      event.currentTarget.contains(event.relatedTarget)
    ) {
      return;
    }
    focused.current = false;
    touched.current = false;
    settle(0);
  };

  // While open: Escape closes it, and a tap outside closes a tapped one.
  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== "Escape") return;
      // The first Escape closes the tooltip; a dialog around it waits for the
      // next one.
      event.preventDefault();
      hovered.current = false;
      focused.current = false;
      touched.current = false;
      request(false, 0);
    };
    const onPointerDown = (event: globalThis.PointerEvent): void => {
      if (
        event.target instanceof Node &&
        rootRef.current?.contains(event.target) === true
      ) {
        return;
      }
      touched.current = false;
      settle(0);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, request, settle]);

  const [position, setPosition] = useState<IPosition | null>(null);

  // Show or hide the popover, and keep the bubble beside the trigger.
  useIsomorphicLayoutEffect(() => {
    const bubble = bubbleRef.current;
    const root = rootRef.current;
    if (bubble === null || root === null) return undefined;
    if (typeof bubble.showPopover !== "function") return undefined;

    if (!open) {
      if (bubble.matches(":popover-open")) bubble.hidePopover();
      return undefined;
    }
    if (!bubble.matches(":popover-open")) bubble.showPopover();

    const measure = (): void => {
      const rtl = window.getComputedStyle(root).direction === "rtl";
      setPosition(
        place(
          root.getBoundingClientRect(),
          bubble.getBoundingClientRect(),
          physicalSide(placement, rtl),
          document.documentElement.clientWidth,
          window.innerHeight,
        ),
      );
    };
    measure();

    window.addEventListener("resize", measure);
    // Capture, so scrolling any ancestor of the trigger moves the bubble too.
    window.addEventListener("scroll", measure, true);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
    };
  }, [open, placement, content, tone]);

  const side = position?.side ?? physicalSide(placement, false);
  const slots = tooltipStyles({ tone, side });
  const toned = tone != null && tone !== "neutral";

  const attribute =
    relationship === "label" ? "aria-labelledby" : "aria-describedby";
  const own = (children.props as Record<string, unknown>)[attribute];
  const trigger = cloneElement(
    children as ReactElement<Record<string, unknown>>,
    {
      [attribute]: [typeof own === "string" ? own : null, bubbleId]
        .filter((v): v is string => v !== null && v.length > 0)
        .join(" "),
    },
  );

  return (
    <span
      ref={rootRef}
      className={slots.root({ class: rootClassName })}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerUp={handlePointerUp}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      {trigger}
      <span
        {...props}
        ref={setBubbleRef}
        id={bubbleId}
        role="tooltip"
        popover="manual"
        data-side={side}
        data-tone={tone ?? "neutral"}
        data-surface="overlay"
        className={slots.bubble({ class: className })}
        style={
          {
            ...style,
            left: position?.left ?? 0,
            top: position?.top ?? 0,
            "--tooltip-nubbin": `${String(position?.nubbin ?? NUBBIN_INSET)}px`,
          } as CSSProperties
        }
      >
        {toned ? (
          <Icon
            icon={TONE_ICON[tone]}
            tone={tone}
            size="sm"
            className={slots.icon()}
          />
        ) : null}
        <span className={slots.content()}>
          {toned ? (
            <span className={slots.toneLabel()}>
              {`${toneLabel ?? ALERT_TONE_LABELS[tone]}: `}
            </span>
          ) : null}
          {content}
        </span>
        <span aria-hidden="true" className={slots.nubbin()} />
      </span>
    </span>
  );
};

export { Tooltip };
