import Link from "next/link";
import type { ServiceOffer } from "@/data/servicesPage";
import type { Service } from "@/data/services";
import ConsultationButton from "@/components/consultation/ConsultationButton";
import Icon, { type IconName } from "@/components/site/Icon";
import LeafCard, { leafImage } from "./LeafCard";

/** Design icon for each service (data/services.ts `icon`). */
export const SERVICE_ICON: Record<Service["icon"], IconName> = {
  rocket: "flag",
  industry: "building",
  gst: "receipt",
  company: "briefcase",
  trademark: "trademark",
  iso: "award",
  funding: "coins",
  web: "web",
  marketing: "megaphone",
};

/** "View Details" on a /services card: opens the service's own detail page (/services/<service slug>). */
export function ViewDetails({ href, dark = false }: { href: string; dark?: boolean }) {
  return (
    <Link className={`btn ${dark ? "btn-o" : "btn-s"}`} href={href}>
      View Details <Icon name="arrow" size={17} />
    </Link>
  );
}

/** Icons of the six Digital Marketing groups (services page card + /services/digital-marketing). */
export const DM_ICONS: IconName[] = ["chartUp", "search", "share", "filter", "cycle", "bars"];

export function BestFor({ text }: { text: string }) {
  return (
    <p className="best">
      <span>
        <Icon name="target" size={16} /> Best for
      </span>
      {text}
    </p>
  );
}

/** "Get Started" opens the shared consultation popup with this service pre-selected; "link" actions open its own page.
 *  `before` (e.g. the View Details button) is placed in front of it in the same row. */
export function GetStarted({ offer, before }: { offer: ServiceOffer; before?: React.ReactNode }) {
  return (
    <div className={before ? "svc-cta btns" : "svc-cta"}>
      {before}
      {offer.action.type === "consult" ? (
        <ConsultationButton service={offer.name} className="btn btn-p">
          {offer.action.label} <Icon name="arrow" size={17} />
        </ConsultationButton>
      ) : (
        <Link className="btn btn-p" href={`/services/${offer.slug}`}>
          {offer.action.label} <Icon name="arrow" size={17} />
        </Link>
      )}
    </div>
  );
}

// One service on /services, written on its own leaf-image card (LeafCard): icon + number, title (links to /services/<slug>),
// description, "How we help", "Best for" and the View Details / Get Started buttons.
export default function ServiceOfferCard({
  offer,
  index,
  className = "",
  style,
  detailsHref,
  mirror = false,
}: {
  offer: ServiceOffer;
  /** e.g. "01.2" */
  index: string;
  className?: string;
  style?: React.CSSProperties;
  /** Destination of the "View Details" button (the service detail page). */
  detailsHref?: string;
  /** Flip the leaf so it faces its neighbour (the right-hand card of a pair). */
  mirror?: boolean;
}) {
  return (
    <LeafCard image={leafImage(offer.slug)} className={`svc rv ${className}`} mirror={mirror} id={`svc-${offer.slug}`} style={style}>
      <div className="svc-top">
        <span className="svc-ic">
          <Icon name={SERVICE_ICON[offer.icon]} size={24} />
        </span>
        <span className="svc-n" aria-hidden="true">{index}</span>
      </div>
      <h3>
        <Link href={`/services/${offer.slug}`}>{offer.name}</Link>
      </h3>
      <p className="svc-desc">{offer.description}</p>
      <p className="svc-h">{offer.includesIntro ?? "How we help"}</p>
      <ul className="ticks">
        {offer.help.map((h) => (
          <li key={h}>
            <Icon name="checkCircle" />
            <span>{h}</span>
          </li>
        ))}
      </ul>
      <BestFor text={offer.bestFor} />
      <GetStarted offer={offer} before={detailsHref ? <ViewDetails href={detailsHref} dark /> : undefined} />
    </LeafCard>
  );
}
