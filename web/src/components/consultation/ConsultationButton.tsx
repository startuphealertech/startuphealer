"use client";

import { openConsultation } from "./ConsultationModal";

/** Any "Book a Free Consultation"-style CTA. All instances open the same popup. */
export default function ConsultationButton({
  children = "Book a Free Consultation",
  className = "btn btn-primary",
  category,
  service,
  onClick,
}: {
  children?: React.ReactNode;
  className?: string;
  /** Pre-selects "Which service do you need?" (one of the 4 service category titles). */
  category?: string;
  /** Pre-selects a specific service, e.g. "MSME Certificate" (and its category). */
  service?: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      className={className}
      onClick={() => {
        onClick?.();
        openConsultation({ category, service });
      }}
    >
      {children}
    </button>
  );
}
