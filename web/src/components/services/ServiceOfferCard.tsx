import Link from "next/link";
import { FaArrowRight, FaCheck } from "react-icons/fa";
import type { ServiceOffer } from "@/data/servicesPage";
import ServiceIcon from "@/components/ServiceIcon";
import ConsultationButton from "@/components/consultation/ConsultationButton";

// One service box on /services: icon, title, short text, bullet list, "Best for" and its button.
// "Get Started" opens the shared consultation popup with this service pre-selected;
// the title links to the service's own page (/services/<slug>).
export default function ServiceOfferCard({ offer }: { offer: ServiceOffer }) {
  const detailHref = `/services/${offer.slug}`;
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:border-emerald-200 hover:shadow-lg sm:p-7">
      <div className="flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-xl text-emerald-600">
          <ServiceIcon icon={offer.icon} />
        </span>
        <h3 className="pt-2.5 text-xl font-bold leading-snug text-navy-900">
          <Link href={detailHref} className="hover:text-emerald-700 hover:underline">
            {offer.name}
          </Link>
        </h3>
      </div>
      <p className="mt-4 leading-relaxed text-slate-600">{offer.description}</p>

      <p className="mt-5 text-sm font-bold text-emerald-700">{offer.includesIntro ?? "How we help:"}</p>
      <ul className="mt-2.5 flex-1 space-y-2">
        {offer.help.map((h) => (
          <li key={h} className="flex items-start gap-2.5 text-sm text-slate-700 sm:text-[0.9375rem]">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <FaCheck size={10} aria-hidden />
            </span>
            {h}
          </li>
        ))}
      </ul>

      <p className="mt-5 rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-700">
        <span className="font-bold text-emerald-700">Best for: </span>
        {offer.bestFor}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        {offer.action.type === "consult" ? (
          <>
            <ConsultationButton service={offer.name} className="btn btn-primary px-6">
              {offer.action.label} <FaArrowRight aria-hidden />
            </ConsultationButton>
            <Link href={detailHref} className="text-sm font-semibold text-navy-900 underline-offset-4 hover:text-emerald-700 hover:underline">
              View details<span className="sr-only"> about {offer.name}</span>
            </Link>
          </>
        ) : (
          <Link href={detailHref} className="btn btn-primary px-6">
            {offer.action.label} <FaArrowRight aria-hidden />
          </Link>
        )}
      </div>
    </article>
  );
}
