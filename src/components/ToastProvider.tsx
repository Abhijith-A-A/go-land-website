import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, X } from 'lucide-react';
import { EASE_OUT } from './ui/Motion';

export interface ToastInput {
  message: string;
  tone?: 'success' | 'info';
  actionLabel?: string;
  onAction?: () => void;
}

interface ToastItem extends ToastInput {
  id: number;
}

interface ToastContextValue {
  showToast: (toast: ToastInput) => void;
}

const ToastContext = createContext<ToastContextValue>({ showToast: () => {} });

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({
  children,
  lang = 'he',
}: {
  children: ReactNode;
  lang?: 'he' | 'en';
}) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextId = useRef(1);

  useEffect(() => {
    setToasts([]);
  }, [lang]);

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (input: ToastInput) => {
      const id = nextId.current++;
      setToasts((prev) => [...prev.slice(-2), { ...input, id }]);
      window.setTimeout(() => dismiss(id), 4200);
    },
    [dismiss]
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="false"
        className="pointer-events-none fixed inset-x-4 bottom-24 xl:bottom-8 xl:inset-x-auto xl:start-8 z-(--z-toast) flex flex-col gap-2 max-w-sm mx-auto xl:mx-0"
      >
        <AnimatePresence initial={false}>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="pointer-events-auto surface-dark flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-ink-inverse shadow-elev-2"
            >
              {t.tone === 'info' ? (
                <Info className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-vr-light" aria-hidden="true" />
              )}
              <span className="flex-1 min-w-0">{t.message}</span>
              {t.actionLabel && t.onAction && (
                <button
                  type="button"
                  onClick={() => {
                    t.onAction?.();
                    dismiss(t.id);
                  }}
                  className="pressable shrink-0 rounded-full bg-gold px-3 py-1 text-xs font-bold text-inverse min-h-8"
                >
                  {t.actionLabel}
                </button>
              )}
              <button
                type="button"
                onClick={() => dismiss(t.id)}
                aria-label={lang === 'en' ? 'Dismiss notification' : 'סגור התראה'}
                className="pressable inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink-inverse-muted hover:text-ink-inverse"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
