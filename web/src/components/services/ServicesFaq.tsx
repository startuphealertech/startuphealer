"use client";

import { useId, useState } from "react";

// FAQ accordion of the approved design: numbered questions, all closed by default, animated open/close
// (grid-rows), keyboard accessible (each question is a real <button> with aria-expanded / aria-controls).
// Answers stay in the HTML, so crawlers see them. Used by /services and /faq.
export default function ServicesFaq({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number[]>([]);
  const base = useId();
  const toggle = (i: number) => setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]));
  return (
    <div className="acc">
      {faqs.map((f, i) => {
        const isOpen = open.includes(i);
        const btnId = `${base}-q${i}`;
        const panelId = `${base}-a${i}`;
        return (
          <div key={f.q} className={`acc-i${isOpen ? " open" : ""}`}>
            <h3>
              <button type="button" className="acc-b" id={btnId} aria-expanded={isOpen} aria-controls={panelId} onClick={() => toggle(i)}>
                <span className="acc-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="acc-q">{f.q}</span>
                <span className="acc-x" aria-hidden="true" />
              </button>
            </h3>
            <div className="acc-p" id={panelId} role="region" aria-labelledby={btnId}>
              <div>
                <p>{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
