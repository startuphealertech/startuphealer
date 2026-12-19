import Image from "next/image";
import { FaAward, FaBuilding, FaCertificate, FaRocket } from "react-icons/fa";
import type { Story, StoryCategory } from "@/data/stories";

// Branded cover art for a story card / detail hero. Uses the client's real logo when `story.logo`
// is set; otherwise a clean monogram illustration (no stock photos pretending to be the client).
const theme: Record<StoryCategory, { bg: string; tile: string; Icon: typeof FaAward }> = {
  Registration: { bg: "bg-brand-50", tile: "bg-brand-600", Icon: FaCertificate },
  Certification: { bg: "bg-emerald-50", tile: "bg-emerald-600", Icon: FaAward },
  "Incubation & Schemes": { bg: "bg-teal-50", tile: "bg-teal-600", Icon: FaRocket },
};

export function storyInitials(company: string) {
  return company
    .replace(/\b(Pvt|Ltd|Private|Limited|International|Services)\b\.?/gi, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
}

export default function StoryCover({ story, className = "" }: { story: Story; className?: string }) {
  const t = theme[story.category] ?? { bg: "bg-slate-50", tile: "bg-slate-700", Icon: FaBuilding };
  return (
    <div className={`relative isolate overflow-hidden ${t.bg} ${className}`}>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:14px_14px] opacity-70"
      />
      {story.logo ? (
        <Image src={story.logo} alt={`${story.company} logo`} fill className="object-contain p-8" sizes="(min-width: 768px) 400px, 100vw" />
      ) : (
        <div className="flex h-full items-center justify-center gap-4 p-6" aria-hidden>
          <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white font-display text-3xl font-extrabold text-slate-900 shadow-[0_6px_30px_-10px_rgba(15,23,42,0.25)] ring-1 ring-black/5">
            {storyInitials(story.company)}
          </span>
          <span className={`flex h-12 w-12 -rotate-6 items-center justify-center rounded-xl text-xl text-white shadow-md ${t.tile}`}>
            <t.Icon />
          </span>
        </div>
      )}
      <span className="absolute left-0 top-0 rounded-br-lg bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-white">{story.category}</span>
    </div>
  );
}
