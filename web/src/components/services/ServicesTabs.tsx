"use client";

import { useEffect, useRef, useState } from "react";
import Icon, { type IconName } from "@/components/site/Icon";

type Tab = { id: string; title: string; icon: IconName };

/**
 * Sticky category tab bar of the approved design. It sits under the header (position: sticky inside
 * `.cat-scope`, so it only sticks while the four category sections are on screen), highlights the
 * category in view and keeps the active tab scrolled into view on small screens.
 */
export default function ServicesTabs({ tabs }: { tabs: Tab[] }) {
  const navRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const nav = navRef.current;
      const header = document.querySelector<HTMLElement>(".site .hd");
      const hd = header?.offsetHeight ?? 0;
      const off = hd + (nav?.offsetHeight ?? 0) + 40;
      let current: string | null = null;
      for (const t of tabs) {
        const el = document.getElementById(t.id);
        if (el && el.getBoundingClientRect().top - off <= 0) current = t.id;
      }
      const last = document.getElementById(tabs[tabs.length - 1].id);
      if (last && last.getBoundingClientRect().bottom - off < 0) current = null;
      setActive(current);
      if (nav) setStuck(nav.getBoundingClientRect().top <= hd + 1);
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
  }, [tabs]);

  // Small screens: keep the active tab visible inside the horizontally scrolling list.
  useEffect(() => {
    const ul = listRef.current;
    const el = active ? ul?.querySelector<HTMLElement>(`[data-tab="${active}"]`) : null;
    if (ul && el && ul.scrollWidth > ul.clientWidth) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      ul.scrollTo({ left: el.offsetLeft - 16, behavior: reduce ? "auto" : "smooth" });
    }
  }, [active]);

  return (
    <nav ref={navRef} className={`cat-nav${stuck ? " stuck" : ""}`} aria-label="Service categories">
      <div className="wrap">
        <ul ref={listRef}>
          {tabs.map((t) => (
            <li key={t.id}>
              <a href={`#${t.id}`} data-tab={t.id} className={active === t.id ? "on" : undefined} aria-current={active === t.id ? "true" : undefined}>
                <Icon name={t.icon} size={17} />
                <span>{t.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
