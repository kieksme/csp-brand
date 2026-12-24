import type { ButtonHTMLAttributes } from "react";
export type ProgressState = "idle" | "loading" | "success" | "error";
export interface ProgressButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "type"
> {
  state: ProgressState;
  /** 0 to 100 while `state` is "loading"; without a value the bar runs indeterminate. */
  progress?: number;
  /** Texts for the states; announced to screen readers when the state changes. */
  labels?: { loading?: string; success?: string; error?: string };
}
/**
 * Button that turns into a progress bar while it works and ends in a drawn
 * checkmark. The state is controlled by the caller; clicks are ignored unless idle.
 */
export function ProgressButton({
  state,
  progress,
  labels = {},
  className = "",
  children,
  onClick,
  ...props
}: ProgressButtonProps) {
  const text = {
    loading: labels.loading ?? "Working",
    success: labels.success ?? "Done",
    error: labels.error ?? "Failed",
  };
  const clamped =
    progress === undefined ? undefined : Math.min(100, Math.max(0, progress));
  return (
    <button
      {...props}
      type="button"
      aria-busy={state === "loading" || undefined}
      data-state={state}
      className={`csp-ui-button csp-ui-progress-button button--primary ${className}`.trim()}
      style={
        {
          "--csp-ui-progress":
            clamped === undefined ? undefined : `${clamped}%`,
          ...props.style,
        } as never
      }
      onClick={(event) => {
        if (state === "idle") onClick?.(event);
      }}
    >
      <span className="csp-ui-progress-bar" aria-hidden="true" />
      <span className="csp-ui-progress-label">
        {state === "success" && (
          <svg
            className="csp-ui-checkmark"
            viewBox="0 0 24 24"
            width="18"
            height="18"
            aria-hidden="true"
          >
            <path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1" />
          </svg>
        )}
        {state === "idle" ? children : text[state]}
      </span>
      <span className="csp-ui-visually-hidden" role="status">
        {state === "idle" ? "" : text[state]}
      </span>
    </button>
  );
}
