import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SITE_URL, site, whatsappLink } from "@/data/site";
import {
  servicesBanner,
  chooseSection,
  serviceSections,
  processSection,
  servicesFaqs,
  finalCta,
  servicesSeo,
  allServiceOffers,
  type ServiceOffer,
} from "@/data/servicesPage";
import { getHomeContent } from "@/lib/homeContent";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { CategoryCards, CtaPanel, Label, PageBanner, SectionHead } from "@/components/ui/Sections";
import ConsultationButton from "@/components/consultation/ConsultationButton";
import ServicesTabs from "@/components/services/ServicesTabs";
import ServiceOfferCard, { BestFor, DM_ICONS, GetStarted, ViewDetails } from "@/components/services/ServiceOfferCard";
import ServicesFaq from "@/components/services/ServicesFaq";
import Icon, { type IconName } from "@/components/site/Icon";
import { LeafCluster } from "@/components/site/BrandLeaf";
import LeafCard, { leafImage } from "@/components/services/LeafCard";
import LeafSizer from "@/components/services/LeafSizer";

// Title/description exactly as in the Services page content document. `absolute` skips the
// site-wide "%s | StartupHealer" template, because the supplied title already ends with "| StartupHealer".
const base = pageMetadata({
  title: servicesSeo.title,
  description: servicesSeo.description,
  path: "/services",
  keywords: allServiceOffers.map((o) => o.name),
});
export const metadata: Metadata = {
  ...base,
  title: { absolute: servicesSeo.title },
  openGraph: { ...base.openGraph, title: servicesSeo.title },
  twitter: { ...base.twitter, title: servicesSeo.title },
};

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: allServiceOffers.map((o, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: `${SITE_URL}/services/${o.slug}`,
    name: o.name,
  })),
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: servicesFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

// Icons per category (same order as serviceSections). The service sections show no photos.
const CATEGORY_ART: { icon: IconName }[] = [{ icon: "rocket" }, { icon: "shield" }, { icon: "coins" }, { icon: "monitor" }];
const PROCESS_ICONS: IconName[] = ["ear", "map", "check", "heart"];
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

const CONSULT_LIST = [
  "We understand your business and goals",
  "We suggest the right services",
  "You get a clear roadmap and next steps",
  "We stay with you as you grow",
];

