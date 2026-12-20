"use client";

import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { IconButton } from "./IconButton";

interface AccessibleDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  /** Hide the visual title while keeping it available to screen readers. */
  hideTitle?: boolean;
  children: ReactNode;
  className?: string;
  /** Extra controls rendered beside the close button (e.g. previous / next). */
  toolbar?: ReactNode;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Modal dialog with focus trap, Escape-to-close, body scroll lock and focus
 * restoration to the element that opened it. Rendered in a portal so it is
 * never clipped by ancestor overflow.
 */
export function AccessibleDialog({
  open,
  onClose,
  title,
  hideTitle,
  children,
  className,
  toolbar,
}: AccessibleDialogProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      onCloseRef.current();
      return;
    }
    if (event.key !== "Tab" || !panelRef.current) return;
    const focusable = Array.from(
      panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)
    ).filter((el) => el.offsetParent !== null || el === document.activeElement);
    if (focusable.length === 0) {
      event.preventDefault();
      panelRef.current.focus();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }, []);

  useEffect(() => {
    if (!open) return;

    // Remember whatever opened the dialog. Keep an earlier target if the
    // active element is already the body (e.g. programmatic open).
    const opener = document.activeElement as HTMLElement | null;
    if (opener && opener !== document.body) {
      restoreRef.current = opener;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown, true);

    // Move focus into the dialog after mount.
    const raf = window.requestAnimationFrame(() => {
      if (!panelRef.current) return;
      const target =
        panelRef.current.querySelector<HTMLElement>("[data-autofocus]") ||
        panelRef.current;
      target.focus();
    });

    return () => {
      window.cancelAnimationFrame(raf);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown, true);
      // Restore focus only if the previously focused element is still in the DOM.
      const restoreTarget = restoreRef.current;
      restoreRef.current = null;
      if (restoreTarget && document.contains(restoreTarget)) {
        restoreTarget.focus({ preventScroll: true });
      }
    };
  }, [open, handleKeyDown]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="absolute inset-0 bg-[#0c0c0e]/[0.85] backdrop-blur-sm"
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className={
          className ||
          "relative z-10 flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-soft-lg outline-none"
        }
      >
        <div className="flex items-center justify-between gap-3 border-b border-line bg-white px-4 py-3 sm:px-6">
          <h2
            className={
              hideTitle
                ? "sr-only"
                : "text-base font-semibold text-content sm:text-lg"
            }
          >
            {title}
          </h2>
          {hideTitle && (
            <span aria-hidden="true" className="text-sm font-medium text-content-secondary">
              {title}
            </span>
          )}
          <div className="flex items-center gap-2">
            {toolbar}
            <IconButton
              label="Close dialog"
              onClick={onClose}
              variant="ghost"
              data-autofocus
              className="h-10 w-10"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </IconButton>
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-auto bg-surface-secondary">
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}
