import type { ButtonHTMLAttributes } from "react";
export interface ToggleProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "onChange" | "role" | "aria-checked"
> {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  /** Accessible name when no visible label is associated. */
  label?: string;
}
/** Switch whose knob squashes while pressed. Native button: Space and Enter toggle. */
export function Toggle({
  checked,
  onCheckedChange,
  label,
  className = "",
  disabled,
  ...props
}: ToggleProps) {
  return (
    <button
      {...props}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label ?? props["aria-label"]}
      disabled={disabled}
      className={`csp-ui-toggle ${className}`.trim()}
      onClick={(event) => {
        props.onClick?.(event);
        if (!event.defaultPrevented) onCheckedChange(!checked);
      }}
    >
      <span className="csp-ui-toggle-knob" aria-hidden="true" />
    </button>
  );
}
