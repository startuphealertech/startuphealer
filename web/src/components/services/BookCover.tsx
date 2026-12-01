import Image from "next/image";

// Brochure-style "book cover" artwork: pastel gradient base, layered curved shapes (SVG),
// StartupHealer mark, large watermark and the amount/title block. CSS + SVG only.
type Palette = { base: string; wave: string; wave2: string; glow: string };

export const PALETTES: Palette[] = [
  { base: "linear-gradient(165deg,#f3e3ff 0%,#d7a7f5 40%,#a456dc 100%)", wave: "#9b45d6", wave2: "#c27df0", glow: "#fbeaff" }, // purple
  { base: "linear-gradient(165deg,#dcf9e4 0%,#8fe6ab 42%,#36b96a 100%)", wave: "#2aa75c", wave2: "#6fd893", glow: "#ecfff1" }, // green
  { base: "linear-gradient(165deg,#d4e2ea 0%,#9dbccb 42%,#5f8fa1 100%)", wave: "#4f8193", wave2: "#86adbd", glow: "#eef6fa" }, // blue-grey
  { base: "linear-gradient(165deg,#fde7f7 0%,#e7a9e8 42%,#b45fd8 100%)", wave: "#a24bcf", wave2: "#dc8fe6", glow: "#fff0fb" }, // pink-violet
  { base: "linear-gradient(165deg,#d7f8fc 0%,#86e0ec 42%,#27b2c8 100%)", wave: "#1fa3ba", wave2: "#64d2e2", glow: "#effdff" }, // cyan
];

export type CoverProps = {
  title: string;
  palette?: number;
  /** "UPTO" / "STARTING" + amount, e.g. ₹5 LAKH */
  amountLabel?: string;
  amount?: string;
  /** Show the big "Funding ₹" watermark (funding schemes) */
  funding?: boolean;
  className?: string;
};

export default function BookCover({ title, palette = 0, amountLabel, amount, funding, className = "" }: CoverProps) {
  const p = PALETTES[palette % PALETTES.length];
  return (
    <div className={`relative isolate overflow-hidden rounded-sm ${className}`} style={{ background: p.base }}>
      {/* Layered abstract curves */}
      <svg aria-hidden viewBox="0 0 200 320" preserveAspectRatio="none" className="absolute inset-0 -z-10 h-full w-full">
        <defs>
          <radialGradient id={`g${palette}`} cx="78%" cy="28%" r="55%">
            <stop offset="0" stopColor={p.glow} stopOpacity=".9" />
            <stop offset="1" stopColor={p.glow} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="200" height="320" fill={`url(#g${palette})`} />
        <path d="M200 40 C 120 70, 150 170, 60 200 C 20 214, 0 250, 0 320 L200 320 Z" fill={p.wave2} opacity=".55" />
        <path d="M200 120 C 140 150, 170 230, 80 260 C 40 274, 10 300, 0 320 L200 320 Z" fill={p.wave} opacity=".7" />
        <path d="M0 230 C 40 210, 90 235, 120 270 C 140 295, 170 310, 200 305 L200 320 L0 320 Z" fill="#000" opacity=".08" />
      </svg>
      {/* Spine highlight + glossy sheen */}
      <span aria-hidden className="absolute inset-y-0 left-0 w-[6px] bg-gradient-to-r from-black/15 to-white/10" />
      <span aria-hidden className="absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,.28)_0%,rgba(255,255,255,0)_38%)]" />

      <div className="relative flex h-full w-full flex-col justify-between p-3 font-bold md:p-4">
        <div className="flex items-center gap-1 text-[9px] font-semibold text-white/85 md:text-[11px]">
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white/70 md:h-5 md:w-5">
            <Image src="/images/leaf.png" alt="" width={14} height={14} className="h-3 w-3 object-contain md:h-3.5 md:w-3.5" />
          </span>
          StartupHealer
        </div>

        {(funding || amount) && (
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[22%] flex items-center justify-center">
            <span className="relative">
              <span className="block text-[78px] font-black leading-none text-white/25 md:text-[120px]">₹</span>
              {funding && (
                <span className="absolute -left-6 top-1/2 -translate-y-1/2 -rotate-3 text-[22px] font-extrabold italic tracking-tight text-white/90 drop-shadow md:-left-10 md:text-[32px]">
                  Funding
                </span>
              )}
            </span>
          </div>
        )}

        <div className="text-white">
          {amount && (
            <div>
              <p className="text-xs font-normal leading-[14px] md:text-base md:leading-[22px]">{amountLabel}</p>
              <p className="text-xl leading-[22px] opacity-95 md:text-3xl md:leading-[34px]" style={{ textShadow: "1.5px 1.5px rgba(0,0,0,0.4)" }}>
                {amount}
              </p>
            </div>
          )}
          <p className="mb-2 text-xs font-bold leading-tight md:text-base lg:text-lg" style={{ fontFamily: "var(--font-inter), ui-sans-serif, sans-serif" }}>
            {title}
          </p>
        </div>
      </div>
    </div>
  );
}
