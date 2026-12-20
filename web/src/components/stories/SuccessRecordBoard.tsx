"use client";

import { useEffect, useRef, useState } from "react";
import { FaCheck, FaChevronDown } from "react-icons/fa";
import { recordStages, type Story } from "@/data/stories";

const PAGE_SIZE = 5;
const cormorant = { fontFamily: "var(--font-cormorant)" };
const sans = { fontFamily: "var(--font-inter), ui-sans-serif, system-ui, sans-serif" };

type Tab = "consultation" | "success";

// Tabbed record board: Consultation / Success Record, "Service" dropdown filter, Load more.
export default function SuccessRecordBoard({ stories }: { stories: Story[] }) {
  const [tab, setTab] = useState<Tab>("consultation");
  const [service, setService] = useState("All");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const options = ["All", ...new Set(stories.map((s) => s.category))];
  // Every story here is a completed engagement, so both tabs list the same records.
  const rows = stories.filter((s) => service === "All" || s.category === service);
  const shown = rows.slice(0, visible);
  const remaining = rows.length - shown.length;

  const choose = (v: string) => {
    setService(v);
    setVisible(PAGE_SIZE);
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Records"
        style={cormorant}
        className="relative z-20 mx-5 flex max-w-md justify-center overflow-hidden rounded-full bg-gradient-to-r from-[#DC91FF] via-[#B993E7] to-[#ABCDD2] p-2 shadow-md"
      >
        {(
          [
            ["consultation", "Consultation Record"],
            ["success", "Success Record"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tab === key}
            onClick={() => {
              setTab(key);
              setVisible(PAGE_SIZE);
            }}
            className={`flex-1 cursor-pointer rounded-full py-2 text-sm font-bold text-black transition-all duration-300 sm:text-[18px] ${
              tab === key ? "bg-gradient-to-b from-gray-300 via-white to-white" : "bg-transparent"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="relative z-10 -mt-6 rounded-3xl border border-gray-400 bg-white">
        {/* Column headers */}
        <div className="grid grid-cols-12 gap-4 border-b border-gray-400 px-2 pt-10 text-xs font-semibold text-gray-600 sm:text-base">
          <div className="hidden justify-center whitespace-nowrap rounded-t-lg p-3 text-center lg:col-span-1 lg:block">S No.</div>
          <div className="col-span-4 flex items-center justify-center rounded-t-lg bg-black p-3 text-center text-white lg:col-span-3">COMPANY</div>
          <ServiceFilter options={options} value={service} onChange={choose} />
          <div
            style={cormorant}
            className="col-span-4 flex items-center justify-center rounded-t-lg bg-[#F4B7B7] p-3 px-3 text-center text-[13px] font-bold text-black sm:col-span-5 sm:text-[18px]"
          >
            Key Deliverables
          </div>
        </div>

        <ol role="tabpanel" aria-label={tab === "consultation" ? "Consultation Record" : "Success Record"}>
          {shown.map((s, i) => (
            <li key={s.slug} className="group m-2 mb-3 grid grid-cols-12 transition-all duration-200 last:mb-2 hover:-translate-y-0.5">
              <div className="mt-[30px] hidden text-center lg:col-span-1 lg:block">{i + 1}</div>
              {/* Display-only record card (no navigation) */}
              <div className="relative col-span-12 overflow-hidden rounded-lg border border-gray-400 bg-white shadow-md group-hover:shadow-lg group-hover:ring-1 group-hover:ring-black/5 lg:col-span-11">
                <div className="grid grid-cols-12 items-stretch border-b border-gray-100 px-2 pb-3 pt-7 lg:min-h-[90px] lg:grid-cols-11 lg:py-3">
                  <div className="absolute left-0 top-0 rounded-ee-lg bg-black px-2 py-0.5 text-[11px] font-medium text-white lg:hidden">{i + 1}.</div>
                  {s.industry && (
                    <div className="absolute right-0 top-0 rounded-bl-lg rounded-tr-lg bg-black px-2 py-0.5 text-[11px] font-medium capitalize text-white">
                      {s.industry}
                    </div>
                  )}
                  <div className="col-span-4 flex min-w-0 items-center border-r border-r-gray-300 py-2 pr-1 text-left lg:col-span-3">
                    <h3 style={sans} className="min-w-0 break-words text-left text-xs font-semibold leading-tight text-black lg:text-base lg:font-bold">{s.company}</h3>
                  </div>
                  <div className="col-span-4 flex min-w-0 items-center justify-center border-r border-r-gray-300 px-1 py-2 sm:col-span-3">
                    <div className="min-w-0 break-words text-center text-xs font-semibold text-black min-[360px]:text-[13px] lg:text-[15px] lg:font-bold">{s.category}</div>
                  </div>
                  <div className="col-span-4 flex min-w-0 flex-wrap items-start gap-1 py-2 pl-2 sm:col-span-5">
                    {s.services.map((d) => (
                      <span key={d} className="rounded-md border border-gray-300 px-2.5 py-0.5 text-[8px] font-medium text-black lg:text-[10px] lg:font-semibold">
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-12 items-center justify-between border-t border-t-gray-300 bg-[#F8F8F8] px-2 py-3 lg:grid-cols-11">
                  <div className="col-span-2 text-center text-[10px] font-bold uppercase text-black sm:col-span-3 sm:text-xs lg:col-span-2 lg:text-sm">status</div>
                  <div className="col-span-10 grid grid-cols-5 gap-1 text-center sm:col-span-9 sm:gap-2 lg:col-span-9">
                    {recordStages.map((stage) => (
                      <div key={stage} className="flex flex-col items-center">
                        <span className="flex h-[13px] w-[13px] items-center justify-center rounded-full bg-brand-gradient text-[7px] text-white lg:h-[18px] lg:w-[18px] lg:text-[9px]" aria-hidden>
                          <FaCheck />
                        </span>
                        <span className="mt-1 text-[7px] font-semibold leading-tight text-black min-[360px]:text-[8px] sm:text-[10px] md:text-[12px] lg:text-[13px]">{stage}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>

        {remaining > 0 && (
          <div className="flex justify-center py-4">
            <button
              type="button"
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="cursor-pointer rounded-lg bg-black px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-800"
            >
              Load more ({remaining} more)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function ServiceFilter({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative col-span-4 flex items-center gap-1 rounded-t-lg bg-black px-1 py-1 text-white sm:col-span-3 sm:px-3">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex flex-1 cursor-pointer select-none items-center justify-center gap-2 text-center leading-none outline-none focus-visible:ring-2 focus-visible:ring-white/40"
      >
        <div>
          <span className="uppercase">Service</span>
          <br className="block xl:hidden" />{" "}
          <span style={cormorant} className="text-[13px] font-bold sm:text-[18px]">
            {value}
          </span>
        </div>
        <FaChevronDown className={`shrink-0 text-[10px] transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open && (
        <ul role="listbox" aria-label="Filter by service" className="absolute left-0 right-0 top-full z-30 mt-1 overflow-hidden rounded-lg border border-gray-300 bg-white py-1 text-sm text-black shadow-lg">
          {options.map((o) => (
            <li key={o} role="option" aria-selected={o === value}>
              <button
                type="button"
                onClick={() => {
                  onChange(o);
                  setOpen(false);
                }}
                className={`block w-full cursor-pointer px-3 py-2 text-left hover:bg-gray-100 ${o === value ? "font-bold" : ""}`}
              >
                {o}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
