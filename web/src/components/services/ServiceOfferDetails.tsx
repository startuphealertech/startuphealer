import type { ServiceOffer } from "@/data/servicesPage";
import type { HomeContent } from "@/data/home";
import ConsultationButton from "@/components/consultation/ConsultationButton";
import Icon from "@/components/site/Icon";
import { BestFor, DM_ICONS } from "./ServiceOfferCard";

// Services page content on a /services/<slug> detail page, styled like that service's card on /services:
// "How we help" ticks (or the navy card with the six Digital Marketing groups), "Best for", and a Get Started
// button that opens the shared consultation popup with this service pre-selected.
export default function ServiceOfferDetails({
  offer,
  digitalMarketing,
  helpTitle = "How we help",
  ctaLabel,
}: {
  offer: ServiceOffer;
  digitalMarketing?: HomeContent["digitalMarketing"]["items"];
  helpTitle?: string;
  /** Button label; defaults to the Services page label ("Get Started"). */
  ctaLabel?: string;
}) {
  const cta = (
    <div className="svc-cta">
      <ConsultationButton service={offer.name} className="btn btn-p">
        {ctaLabel ?? (offer.action.type === "consult" ? offer.action.label : "Get Started")} <Icon name="arrow" size={17} />
      </ConsultationButton>
    </div>
  );
  if (digitalMarketing) {
    return (
      <div className="dm sd-card">
        <p className="svc-h">{offer.includesIntro ?? "Our Digital Marketing services include:"}</p>
        <ol className="dm-grid">
          {digitalMarketing.map((d, i) => (
            <li key={d.title}>
              <span className="dm-ic">
                <Icon name={DM_ICONS[i] ?? "chartUp"} size={20} />
              </span>
              <span className="dm-n">0{i + 1}</span>
              <b>{d.title}</b>
            </li>
          ))}
        </ol>
        <BestFor text={offer.bestFor} />
        {cta}
      </div>
    );
  }
  return (
    <div className="svc sd-card">
      <p className="svc-h">{helpTitle}</p>
      <ul className="ticks">
        {offer.help.map((h) => (
          <li key={h}>
            <Icon name="checkCircle" />
            <span>{h}</span>
          </li>
        ))}
      </ul>
      <BestFor text={offer.bestFor} />
      {cta}
    </div>
  );
}
