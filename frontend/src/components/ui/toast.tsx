"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Info,
  X,
} from "lucide-react";
import { cn } from "@/lib/format";
import { MOTION_TRANSITION } from "@/lib/motion";

export type ToastVariant = "info" | "success" | "warning" | "danger";

export interface ToastInput {
  title: string;
  description?: string;
  variant?: ToastVariant;
  durationMs?: number;
}

interface ToastItem extends ToastInput {
  id: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  toast: (input: ToastInput) => void;
  dismiss: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const toastStyles: Record<
  ToastVariant,
  { border: string; iconColor: string; label: string; Icon: typeof Info }
> = {
  info: {
    border: "border-secondary-strong",
    iconColor: "text-secondary-strong",
    label: "Notice",
    Icon: Info,
  },
  success: {
    border: "border-success",
    iconColor: "text-success",
    label: "Success",
    Icon: CheckCircle2,
  },
  warning: {
    border: "border-warning",
    iconColor: "text-warning",
    label: "Warning",
    Icon: AlertTriangle,
  },
  danger: {
    border: "border-danger",
    iconColor: "text-danger",
    label: "Error",
    Icon: AlertCircle,
  },
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const timersRef = useRef<Map<string, number>>(new Map());
  const counterRef = useRef(0);

  const dismiss = useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback(
    ({ title, description, variant = "info", durationMs = 5000 }: ToastInput) => {
      counterRef.current += 1;
      const id = `toast-${counterRef.current}`;

      setToasts((prev) => [...prev, { id, title, description, variant }]);

      if (durationMs > 0) {
        const timer = window.setTimeout(() => {
          dismiss(id);
        }, durationMs);
        timersRef.current.set(id, timer);
      }
    },
    [dismiss]
  );

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.clear();
    };
  }, []);

  return (
    <ToastContext.Provider value={{ toast, dismiss }}>
      {children}

      <div
        aria-live="polite"
        aria-relevant="additions text"
        className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex flex-col gap-2 sm:left-auto sm:right-6 sm:w-full sm:max-w-sm"
      >
        <AnimatePresence initial={false}>
          {toasts.map((item) => {
            const style = toastStyles[item.variant];
            const Icon = style.Icon;
            return (
              <motion.div
                key={item.id}
                role={item.variant === "danger" ? "alert" : "status"}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={MOTION_TRANSITION.fast}
                className={cn(
                  "pointer-events-auto flex items-start gap-3 rounded-card border bg-surface p-3 text-foreground shadow-overlay",
                  style.border
                )}
              >
                <Icon
                  className={cn("mt-0.5 h-5 w-5 shrink-0", style.iconColor)}
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <p className={cn("text-caption font-semibold", style.iconColor)}>
                    {style.label}
                  </p>
                  <p className="text-small font-semibold text-foreground">
                    {item.title}
                  </p>
                  {item.description ? (
                    <p className="mt-0.5 text-caption text-foreground-muted">
                      {item.description}
                    </p>
                  ) : null}
                </div>
                <button
                  type="button"
                  onClick={() => dismiss(item.id)}
                  aria-label="Dismiss notification"
                  className="inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-control text-foreground-muted transition-colors hover:bg-muted hover:text-foreground"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used inside ToastProvider.");
  }
  return context;
}
