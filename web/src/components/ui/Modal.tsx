"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Icon from "@/components/site/Icon";

const noopSubscribe = () => () => {};
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Popup of the approved design (`.md` in components/site/site.css): blurred navy scrim, rounded white box,
 * fade/scale transition. `size="lg"` = two-column box (pass `.md-side` + `.md-main` as children),
 * `size="sm"` = narrow single-column box (login, partner enquiry).
 * Accessible: closes on Escape / scrim click / close button, locks background scroll, keeps keyboard focus
 * inside and returns it to the trigger when closed. While open, `data-modal-open` is set on <body> so other
 * popups (e.g. the lead magnet) stay out of the way. Rendered into #site-root so the design styles apply.
 */
export default function Modal({
  open,
  onClose,
  labelledBy,
  children,
  size = "lg",
  className = "",
}: {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  children: React.ReactNode;
  size?: "lg" | "sm";
  className?: string;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  // Portal target only exists in the browser: null on the server and during hydration, then #site-root
  // (rendered closed first, so the open transition can run).
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const target = mounted ? (document.getElementById("site-root") ?? document.body) : null;

  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.dataset.modalOpen = "true";

    const panel = panelRef.current;
    const t = window.setTimeout(
      () => (panel?.querySelector<HTMLElement>("input:not([type=hidden]):not([tabindex='-1']), select, textarea") ?? panel)?.focus(),
      60,
    );

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeRef.current();
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      delete document.body.dataset.modalOpen;
      previouslyFocused?.focus?.();
    };
  }, [open]);

  if (!target) return null;

  return createPortal(
    <div
      className={`md${size === "sm" ? " md-sm" : ""}${open ? " open" : ""} ${className}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
      aria-hidden={!open}
      inert={!open}
    >
      <div className="md-scrim" onClick={onClose} />
      <div className="md-box" ref={panelRef} tabIndex={-1}>
        <button className="md-x" type="button" onClick={onClose} aria-label="Close">
          <Icon name="close" size={20} />
        </button>
        {children}
      </div>
    </div>,
    target,
  );
}
