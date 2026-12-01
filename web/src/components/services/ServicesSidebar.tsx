import Link from "next/link";
import { groups } from "@/data/serviceCatalog";

const fCormorant = { fontFamily: "var(--font-cormorant)" };

// Left column on /services and /services/[slug]: free-guide promo + category shortcuts.
export default function ServicesSidebar({ base = "" }: { base?: string }) {
  return (
    <div className="flex flex-col justify-center px-4 md:sticky md:top-16 md:h-[calc(100vh-4rem)] md:w-[210px] md:shrink-0 md:px-0">
      <div className="relative mb-5 flex justify-center md:justify-start">
        <Link
          href="/resources/startup-checklist"
          className="group relative mx-auto mt-4 flex items-center gap-3 md:mx-0 md:mt-0 md:flex-col md:items-start md:gap-3"
        >
          <p style={fCormorant} className="text-right text-2xl font-bold italic leading-none text-gray-900 md:text-left md:text-[26px]">
            Your free
            <br />
            <span className="text-[#0BBF6A]">Startup</span> <span className="text-[#9b4fd6]">Checklist</span>
          </p>
          <span
            className="relative flex h-40 w-28 -rotate-3 flex-col justify-between rounded-sm p-3 text-white shadow-[6px_10px_24px_-8px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:-rotate-1 md:h-48 md:w-32"
            style={{ background: "linear-gradient(165deg, #0BBF6A 0%, #0CABC8 60%, #2d8bba 100%)" }}
          >
            <span className="absolute inset-y-0 left-0 w-1.5 bg-black/15" aria-hidden />
            <span className="text-[8px] font-semibold text-white/80">StartupHealer</span>
            <span className="text-[11px] font-bold leading-tight md:text-[13px]">Startup Compliance &amp; Funding Checklist 2026</span>
            <span className="w-fit rounded-full bg-white px-2 py-0.5 text-[8px] font-bold text-emerald-700">FREE GUIDE</span>
          </span>
        </Link>
      </div>
      {/* 2×2 grid of four identical buttons: two equal columns (minmax(0,1fr)), two auto rows, 10px gaps.
          Every button gets the same fixed height/padding/border/radius/font — nothing depends on label length.
          Sidebar (≥768px): grid = full 210px → 100×42 buttons, 12px text. Phone: up to 360px wide, 15px text. */}
      <nav
        aria-label="Service categories"
        className="mx-auto grid w-full max-w-[360px] grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(2,auto)] gap-[10px] md:mx-0 md:max-w-none"
      >
        {groups.map((g) => (
          <a
            key={g.id}
            href={`${base}#${g.id}`}
            style={fCormorant}
            className="box-border flex h-[42px] w-full min-w-0 items-center justify-center whitespace-nowrap rounded-[8px] border border-[#bdbdbd] bg-[#f7f7f7] px-[4px] text-center text-[15px] italic leading-none text-black shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-colors duration-200 hover:border-[#0CABC8] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0CABC8] md:text-[12px]"
          >
            <span className="font-black text-black">{g.button}</span>
            <span className="font-normal text-black">{g.label}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}
