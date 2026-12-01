import Link from "next/link";
import { FaArrowRight, FaCheck } from "react-icons/fa";
import { categoryHref, type ServiceCategoryView } from "@/data/home";
import HomeIcon from "./HomeIcons";

// The whole card is one link to the category page, so the box, the "Explore services" text and the
// round arrow button all go to the same place (as the content document asks).
export default function ServiceCategoryCard({ category, linkLabel }: { category: ServiceCategoryView; linkLabel: string }) {
  return (
    <Link
      href={categoryHref(category.slug)}
      className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-emerald-300 hover:shadow-xl focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 sm:p-7"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-2xl text-emerald-400 shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white">
        <HomeIcon name={category.icon} />
      </span>
      <h3 className="mt-5 text-xl font-bold text-navy-900">{category.title}</h3>
      <ul className="mt-4 flex-1 space-y-2.5">
        {category.items.map((it) => (
          <li key={it.label} className="flex items-start gap-2.5 text-sm text-slate-700 sm:text-[0.9375rem]">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <FaCheck size={10} aria-hidden />
            </span>
            {it.label}
          </li>
        ))}
      </ul>
      <span className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <span className="text-sm font-semibold text-emerald-700 underline-offset-4 group-hover:underline">{linkLabel}</span>
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700 transition duration-300 group-hover:border-emerald-600 group-hover:bg-emerald-600 group-hover:text-white"
          aria-hidden
        >
          <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
      </span>
    </Link>
  );
}
