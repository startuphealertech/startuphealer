import { DIGITAL_MARKETING_ICONS, type HomeContent } from "@/data/home";
import HomeIcon from "./HomeIcons";

// Six digital-marketing services under "Build Your Digital Presence" (Home page + that category's page). Informational cards.
export default function DigitalMarketingGrid({ items }: { items: HomeContent["digitalMarketing"]["items"] }) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
      {items.map((d, i) => (
        <li key={d.title} className="flex gap-4 rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm transition duration-300 hover:border-emerald-300 hover:shadow-md sm:p-6">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 text-lg text-white shadow">
            <HomeIcon name={DIGITAL_MARKETING_ICONS[i] ?? "analytics"} />
          </span>
          <div>
            <h3 className="font-bold leading-snug text-navy-900">
              <span className="sr-only">{i + 1}. </span>
              {d.title}
            </h3>
            {d.desc && <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{d.desc}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
