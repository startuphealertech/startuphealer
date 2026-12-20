"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "@/components/site/Icon";

type Story = { id: number; name: string; role: string; content: string; rating: number; tags: string[] };

const AUTO_MS = 4500;
const SLIDE_MS = 600; // keep in step with the .rvc-track transition in site.css
// The first cards are rendered again after the last one (hidden from assistive tech) so the loop
// can slide on from the last story to the first without jumping back. Covers up to 3 cards per view.
const CLONES = 3;

function StoryCard({ t }: { t: Story }) {
  return (
    <figure className="rvw">
      <div className="rvw-tags">
        {t.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <span className="stars" role="img" aria-label={`${t.rating} out of 5`}>
        {Array.from({ length: t.rating }).map((_, k) => (
          <Icon key={k} name="star" size={15} />
        ))}
      </span>
      <blockquote>“{t.content}”</blockquote>
      <figcaption>
        <span className="av" aria-hidden="true">
          {t.name[0]}
        </span>
        <span>
          <b>{t.name}</b>
          <small>{t.role}</small>
        </span>
      </figcaption>
    </figure>
  );
}

// Success-story carousel: 3 cards per view on desktop, 2 on tablet, 1 on mobile (widths are pure CSS,
// so there is no layout shift on load). Slides one card every few seconds, loops forever, pauses on
// hover/focus/hidden tab, and has arrows, dots and touch swipe for manual browsing.
export default function StoryCarousel({ stories }: { stories: Story[] }) {
  const n = stories.length;
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const busy = useRef(false);
  const busyTimer = useRef<number | undefined>(undefined);
  const touchX = useRef<number | null>(null);

  const release = useCallback(() => {
    busy.current = false;
    window.clearTimeout(busyTimer.current);
  }, []);

  const lock = useCallback(() => {
    busy.current = true;
    window.clearTimeout(busyTimer.current);
    // Fallback in case transitionend never fires (e.g. the tab was hidden mid-slide).
    busyTimer.current = window.setTimeout(() => {
      busy.current = false;
      setIndex((i) => (i >= n ? 0 : i));
      setAnimate(true);
    }, SLIDE_MS + 300);
  }, [n]);

  const next = useCallback(() => {
    if (busy.current) return;
    lock();
    setAnimate(true);
    setIndex((i) => i + 1);
  }, [lock]);

  const prev = useCallback(() => {
    if (busy.current) return;
    lock();
    if (index === 0) {
      // Jump (unanimated) to the clone of the first card, then slide back to the last story.
      setAnimate(false);
      setIndex(n);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          setAnimate(true);
          setIndex(n - 1);
        }),
      );
    } else {
      setAnimate(true);
      setIndex((i) => i - 1);
    }
  }, [index, n, lock]);

  const goTo = (i: number) => {
    if (busy.current || i === index % n) return;
    lock();
    setAnimate(true);
    setIndex(i);
  };

  const onTransitionEnd = (e: React.TransitionEvent) => {
    if (e.target !== e.currentTarget) return;
    if (index >= n) {
      // Reached the clones: they look exactly like the start, so snap back there invisibly.
      setAnimate(false);
      setIndex(0);
      requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
    }
    release();
  };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (paused || reduced || n < 2) return;
    const id = window.setInterval(() => {
      if (!document.hidden) next();
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [paused, reduced, n, next]);

  useEffect(() => () => window.clearTimeout(busyTimer.current), []);

  const slides = [...stories, ...stories.slice(0, Math.min(CLONES, n))];
  const active = index % n;

  return (
    <div
      className="rvc rv"
      role="region"
      aria-roledescription="carousel"
      aria-label="Client success stories"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next();
        else if (e.key === "ArrowLeft") prev();
      }}
    >
      <div
        className="rvc-view"
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
          setPaused(true);
        }}
        onTouchEnd={(e) => {
          const start = touchX.current;
          touchX.current = null;
          setPaused(false);
          if (start == null) return;
          const dx = e.changedTouches[0].clientX - start;
          if (dx < -40) next();
          else if (dx > 40) prev();
        }}
      >
        <div
          className={`rvc-track${animate ? "" : " no-anim"}`}
          style={{ "--i": index } as React.CSSProperties}
          onTransitionEnd={onTransitionEnd}
          aria-live={paused ? "polite" : "off"}
        >
          {slides.map((t, i) => (
            <div
              key={i < n ? t.id : `clone-${t.id}`}
              className="rvc-slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${(i % n) + 1} of ${n}`}
              aria-hidden={i >= n || undefined}
              inert={i >= n || undefined}
            >
              <StoryCard t={t} />
            </div>
          ))}
        </div>
      </div>

      <div className="rvc-nav">
        <button type="button" className="rvc-btn" onClick={prev} aria-label="Previous story">
          <Icon name="arrow" size={18} className="rvc-flip" />
        </button>
        <div className="rvc-dots">
          {stories.map((t, i) => (
            <button
              key={t.id}
              type="button"
              className={`rvc-dot${i === active ? " on" : ""}`}
              aria-label={`Show story ${i + 1} of ${n}`}
              aria-current={i === active || undefined}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <button type="button" className="rvc-btn" onClick={next} aria-label="Next story">
          <Icon name="arrow" size={18} />
        </button>
      </div>
    </div>
  );
}
