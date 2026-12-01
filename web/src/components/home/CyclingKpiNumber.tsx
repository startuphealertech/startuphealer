"use client";

import { useSyncExternalStore } from "react";
import CountUp from "./CountUp";

// Hero KPI number refresh (as on startuphealer.com). Each card keeps its OWN value — 80% | 500+ | 95% —
// and every 5 seconds all three re-run their existing count-up together, so the row always reads
// 80% → 500+ → 95% in the same order. Headings, descriptions and the cards themselves never change.
//
// One shared 5-second ticker drives all three cards: it starts with the first card and is cleared when the
// last one unmounts. Server render and first paint show the real values immediately (no "0%" flash, no
// hydration mismatch — the server snapshot is tick 0). With prefers-reduced-motion the ticker never starts.
const INTERVAL = 5000;
let tick = 0;
let timer: number | undefined;
const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  if (timer === undefined && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    timer = window.setInterval(() => {
      tick += 1;
      listeners.forEach((l) => l());
    }, INTERVAL);
  }
  return () => {
    listeners.delete(cb);
    if (listeners.size === 0 && timer !== undefined) {
      window.clearInterval(timer);
      timer = undefined;
      tick = 0;
    }
  };
}
const useTick = () => useSyncExternalStore(subscribe, () => tick, () => 0);

export default function CyclingKpiNumber({ to, suffix }: { to: number; suffix: string }) {
  const t = useTick();
  if (t === 0) {
    // Initial value, visible immediately (same markup as CountUp's final state).
    return (
      <span>
        <span className="sr-only">
          {to}
          {suffix}
        </span>
        <span aria-hidden>
          {to}
          {suffix}
        </span>
      </span>
    );
  }
  // Every shared tick (5s) remounts the existing count-up on all three cards at once.
  return <CountUp key={t} to={to} suffix={suffix} />;
}
