import { useCallback, useEffect, useRef, useState } from "react";
export interface Toast {
  id: string;
  title: string;
  text?: string;
  tone?: "neutral" | "success" | "warning" | "danger";
}
export interface ToastStackProps {
  toasts: Toast[];
  onDismiss: (id: string) => void;
  /** Accessible label of the dismiss button. */
  dismissLabel?: string;
}
const VISIBLE = 4;
/** Stacked notifications, newest in front; older ones peek out behind. A polite live region. */
export function ToastStack({
  toasts,
  onDismiss,
  dismissLabel = "Dismiss",
}: ToastStackProps) {
  const shown = toasts.slice(-VISIBLE);
  return (
    <div
      className="csp-ui-toasts"
      role="region"
      aria-label="Notifications"
      aria-live="polite"
    >
      {shown.map((toast, i) => (
        <div
          key={toast.id}
          role="status"
          className={`csp-ui-toast csp-ui-toast--${toast.tone ?? "neutral"}`}
          style={{ "--csp-ui-toast-depth": shown.length - 1 - i } as never}
        >
          <div>
            <strong>{toast.title}</strong>
            {toast.text && <p>{toast.text}</p>}
          </div>
          <button
            type="button"
            className="csp-ui-toast-close"
            aria-label={dismissLabel}
            onClick={() => onDismiss(toast.id)}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
/** State for a `ToastStack`: `push` adds a toast and removes it after `durationMs`. */
export function useToasts(durationMs = 5000) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>());
  const dismiss = useCallback((id: string) => {
    clearTimeout(timers.current.get(id));
    timers.current.delete(id);
    setToasts((list) => list.filter((toast) => toast.id !== id));
  }, []);
  const push = useCallback(
    (toast: Omit<Toast, "id">) => {
      const id = Math.random().toString(36).slice(2);
      setToasts((list) => [...list, { ...toast, id }]);
      timers.current.set(
        id,
        setTimeout(() => dismiss(id), durationMs),
      );
      return id;
    },
    [dismiss, durationMs],
  );
  useEffect(() => {
    const active = timers.current;
    return () => active.forEach(clearTimeout);
  }, []);
  return { toasts, push, dismiss };
}
