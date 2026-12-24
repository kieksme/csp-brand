import type { HTMLAttributes } from "react";
export interface SkeletonProps extends HTMLAttributes<HTMLSpanElement> {
  /** CSS width, for example "8rem" or "60%". Default: full width. */
  width?: string | number;
  /** CSS height. Default: one line of text. */
  height?: string | number;
  /** Round shape, for avatars. */
  isCircle?: boolean;
}
/** Placeholder block with a soft shimmer. Decorative: hidden from assistive technology. */
export function Skeleton({
  width,
  height,
  isCircle = false,
  className = "",
  style,
  ...props
}: SkeletonProps) {
  return (
    <span
      {...props}
      aria-hidden="true"
      className={`csp-ui-skeleton ${isCircle ? "csp-ui-skeleton--circle" : ""} ${className}`.trim()}
      style={{ width, height, ...style }}
    />
  );
}
