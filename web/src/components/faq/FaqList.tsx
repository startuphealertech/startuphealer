"use client";

import { useMemo, useState } from "react";
import ServicesFaq from "@/components/services/ServicesFaq";
import Icon from "@/components/site/Icon";

type Faq = { category: string; question: string; answer: string };

// /faq: search + category filter over the FAQs, shown in the approved design's accordion.
export default function FaqList({ faqs }: { faqs: Faq[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("All");

  const categories = useMemo(() => ["All", ...Array.from(new Set(faqs.map((f) => f.category)))], [faqs]);
  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return faqs.filter((f) => (cat === "All" || f.category === cat) && (!term || `${f.question} ${f.answer}`.toLowerCase().includes(term)));
  }, [faqs, q, cat]);

  return (
    <div>
      <div className="fld fq-search">
        <div className="inp-ic">
          <Icon name="search" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search for answers…" aria-label="Search FAQs" />
        </div>
      </div>
      <div className="fq-cats" role="group" aria-label="Filter by topic">
        {categories.map((c) => (
          <button key={c} type="button" className={cat === c ? "on" : undefined} aria-pressed={cat === c} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>
      {q && (
        <p className="fq-count" role="status">
          Found {filtered.length} result(s)
        </p>
      )}
      {filtered.length === 0 ? (
        <div className="fq-empty">
          <b>No results found for “{q}”</b>
          <p>Try different keywords or book a free consultation and ask us directly.</p>
        </div>
      ) : (
        <ServicesFaq key={`${cat}|${q}`} faqs={filtered.map((f) => ({ q: f.question, a: f.answer }))} />
      )}
    </div>
  );
}
