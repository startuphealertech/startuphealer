"use client";

import { useEffect, useRef, useState } from "react";
import { FaArrowDown } from "react-icons/fa";
import HomeIcon from "@/components/home/HomeIcons";

type Tab = { id: string; title: string; icon: string; boxText: string };

const HEADER = 64; // fixed site header (h-16)
const BAR = 60; // compact tab bar height
const SPY_OFFSET = HEADER + BAR + 60; // a section counts as "current" once its top passes this line

/**
 * Section 2 "Choose the Support You Need": the four category boxes, plus the same four links as a compact
 * sticky tab bar that appears under the header once the boxes have scrolled away and stays while the visitor is
 * inside the service sections (`regionId`). The bar is `position: fixed`, so showing/hiding it never shifts the page;
 * section headings use scroll-margin so they are not hidden beneath it. The current section is highlighted.
 */
export default function ServicesTabs({ tabs, regionId }: { tabs: Tab[]; regionId: string }) {
  const boxesRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const boxes = boxesRef.current;
      const region = document.getElementById(regionId);
      if (!boxes || !region) return;
      const regionRect = region.getBoundingClientRect();
      setShowBar(boxes.getBoundingClientRect().bottom < HEADER && regionRect.bottom > HEADER + BAR + 80);
      let current: string | null = null;
      if (regionRect.top <= SPY_OFFSET) {
        for (const t of tabs) {
          const el = document.getElementById(t.id);
          if (el && el.getBoundingClientRect().top <= SPY_OFFSET) current = t.id;
        }
      }
      setActive(current);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [tabs, regionId]);

  // Mobile: keep the active tab scrolled into view inside the horizontally scrolling bar.
  useEffect(() => {
    const bar = barRef.current;
    const el = active ? bar?.querySelector<HTMLElement>(`[data-tab="${active}"]`) : null;
    if (bar && el && bar.scrollWidth > bar.clientWidth) {
      bar.scrollTo({ left: el.offsetLeft - (bar.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
    }
  }, [active]);

  return (
    <>
      {/* The four category boxes */}
      <div ref={boxesRef}>
        <nav aria-label="Service categories">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tabs.map((t) => (
              <li key={t.id} className="reveal h-full">
                <a
                  href={`#${t.id}`}
                  onClick={() => setActive(t.id)}
                  className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-emerald-300 hover:shadow-xl focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-2xl text-emerald-400 shadow-md transition duration-300 group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white">
                    <HomeIcon name={t.icon} />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-navy-900">{t.title}</h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600 sm:text-[0.9375rem]">{t.boxText}</p>
                  <span
                    className="mt-5 flex h-10 w-10 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700 transition duration-300 group-hover:border-emerald-600 group-hover:bg-emerald-600 group-hover:text-white"
                    aria-hidden
                  >
                    <FaArrowDown className="transition-transform duration-300 group-hover:translate-y-0.5" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Compact sticky tab bar (same four links) */}
      <div
        className={`fixed inset-x-0 top-16 z-30 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur transition duration-300 ${
          showBar ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
        }`}
        aria-hidden={!showBar}
        inert={!showBar}
      >
        <nav aria-label="Service categories (quick navigation)" className="container-x">
          <div ref={barRef} className="no-scrollbar flex h-[60px] items-center gap-2 overflow-x-auto lg:justify-center">
            {tabs.map((t) => {
              const isActive = active === t.id;
              return (
                <a
                  key={t.id}
                  data-tab={t.id}
                  href={`#${t.id}`}
                  onClick={() => setActive(t.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition ${
                    isActive ? "bg-navy-900 text-white shadow" : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                  }`}
                >
                  <HomeIcon name={t.icon} className={isActive ? "text-emerald-400" : "text-emerald-600"} />
                  {t.title}
                </a>
              );
            })}
          </div>
        </nav>
      </div>
    </>
  );
}
