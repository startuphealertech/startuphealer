import { FaArrowRight, FaCheck } from "react-icons/fa";
import type { ServiceOffer } from "@/data/servicesPage";
import type { HomeContent } from "@/data/home";
import ConsultationButton from "@/components/consultation/ConsultationButton";
import DigitalMarketingGrid from "@/components/home/DigitalMarketingGrid";

// Services page content on a /services/<slug> detail page: "How we help" (or the six Digital Marketing groups),
// "Best for", and a Get Started button that opens the shared consultation popup with this service pre-selected.
export default function ServiceOfferDetails({
  offer,
  digitalMarketing,
}: {
  offer: ServiceOffer;
  digitalMarketing?: HomeContent["digitalMarketing"]["items"];
}) {
  return (
    <div className="mb-8 space-y-5">
      {digitalMarketing ? (
        <div>
          <h2 className="mb-4 text-base font-semibold text-gray-900">{offer.includesIntro ?? "Our Digital Marketing services include:"}</h2>
          <DigitalMarketingGrid items={digitalMarketing} />
        </div>
      ) : (
        <div>
          <h2 className="mb-3 text-base font-semibold text-emerald-700">How we help:</h2>
          <ul className="space-y-2">
            {offer.help.map((h) => (
              <li key={h} className="flex items-start gap-2.5 text-gray-700">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <FaCheck size={10} aria-hidden />
                </span>
                {h}
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-gray-700">
        <span className="font-bold text-emerald-700">Best for: </span>
        {offer.bestFor}
      </p>
      <ConsultationButton service={offer.name} className="btn btn-primary px-6">
        {offer.action.type === "consult" ? offer.action.label : "Get Started"} <FaArrowRight aria-hidden />
      </ConsultationButton>
    </div>
  );
}
