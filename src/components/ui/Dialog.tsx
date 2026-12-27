import { useEffect, useRef, type ReactNode } from 'react';

interface DialogShellProps {
  open: boolean;
  onClose: () => void;
  id?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  /** Layout classes applied inside the dialog ONLY when open (never sets display on closed <dialog>) */
  layoutClassName?: string;
  panelClassName?: string;
  children: ReactNode;
}

/**
 * Native <dialog> primitive following modern-web-guidance:
 * - Never sets `display` on the <dialog> element itself so UA closed state holds.
 * - showModal() for focus containment, Esc handling, inert page & ::backdrop.
 * - Safe pointer-down/up outside-bounds light-dismiss fallback (for Safari lacking closedby).
 * - overscroll-behavior: contain handled in index.css on :modal & ::backdrop.
 */
export function DialogShell({
  open,
  onClose,
  id,
  ariaLabel,
  ariaLabelledBy,
  layoutClassName = 'flex items-center justify-center p-4',
  panelClassName = '',
  children,
}: DialogShellProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const isOutsidePanel = (e: React.PointerEvent<HTMLDialogElement>) => {
    const panel = panelRef.current;
    if (!panel) return e.target === dialogRef.current;
    const r = panel.getBoundingClientRect();
    return (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    );
  };

  return (
    <dialog
      id={id}
      ref={dialogRef}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onPointerDown={(e) => {
        pressedOutsideRef.current = isOutsidePanel(e);
      }}
      onPointerUp={(e) => {
        if (pressedOutsideRef.current && isOutsidePanel(e)) {
          onClose();
        }
        pressedOutsideRef.current = false;
      }}
      className="gl-dialog fixed inset-0 w-full h-full m-0"
    >
      {open && (
        <div className={`w-full h-full ${layoutClassName}`}>
          <div ref={panelRef} className={panelClassName}>
            {children}
          </div>
        </div>
      )}
    </dialog>
  );
}
