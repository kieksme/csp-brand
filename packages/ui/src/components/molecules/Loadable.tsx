import type { HTMLAttributes, ReactNode } from "react";
export interface LoadableProps extends HTMLAttributes<HTMLDivElement> {
  isLoading: boolean;
  /** Shown while loading, usually made of `Skeleton` blocks with the layout of the content. */
  skeleton: ReactNode;
  /** Announced to screen readers while loading. */
  loadingLabel?: string;
  children: ReactNode;
}
/**
 * Hands a skeleton over to the real content: both occupy the same grid cell, so
 * the layout does not jump, and the content fades in as the skeleton fades out.
 */
export function Loadable({
  isLoading,
  skeleton,
  loadingLabel = "Loading",
  children,
  className = "",
  ...props
}: LoadableProps) {
  return (
    <div
      {...props}
      className={`csp-ui-loadable ${className}`.trim()}
      aria-busy={isLoading}
      data-state={isLoading ? "loading" : "ready"}
    >
      <div className="csp-ui-loadable-skeleton" aria-hidden={!isLoading}>
        {skeleton}
      </div>
      <div className="csp-ui-loadable-content" inert={isLoading}>
        {children}
      </div>
      <span className="csp-ui-visually-hidden" role="status">
        {isLoading ? loadingLabel : ""}
      </span>
    </div>
  );
}
