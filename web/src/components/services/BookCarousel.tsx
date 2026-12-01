"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// Horizontal card row with prev/next arrows that only appear when the row overflows.
export default function BookCarousel({ children, label }: { children: React.ReactNode[]; label: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    const el = track.current;
    if (!el) return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [update]);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.getBoundingClientRect().width + 24), behavior: "smooth" });
  };

  const arrow = "absolute top-1/2 z-20 flex h-8 w-8 -translate-y-[60%] cursor-pointer items-center justify-center rounded-full bg-gray-700/50 text-white shadow-lg transition-all duration-300 hover:bg-gray-800 md:h-10 md:w-10";

  return (
    <div className="relative mx-auto max-w-7xl">
      <button type="button" aria-label="Previous slide" onClick={() => step(-1)} className={`${arrow} -left-2 md:left-4 ${canPrev ? "opacity-100" : "pointer-events-none opacity-0"}`}>
        <FaChevronLeft aria-hidden className="text-xs md:text-sm" />
      </button>
      <button type="button" aria-label="Next slide" onClick={() => step(1)} className={`${arrow} -right-2 md:right-4 ${canNext ? "opacity-100" : "pointer-events-none opacity-0"}`}>
        <FaChevronRight aria-hidden className="text-xs md:text-sm" />
      </button>
      <ul
        ref={track}
        onScroll={update}
        aria-label={label}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto pt-1 [scrollbar-width:none] md:gap-6 xl:gap-8 [&::-webkit-scrollbar]:hidden"
      >
        {children.map((child, i) => (
          // Reference proportions: ~198×320 covers on desktop, two-and-a-bit per row on phones.
          <li key={i} className="w-[calc((100%-12px)/2.15)] shrink-0 snap-start md:w-[180px] lg:w-[190px] xl:w-[198px]">
            {child}
          </li>
        ))}
      </ul>
    </div>
  );
}
