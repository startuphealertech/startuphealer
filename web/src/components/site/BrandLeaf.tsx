import { useId } from "react";

/**
 * The StartupHealer logo leaf as a lightweight SVG: teardrop leaf, central vein and "circuit" branches ending in
 * hollow nodes. Coloured in the logo leaf's green (LEAF_GREEN) with natural depth: light from the upper-left
 * (LEAF_LIGHT → LEAF_GREEN → LEAF_SHADE), a soft sheen near the tip and faint natural side veins under the
 * circuit lines. Purely decorative (aria-hidden).
 *
 * - `solid`: shaded leaf with light veins (like the logo).
 * - `outline`: shaded outline and veins only, for soft background patterns.
 * - `light`: plain leaf-green outline for dark (navy) surfaces.
 */
export type LeafTone = "solid" | "outline" | "light";

const LEAF = "M50 4C70 26 92 52 92 82C92 108 72 122 50 128C28 122 8 108 8 82C8 52 30 26 50 4Z";

/** Leaf colours = the "StartupHealer" heading gradient (site.css --grad-t: #059669 → #0E9F9A at 60% → #0E7490).
 *  Used by every leaf on the site: leaf.png, leaves/*.svg, this SVG and the card stems (site.css --leaf-*). Keep them in step. */
export const LEAF_LIGHT = "#059669";
export const LEAF_GREEN = "#0E9F9A";
export const LEAF_SHADE = "#0E7490";

// Vein + branches (bends like the logo's circuit lines) and the hollow nodes at their ends.
const VEINS = "M50 136V24M50 112L34 96V78L27 71M50 98L64 84V64M50 78L38 66V52M50 62L60 52V40M50 120L70 100";
// Faint natural side veins (curving up towards the edge), drawn beneath the circuit lines on solid leaves.
const SIDE_VEINS =
  "M50 40Q40 34 30 32M50 40Q60 34 70 32M50 58Q36 52 22 52M50 58Q64 52 78 52M50 78Q34 74 16 76M50 78Q66 74 84 76M50 98Q36 96 22 100M50 98Q64 96 78 100";
const NODES: [number, number, number][] = [
  [50, 20, 4],
  [25, 69, 3.4],
  [64, 60, 3.4],
  [38, 48, 3.2],
  [60, 36, 3],
  [72, 98, 3.2],
];

export default function BrandLeaf({ tone = "solid", className = "", style }: { tone?: LeafTone; className?: string; style?: React.CSSProperties }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const shade = `bl-s-${id}`;
  const sheen = `bl-h-${id}`;
  const paint = tone === "light" ? LEAF_GREEN : `url(#${shade})`;
  const vein = tone === "solid" ? "rgba(255,255,255,.85)" : paint;
  return (
    <svg className={`bleaf ${className}`} style={style} viewBox="0 0 100 140" aria-hidden="true" focusable="false">
      {tone !== "light" && (
        <defs>
          <linearGradient id={shade} x1="0.1" y1="0" x2="0.9" y2="1">
            <stop offset="0" stopColor={LEAF_LIGHT} />
            <stop offset="0.6" stopColor={LEAF_GREEN} />
            <stop offset="1" stopColor={LEAF_SHADE} />
          </linearGradient>
          <radialGradient id={sheen} cx="0.38" cy="0.2" r="0.5">
            <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
        </defs>
      )}
      <path d={LEAF} fill={tone === "solid" ? paint : "none"} stroke={tone === "solid" ? "none" : paint} strokeWidth="2.2" />
      {tone === "solid" && (
        <>
          <path d={LEAF} fill={`url(#${sheen})`} />
          <path d={SIDE_VEINS} fill="none" stroke="rgba(255,255,255,.22)" strokeWidth="1" strokeLinecap="round" />
        </>
      )}
      <g fill="none" stroke={vein} strokeWidth={tone === "solid" ? 2.4 : 1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d={VEINS} />
        {NODES.map(([cx, cy, r]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />
        ))}
      </g>
    </svg>
  );
}

/** Per-category leaf cluster behind a /services category section: `v1`–`v4` give each category its own arrangement. */
export function LeafCluster({ variant }: { variant: 1 | 2 | 3 | 4 }) {
  return (
    <div className={`leaf-cl v${variant}`} aria-hidden="true">
      <BrandLeaf tone="outline" className="lc-a" />
      <BrandLeaf tone="solid" className="lc-b" />
      <BrandLeaf tone="outline" className="lc-c" />
    </div>
  );
}
