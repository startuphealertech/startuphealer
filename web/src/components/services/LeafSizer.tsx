"use client";

import { useEffect } from "react";

/**
 * Gives every service leaf on /services the same height: measures each `.leaf-card` inside the closest
 * `.cat-scope` at its natural (content) height and writes the tallest into `--leaf-h`, which the shared
 * `.cat-scope .leaf-card{min-height:var(--leaf-h)}` rule (components/site/site.css) applies to all leaves.
 * Re-measures when the area's width changes (breakpoints, rotation) and after web fonts load. Renders nothing.
 */
export default function LeafSizer({ scope = ".cat-scope" }: { scope?: string }) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(scope);
    if (!root) return;

    let frame = 0;
    let lastWidth = -1;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        // The Funding leaf with its photo is left out: on narrow screens the photo stacks above its text and would
        // otherwise stretch every other leaf. It still gets the shared min-height, so it is never shorter.
        const leaves = root.querySelectorAll<HTMLElement>(".leaf-card:not(:has(> .fund-img))");
        root.style.setProperty("--leaf-h", "0px");
        let tallest = 0;
        leaves.forEach((leaf) => {
          tallest = Math.max(tallest, leaf.getBoundingClientRect().height);
        });
        root.style.setProperty("--leaf-h", `${Math.ceil(tallest)}px`);
      });
    };

    const ro = new ResizeObserver(([entry]) => {
      const width = Math.round(entry.contentRect.width);
      if (width === lastWidth) return; // height changes come from us; only width changes need a re-measure
      lastWidth = width;
      measure();
    });
    ro.observe(root);
    document.fonts?.ready.then(measure);

    return () => {
      ro.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [scope]);

  return null;
}
