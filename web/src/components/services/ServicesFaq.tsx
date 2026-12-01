"use client";

import { useId, useState } from "react";
import { FaPlus } from "react-icons/fa";

// Accordion: one answer open at a time, animated open/close (grid-rows), keyboard accessible
// (each question is a real <button> with aria-expanded / aria-controls).
export default function ServicesFaq({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  return (
    <div className="space-y-3">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        const btnId = `${base}-q${i}`;
        const panelId = `${base}-a${i}`;
        return (
          <div key={f.q} className={`overflow-hidden rounded-2xl border bg-white transition ${isOpen ? "border-emerald-300 shadow-md" : "border-slate-200"}`}>
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-navy-900 transition hover:bg-emerald-50/60 focus-visible:bg-emerald-50 focus-visible:outline-none sm:px-6 sm:py-5"
              >
                <span>{f.q}</span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition duration-300 ${
                    isOpen ? "rotate-45 bg-emerald-600 text-white" : "bg-emerald-50 text-emerald-700"
                  }`}
                  aria-hidden
                >
                  <FaPlus size={12} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 leading-relaxed text-slate-600 sm:px-6">{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
