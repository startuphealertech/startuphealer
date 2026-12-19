import Image from "next/image";
import Link from "next/link";
import { finalCta, type ServiceSection } from "@/data/servicesPage";
import { getServiceDetail } from "@/data/serviceDetails";
import { CtaPanel, PageBanner } from "@/components/ui/Sections";
import ConsultationButton from "@/components/consultation/ConsultationButton";
import Icon, { type IconName } from "@/components/site/Icon";
import { BestFor, DM_ICONS, GetStarted, SERVICE_ICON } from "./ServiceOfferCard";
import { CATEGORY_BANNER, CATEGORY_ICON } from "./ServiceDetail";

/** Detail page of one Services category: /services/<category id> ("View Details" on the /services cards). */
export const categoryDetailHref = (categoryId: string, serviceSlug?: string) => `/services/${categoryId}${serviceSlug ? `#${serviceSlug}` : ""}`;

/** Funding image shown in its service row (same photo as the Funding card on /services). */
const ROW_IMAGE: Record<string, { src: string; alt: string }> = {
  "funding-investment-support": { src: "/images/funding.jpg", alt: "Founders discussing funding options around a meeting table" },
};

// /services/<category>: banner (category photo, heading, description, Get Started, back to Services) → "In this category"
// jump links → one wide row per service (eyebrow from the detailed service document, name, description, Best for, buttons |
// "How we help" panel, or the six Digital Marketing groups) → closing call to action.
// Text comes from data/servicesPage.ts (the Services page content); every Get Started opens the shared consultation popup.
export default function ServiceCategoryDetail({ section, index, dmGroups }: { section: ServiceSection; index: number; dmGroups: string[] }) {
  const num = `0${index + 1}`;
  const banner = CATEGORY_BANNER[section.id];
  const icon: IconName = CATEGORY_ICON[section.id] ?? "rocket";
  return (
    <>
      <PageBanner
        image={banner.src}
        imageAlt={banner.alt}
        trail={[{ name: "Services", href: "/services" }]}
        crumb={section.title}
        title={section.heading}
        sub={section.title}
        text={section.description}
      >
        <ConsultationButton category={section.title} className="btn btn-p">
          Get Started <Icon name="arrow" size={17} />
        </ConsultationButton>
        <Link className="btn btn-o" href={`/services#${section.id}`}>
          Back to All Services
        </Link>
      </PageBanner>

      <section className="sec scd" aria-labelledby="scd-h">
        <div className="wrap">
          <div className="scd-intro rv">
            <span className="scd-intro-ic">
              <Icon name={icon} size={24} />
            </span>
            <div>
              <p className="scd-intro-k">
                In this category · {section.services.length} {section.services.length === 1 ? "service" : "services"}
              </p>
              <h2 id="scd-h">{section.title}</h2>
            </div>
            <nav className="scd-jump" aria-label={`${section.title} services`}>
              {section.services.map((o) => (
                <a key={o.slug} href={`#${o.slug}`}>
                  <Icon name={SERVICE_ICON[o.icon]} size={16} />
                  {o.name}
                </a>
              ))}
            </nav>
          </div>

          <div className="scd-list">
            {section.services.map((o, j) => {
              const doc = getServiceDetail(o.slug);
              const img = ROW_IMAGE[o.slug];
              const dm = o.action.type === "link";
              return (
                <article key={o.slug} className={`scd-item rv${img ? " has-img" : ""}`} id={o.slug} aria-labelledby={`${o.slug}-h`}>
                  {img && (
                    <figure className="scd-fig">
                      <Image src={img.src} alt={img.alt} width={1200} height={500} sizes="(max-width: 1240px) 100vw, 1160px" />
                    </figure>
                  )}
                  <div className="scd-main">
                    <div className="svc-top">
                      <span className="svc-ic">
                        <Icon name={SERVICE_ICON[o.icon]} size={24} />
                      </span>
                      <span className="svc-n" aria-hidden="true">
                        {num}.{j + 1}
                      </span>
                    </div>
                    {doc && <p className="scd-eyebrow">{doc.eyebrow}</p>}
                    <h2 id={`${o.slug}-h`}>{o.name}</h2>
                    <p className="lead">{o.description}</p>
                    <BestFor text={o.bestFor} />
                    <GetStarted
                      offer={o}
                      before={
                        dm ? undefined : (
                          <Link className="btn btn-s" href={`/services/${o.slug}`}>
                            Full Service Details <Icon name="arrow" size={17} />
                          </Link>
                        )
                      }
                    />
                  </div>
                  {dm ? (
                    <div className="dm scd-side">
                      <p className="svc-h">{o.includesIntro}</p>
                      <ol className="dm-grid">
                        {dmGroups.map((g, i) => (
                          <li key={g}>
                            <span className="dm-ic">
                              <Icon name={DM_ICONS[i] ?? "chartUp"} size={20} />
                            </span>
                            <span className="dm-n">0{i + 1}</span>
                            <b>{g}</b>
                          </li>
                        ))}
                      </ol>
                    </div>
                  ) : (
                    <div className="scd-side scd-help">
                      <p className="svc-h">How we help</p>
                      <ul className="ticks">
                        {o.help.map((h) => (
                          <li key={h}>
                            <Icon name="checkCircle" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CtaPanel title={finalCta.heading} text={finalCta.description}>
        <ConsultationButton category={section.title} className="btn btn-w">
          {finalCta.consult} <Icon name="arrow" size={17} />
        </ConsultationButton>
        <Link className="btn btn-o" href="/services">
          View All Services <Icon name="arrow" size={17} />
        </Link>
      </CtaPanel>
    </>
  );
}
