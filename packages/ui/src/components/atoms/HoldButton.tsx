import { useEffect, useRef, useState } from "react";
import type { ButtonHTMLAttributes } from "react";
import { Icon } from "./Icon.js";
export interface HoldButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "onClick" | "type"
> {
  /** Called once the button was held for `holdMs`. */
  onConfirm: () => void;
  /** Hold duration in milliseconds. Default 1200. */
  holdMs?: number;
  /** Visible hint under the label while idle. Also the accessible description. */
  hint?: string;
  variant?: "danger" | "primary";
}
/**
 * Confirms a risky action by holding. Pointer: press and hold; keyboard: hold
 * Space or Enter. Releasing early cancels. The fill is the progress; with reduced
 * motion a steady outline replaces the fill, the hold time stays the same.
 */
export function HoldButton({
  onConfirm,
  holdMs = 1200,
  hint = "Hold to confirm",
  variant = "danger",
  className = "",
  children,
  disabled,
  ...props
}: HoldButtonProps) {
  const [isHolding, setIsHolding] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const hintId = useRef(`csp-ui-hold-${Math.random().toString(36).slice(2)}`);
  const stop = () => {
    clearTimeout(timer.current);
    timer.current = undefined;
    setIsHolding(false);
  };
  const start = () => {
    if (disabled || timer.current) return;
    setIsHolding(true);
    timer.current = setTimeout(() => {
      timer.current = undefined;
      setIsHolding(false);
      onConfirm();
    }, holdMs);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <button
      {...props}
      type="button"
      disabled={disabled}
      aria-describedby={hintId.current}
      data-holding={isHolding || undefined}
      className={`csp-ui-button csp-ui-hold button--${variant} ${className}`.trim()}
      style={{ "--csp-ui-hold-ms": `${holdMs}ms`, ...props.style } as never}
      onPointerDown={start}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onBlur={stop}
      onKeyDown={(event) => {
        if (event.key === " " || event.key === "Enter") {
          event.preventDefault();
          if (!event.repeat) start();
        }
      }}
      onKeyUp={(event) => {
        if (event.key === " " || event.key === "Enter") stop();
      }}
    >
      <span className="csp-ui-hold-fill" aria-hidden="true" />
      <span className="csp-ui-hold-label">
        {children}
        <span id={hintId.current} className="csp-ui-hold-hint">
          {hint}
        </span>
      </span>
      <span aria-hidden="true">
        <Icon name="arrow-up-right" size={18} />
      </span>
    </button>
  );
}
