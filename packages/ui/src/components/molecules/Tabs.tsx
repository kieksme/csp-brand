import { useId, useRef } from "react";
import type { KeyboardEvent, ReactNode } from "react";
export interface TabItem {
  id: string;
  label: string;
  panel: ReactNode;
}
export interface TabsProps {
  items: TabItem[];
  value: string;
  onValueChange: (id: string) => void;
  /** Accessible name of the tab list. */
  label: string;
}
/**
 * Tabs with a pill that glides to the selected tab. Tabs share the width equally,
 * so the pill needs no measuring: it moves by `index * 100%`. Arrow keys, Home and
 * End move the selection (automatic activation).
 */
export function Tabs({ items, value, onValueChange, label }: TabsProps) {
  const base = useId();
  const list = useRef<HTMLDivElement>(null);
  const index = Math.max(
    0,
    items.findIndex((item) => item.id === value),
  );
  const move = (event: KeyboardEvent, to: number) => {
    event.preventDefault();
    const next = items[(to + items.length) % items.length];
    onValueChange(next.id);
    list.current
      ?.querySelectorAll<HTMLElement>('[role="tab"]')
      [(to + items.length) % items.length]?.focus();
  };
  return (
    <div className="csp-ui-tabs">
      <div
        ref={list}
        role="tablist"
        aria-label={label}
        className="csp-ui-tablist"
        style={
          {
            "--csp-ui-tab-count": items.length,
            "--csp-ui-tab-index": index,
          } as never
        }
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") move(event, index + 1);
          else if (event.key === "ArrowLeft") move(event, index - 1);
          else if (event.key === "Home") move(event, 0);
          else if (event.key === "End") move(event, items.length - 1);
        }}
      >
        <span className="csp-ui-tab-pill" aria-hidden="true" />
        {items.map((item) => (
          <button
            key={item.id}
            id={`${base}-tab-${item.id}`}
            type="button"
            role="tab"
            aria-selected={item.id === value}
            aria-controls={`${base}-panel-${item.id}`}
            tabIndex={item.id === value ? 0 : -1}
            className="csp-ui-tab"
            onClick={() => onValueChange(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item) => (
        <div
          key={item.id}
          id={`${base}-panel-${item.id}`}
          role="tabpanel"
          aria-labelledby={`${base}-tab-${item.id}`}
          hidden={item.id !== value}
          className="csp-ui-tabpanel"
        >
          {item.id === value ? item.panel : null}
        </div>
      ))}
    </div>
  );
}