// Funding: one wide leaf (its own leaf image) with the content on the left and a photo on the right.
function FundingCard({ offer, detailsHref }: { offer: ServiceOffer; detailsHref: string }) {
  return (
    <LeafCard image={leafImage(offer.slug)} className="fund rv" id={`svc-${offer.slug}`}>
      <div className="fund-b">
        <span className="svc-ic">
          <Icon name="coins" size={26} />
        </span>
        <h3>
          <Link href={`/services/${offer.slug}`}>{offer.name}</Link>
        </h3>
        <p className="svc-desc">{offer.description}</p>
        <p className="svc-h">How we help</p>
        <ul className="ticks">
          {offer.help.map((h) => (
            <li key={h}>
              <Icon name="checkCircle" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
        <BestFor text={offer.bestFor} />
        <GetStarted offer={offer} before={<ViewDetails href={detailsHref} dark />} />
      </div>
      <figure className="fund-img">
        <Image src="/images/d2-mentor-talk.jpg" alt="A mentor talking a founder through funding options" width={900} height={700} sizes="(max-width: 980px) 100vw, 520px" />
      </figure>
    </LeafCard>
  );
}

// Digital Marketing: its own leaf image (facing the Website leaf), listing its six service groups (editable in Admin → Homepage → Digital marketing).
function DigitalMarketingCard({ offer, groups, detailsHref }: { offer: ServiceOffer; groups: string[]; detailsHref: string }) {
  return (
    <LeafCard image={leafImage(offer.slug)} mirror className="dm rv" id={`svc-${offer.slug}`}>
      <div className="dm-head">
        <span className="svc-ic">
          <Icon name="megaphone" size={24} />
        </span>
        <span className="svc-n" aria-hidden="true">04.2</span>
      </div>
      <h3>
        <Link href={`/services/${offer.slug}`}>{offer.name}</Link>
      </h3>
      <p className="svc-desc">{offer.description}</p>
      <p className="svc-h">{offer.includesIntro}</p>
      <ol className="dm-grid">
        {groups.map((g, i) => (
          <li key={g}>
            <span className="dm-ic">
              <Icon name={DM_ICONS[i] ?? "chartUp"} size={20} />
            </span>
            <span className="dm-n">0{i + 1}</span>
            <b>{g}</b>
          </li>
        ))}
      </ol>
      <BestFor text={offer.bestFor} />
      <GetStarted offer={offer} before={<ViewDetails href={detailsHref} dark />} />
    </LeafCard>
  );
}

// Services page of the approved design: Banner → Choose the Support You Need → sticky category tabs with the
// four category sections → Our Process → FAQs → final call to action. Every "Get Started" / "Book a Free
// Consultation" opens the shared consultation popup, with the service pre-selected where relevant.
export default async function ServicesPage() {
  const { digitalMarketing } = await getHomeContent();
  const dmGroups = digitalMarketing.items.map((d) => d.title);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
      <JsonLd data={itemListJsonLd} />
      <JsonLd data={faqJsonLd} />

      {/* ---------- 1. PAGE BANNER ---------- */}
      <PageBanner
        image="/images/strategy.jpg"
        imageAlt="A StartupHealer team planning a client roadmap"
        crumb="Services"
        title={servicesBanner.heading}
        sub={servicesBanner.subheading}
        text={servicesBanner.description}
      >
        <ConsultationButton className="btn btn-p">
          {servicesBanner.primaryCta} <Icon name="arrow" size={17} />
        </ConsultationButton>
        <a className="btn btn-o" href={`#${chooseSection.id}`}>
          {servicesBanner.secondaryCta} <Icon name="chevron" size={17} />
        </a>
      </PageBanner>

      {/* ---------- 2. CHOOSE THE SUPPORT YOU NEED ---------- */}
      <section className="sec choose" id={chooseSection.id} aria-labelledby="choose-h">
        <div className="wrap">
          <SectionHead id="choose-h" center label={chooseSection.eyebrow} title={chooseSection.heading} text={chooseSection.description} />
          <CategoryCards
            cards={serviceSections.map((s, i) => ({ href: `#${s.id}`, icon: CATEGORY_ART[i].icon, title: s.title, text: s.boxText }))}
          />
        </div>
      </section>

      {/* ---------- 3–6. SERVICE CATEGORIES (+ sticky tab bar) ---------- */}
      <div className="cat-scope">
        <LeafSizer />
        <ServicesTabs tabs={serviceSections.map((s, i) => ({ id: s.id, title: s.title, icon: CATEGORY_ART[i].icon }))} />
        {serviceSections.map((sec, i) => {
          const num = `0${i + 1}`;
          const head = (
            <div className="cs-txt">
              <Label num={num}>{sec.title}</Label>
              <h2 id={`h-${sec.id}`}>{sec.heading}</h2>
              <p className="lead">{sec.description}</p>
            </div>
          );
          return (
            <section key={sec.id} className={`cat-sec${sec.id === "raise-funds-and-grow" ? " cat-fund" : ""}`} id={sec.id} aria-labelledby={`h-${sec.id}`}>
              {/* Logo-leaf decoration behind the section, a different arrangement per category. */}
              <LeafCluster variant={(i + 1) as 1 | 2 | 3 | 4} />
              <div className="wrap">
                <div className="cs-head only rv">{head}</div>

                {sec.id === "raise-funds-and-grow" ? (
                  <FundingCard offer={sec.services[0]} detailsHref={`/services/${sec.services[0].slug}`} />
                ) : sec.id === "build-your-digital-presence" ? (
                  <div className="dp-grid">
                    <ServiceOfferCard offer={sec.services[0]} index={`${num}.1`} className="svc-web" detailsHref={`/services/${sec.services[0].slug}`} />
                    <DigitalMarketingCard offer={sec.services[1]} groups={dmGroups} detailsHref={`/services/${sec.services[1].slug}`} />
                  </div>
                ) : (
                  <div className={`svc-grid n${sec.services.length}`}>
                    {sec.services.map((o, j) => (
                      <ServiceOfferCard key={o.slug} offer={o} index={`${num}.${j + 1}`} style={delay(j * 70)} detailsHref={`/services/${o.slug}`} mirror={j % 2 === 1} />
                    ))}
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>

      {/* ---------- 7. OUR PROCESS ---------- */}
      <section className="sec process" id="process" aria-labelledby="process-h">
        <div className="wrap">
          <SectionHead id="process-h" center num="07" label={processSection.eyebrow} title={processSection.heading} text={processSection.description} />
          <ol className="pr-grid">
            {processSection.steps.map((s, i) => (
              <li key={s.title} className="pr rv" style={delay(i * 90)}>
                <span className="pr-ic">
                  <Icon name={PROCESS_ICONS[i] ?? "check"} size={24} />
                </span>
                <span className="pr-n">Step {i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- 8. FAQ ---------- */}
      <section className="sec faq" id="faq" aria-labelledby="faq-h">
        <div className="wrap faq-in">
          <div className="faq-l rv">
            <Label num="08">FAQs</Label>
            <h2 id="faq-h">Frequently Asked Questions</h2>
            <p className="lead">Quick answers about our services, timelines and how we work.</p>
            <div className="faq-card">
              <span className="faq-ci">
                <Icon name="chat" size={22} />
              </span>
              <b>Still have a question?</b>
              <p>Book a free consultation and ask our startup expert directly.</p>
              <ConsultationButton className="btn btn-p">
                Book a Free Consultation <Icon name="arrow" size={17} />
              </ConsultationButton>
            </div>
          </div>
          <div className="faq-r">
            <ServicesFaq faqs={servicesFaqs} />
          </div>
        </div>
      </section>

      {/* ---------- 9. FINAL CALL TO ACTION ---------- */}
      <CtaPanel
        id="get-started"
        num="09"
        label="Free consultation"
        title={finalCta.heading}
        text={finalCta.description}
        list={{ title: "In your free consultation", items: CONSULT_LIST }}
      >
        <ConsultationButton className="btn btn-w">
          {finalCta.consult} <Icon name="arrow" size={17} />
        </ConsultationButton>
        <a className="btn btn-o" href={site.phoneHref} aria-label={`${finalCta.call}: ${site.phone}`}>
          <Icon name="phone" size={17} /> {finalCta.call}
        </a>
        <a className="btn btn-o" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" size={17} /> {finalCta.whatsapp}
        </a>
      </CtaPanel>
    </>
  );
}
