"use client";

import { type ReactElement } from "react";

import { skeletonStyles } from "./styles";
import type { ISkeletonGroupProps, ISkeletonProps } from "./types";

/**
 * A placeholder shape that stands in for content while it loads: a rectangle,
 * a circle for an avatar, or lines of text, with a sheen that moves from the
 * top left to the bottom right. Put skeletons in a `SkeletonGroup`, which
 * tells assistive technology the region is loading.
 *
 * @remarks
 * ### Why a skeleton is hidden from assistive technology
 *
 * A placeholder has no content, so announcing each one ("image", "image",
 * "image") would be noise. Every `Skeleton` is `aria-hidden`, and the
 * `SkeletonGroup` around them carries the state: `aria-busy` on the region
 * and one polite "Loading" status message. A skeleton outside a group is
 * silent, so the loading state then has to be announced some other way.
 *
 * ### Why reduced motion gets a solid fill
 *
 * The sheen is the only motion, and it is not needed to understand that
 * something is loading: the shapes say it. Under
 * `prefers-reduced-motion: reduce` the animation is removed and the
 * placeholder is a still `--surface-sunken` block (2.3.3).
 *
 * ### When to use `ProgressBar` instead
 *
 * When the wait has a measurable amount done, or is long enough that the user
 * needs to know it is still going. A skeleton is for the short wait before
 * content appears in place.
 *
 * @example
 * ```tsx
 * <SkeletonGroup
 *   loading={isLoading}
 *   placeholder={<><Skeleton shape="circle" /><Skeleton shape="text" lines={2} /></>}
 * >
 *   <Profile user={user} />
 * </SkeletonGroup>
 * ```
 *
 * @a11y Renders a `<div>` with `aria-hidden="true"`, or a stack of them for
 * `text`. No interaction and no accessible name: the surrounding
 * `SkeletonGroup` announces the loading state. The sheen is removed under
 * reduced motion, and the outline is redrawn in forced-colors mode, where
 * the gradient fill is removed. WCAG 1.3.1, 2.2.2, 2.3.1, 2.3.3, 4.1.3.
 *
 * @see packages/ui/src/components/alerts/skeleton/SkeletonSpec.yaml
 * @see apps/retrojb-storybook/src/stories/alerts/Skeleton.stories.tsx
 * @see apps/retrojb-storybook/src/stories/alerts/Skeleton.mdx
 * @see apps/retrojb-storybook/src/stories/alerts/accessibilityDocs/SkeletonAccessibility.mdx
 * @see packages/ui/src/components/alerts/progressBar/ProgressBarSpec.yaml
 *
 * @public
 */
const Skeleton = ({
  shape,
  size,
  lines = 3,
  className,
  ...props
}: ISkeletonProps): ReactElement => {
  const slots = skeletonStyles({ shape, size });

  if (shape === "text") {
    const count = Math.max(1, Math.floor(lines));
    return (
      <div
        aria-hidden="true"
        className={slots.lines({ class: className })}
        {...props}
      >
        {Array.from({ length: count }, (_, index) => (
          <div key={index} className={slots.shape()} />
        ))}
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={slots.shape({ class: className })}
      {...props}
    />
  );
};

/**
 * The region a set of `Skeleton`s stands in for. While `loading` it shows
 * `placeholder`, sets `aria-busy` and announces `label` once, politely; then
 * it shows `children`.
 *
 * @public
 */
const SkeletonGroup = ({
  loading = true,
  placeholder,
  children,
  label = "Loading",
  className,
  ...props
}: ISkeletonGroupProps): ReactElement => {
  const slots = skeletonStyles();

  return (
    <div
      aria-busy={loading}
      className={slots.group({ class: className })}
      {...props}
    >
      {/*
       * Always in the DOM, so a screen reader registers the live region
       * before its text changes. Empty once loaded: the content that appears
       * speaks for itself.
       */}
      <span role="status" className="sr-only">
        {loading ? label : ""}
      </span>
      {loading ? placeholder : children}
    </div>
  );
};

export { Skeleton, SkeletonGroup };
