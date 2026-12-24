import type { HTMLAttributes } from "react";
import { Avatar } from "../atoms/Avatar.js";
export interface AvatarGroupPerson {
  name: string;
  src?: string;
}
export interface AvatarGroupProps extends HTMLAttributes<HTMLUListElement> {
  people: AvatarGroupPerson[];
  /** Avatars shown before the "+N" counter. Default 4. */
  max?: number;
  size?: number;
}
/**
 * Overlapping avatars that fan out on hover or keyboard focus within the group.
 * Every person stays in the accessibility tree as a list item with the name.
 */
export function AvatarGroup({
  people,
  max = 4,
  size = 40,
  className = "",
  ...props
}: AvatarGroupProps) {
  const shown = people.slice(0, max);
  const rest = people.length - shown.length;
  return (
    <ul
      {...props}
      className={`csp-ui-avatar-group ${className}`.trim()}
      style={{ "--csp-ui-avatar-size": `${size}px`, ...props.style } as never}
    >
      {shown.map((person, i) => (
        <li
          key={person.name + i}
          tabIndex={0}
          className="csp-ui-avatar-group-item"
          style={{ "--csp-ui-fan-index": i } as never}
        >
          <Avatar name={person.name} src={person.src} size={size} />
        </li>
      ))}
      {rest > 0 && (
        <li
          className="csp-ui-avatar-group-item csp-ui-avatar-group-more"
          style={{ "--csp-ui-fan-index": shown.length } as never}
        >
          <span className="csp-ui-avatar" style={{ width: size, height: size }}>
            +{rest}
          </span>
        </li>
      )}
    </ul>
  );
}
