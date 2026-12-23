"use client";

import { useEffect } from "react";

/** Same motion as before: 0.7s fade + 22px slide-up, staggered by each element's `--d` custom property. */
const KEYFRAMES: Keyframe[] = [
  { opacity: 0, translate: "0 22px" },
  { opacity: 1, translate: "0 0" },
];
const TIMING: KeyframeAnimationOptions = { duration: 700, easing: "cubic-bezier(.2,.7,.2,1)", fill: "forwards" };

/** `--d: 140ms` → 140 */
const delayOf = (el: HTMLElement) => parseFloat(getComputedStyle(el).getPropertyValue("--d")) || 0;

/**
 * Scroll reveal of the design: every `.rv` element (hidden by site.css) fades/slides in the first time it
 * enters the viewport.
 *
 * Hydration-safe by design: the reveal is played with the Web Animations API (`element.animate`) and never
 * changes an attribute, class or inline style of the element. Elements are server-rendered by React and many
 * (page content inside Suspense boundaries, streamed parts) are hydrated *after* this component's effect runs;
 * writing an attribute such as `data-in` on them before React reaches them made the server HTML and the DOM
 * differ ("A tree hydrated but some attributes ... didn't match"). Animations are not part of the DOM tree React
 * compares, so it does not matter whether an element is hydrated yet when it is revealed.
 *
 * Mounted once by SiteShell (which persists across client navigations); a MutationObserver picks up `.rv`
 * elements added later (new pages, client-rendered parts). Reduced-motion users: site.css shows `.rv` directly,
 * so nothing is animated.
 */
export default function RevealObserver() {
  useEffect(() => {
    const root = document.getElementById("site-root");
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window) || typeof Element.prototype.animate !== "function") {
      // Very old browsers: show everything (like the no-JavaScript fallback) via a constructed stylesheet,
      // which adds no DOM node and touches no React-rendered element.
      if ("adoptedStyleSheets" in document) {
        const sheet = new CSSStyleSheet();
        sheet.replaceSync(".site .rv{opacity:1;translate:none}");
        document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
      }
      return;
    }

    const handled = new WeakSet<Element>(); // observed or revealed: never observed twice

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const el = en.target as HTMLElement;
          io.unobserve(el);
          el.animate(KEYFRAMES, { ...TIMING, delay: delayOf(el) });
        }),
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
    );

    const scan = () =>
      root.querySelectorAll<HTMLElement>(".rv").forEach((el) => {
        if (handled.has(el)) return;
        handled.add(el);
        if (el.closest(".hero, .stats")) return; // above the fold: revealed by a CSS animation at first paint (site.css)
        io.observe(el);
      });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(root, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      // Leave revealed elements visible if this ever unmounts (the finished animations keep their end state).
    };
  }, []);

  return null;
}
