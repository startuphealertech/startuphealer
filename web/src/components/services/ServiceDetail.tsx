import Link from "next/link";
import type { SchemeTopic } from "@/data/schemes";
import { serviceSections } from "@/data/servicesPage";
import { Label, PageBanner } from "@/components/ui/Sections";
import ConsultationButton from "@/components/consultation/ConsultationButton";
import Icon, { type IconName } from "@/components/site/Icon";
import ServicesConsultForm from "./ServicesConsultForm";
import ServicesFaq from "./ServicesFaq";

/** Banner photo per service category (same art as that category's section on /services). */
export const CATEGORY_BANNER: Record<string, { src: string; alt: string }> = {
  "start-your-business": { src: "/images/services-banner.jpg", alt: "A founder planning the registration of a new business" },
  "protect-and-build-credibility": { src: "/images/d2-contract-meeting.jpg", alt: "A team reviewing documents in a contract meeting" },
  "raise-funds-and-grow": { src: "/images/d2-mentor-talk.jpg", alt: "A mentor talking a founder through funding options" },
  "build-your-digital-presence": { src: "/images/hero-c1.jpg", alt: "A team working on a website together" },
};
export const CATEGORY_ICON: Record<string, IconName> = {
  "start-your-business": "rocket",
  "protect-and-build-credibility": "shield",
  "raise-funds-and-grow": "coins",
  "build-your-digital-presence": "monitor",
};

/** Category (section on /services) that lists this service; schemes fall under Raise Funds & Grow. */
export const categoryForSlug = (slug: string) =>
  serviceSections.find((s) => s.services.some((o) => o.slug === slug)) ?? serviceSections.find((s) => s.id === "raise-funds-and-grow")!;

// /services/[slug] in the approved design: page banner (category photo, title, price, description, Get Started)
// → main column (Services-page card with How we help / Best for, Benefits cards, Topics accordion)
// → sticky side column ("Want to Apply?" request form, free checklist promo, category shortcuts).
export default function ServiceDetail({
  slug,
  heading,
  price,
  description,
  benefits,
  benefitsTitle = "What You Get",
  topics,
  interest,
  ctaLabel = "Get Started",
  note,
  children,
  crumb,
  trail,
  backLink,
  benefitsCta,
  faqs,
  closing,
}: {
  slug: string;
  heading: string;
  /** Short price line under the title, e.g. "Starting ₹2,500" or "Grant up to ₹5 LAKH". */
  price?: string;
  description: string;
  benefits: string[];
  /** Heading of the Benefits block. */
  benefitsTitle?: string;
  topics: SchemeTopic[];
  interest: string;
  /** Label of the banner button that opens the consultation popup. */
  ctaLabel?: string;
  note?: string;
  /** Services page details for this service (How we help, Best for, Get Started). */
  children?: React.ReactNode;
  /** Breadcrumb: current page label (default: the category title) and links before it (e.g. Services). */
  crumb?: string;
  trail?: { name: string; href: string }[];
  /** Second banner button (default: "All <category> Services" → /services#<category>). */
  backLink?: { label: string; href: string };
  /** Call to action shown under the Benefits list. */
  benefitsCta?: React.ReactNode;
  /** Frequently asked questions, shown as the site's FAQ accordion after the topics. */
  faqs?: { q: string; a: string }[];
  /** Closing call to action under the details section (e.g. a CtaPanel). */
  closing?: React.ReactNode;
}) {
  const category = categoryForSlug(slug);
  const banner = CATEGORY_BANNER[category.id];
  return (
    <>
      <PageBanner image={banner.src} imageAlt={banner.alt} crumb={crumb ?? category.title} trail={trail} title={heading} sub={price} text={description}>
        <ConsultationButton service={interest} className="btn btn-p">
          {ctaLabel} <Icon name="arrow" size={17} />
        </ConsultationButton>
        <Link className="btn btn-o" href={backLink?.href ?? `/services#${category.id}`}>
          {backLink?.label ?? `All ${category.title} Services`} <Icon name="arrow" size={17} />
        </Link>
      </PageBanner>

      <section className="sec sd" aria-label={`${heading} details`}>
        <div className="wrap sd-grid">
          <div className="sd-main">
            {children}

            {benefits.length > 0 && (
              <div className="sd-block rv">
                <Label num="01">Benefits</Label>
                <h2>{benefitsTitle}</h2>
                <ul className="sd-ben">
                  {benefits.map((b) => (
                    <li key={b}>
                      <span className="sd-ben-ic">
                        <Icon name="checkCircle" size={20} />
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                {benefitsCta && <div className="svc-cta btns">{benefitsCta}</div>}
              </div>
            )}

            <div className="sd-block rv">
              <Label num={benefits.length > 0 ? "02" : "01"}>Topics</Label>
              <h2>Everything You Need to Know</h2>
              <div className="acc sd-acc">
                {topics.map((t, i) => (
                  <details key={t.title} className="acc-i" open={i === 0}>
                    <summary className="acc-b">
                      <span className="acc-n">{String(i + 1).padStart(2, "0")}</span>
                      <h3 className="acc-q" style={t.boldTitle ? { fontWeight: 700 } : undefined}>
                        {t.title}
                      </h3>
                      <span className="acc-x" aria-hidden />
                    </summary>
                    <div className="sd-acc-p">
                      {t.intro && <p>{t.intro}</p>}
                      {t.entries?.map((e) => (
                        <p key={e.title}>
                          <b>{e.title}</b>
                          <br />
                          {e.text}
                        </p>
                      ))}
                      {t.faqs?.map((f) => (
                        <p key={f.q}>
                          <b>{f.q}</b>
                          <br />
                          {f.a}
                        </p>
                      ))}
                      {t.items && t.items.length > 0 && (
                        <ul className="ticks">
                          {t.items.map((it) => (
                            <li key={it}>
                              <Icon name="checkCircle" />
                              <span>{it}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {t.note && <p className="sd-note">{t.note}</p>}
                    </div>
                  </details>
                ))}
              </div>
            </div>
            {faqs && faqs.length > 0 && (
              <div className="sd-block rv">
                <Label num={String((benefits.length > 0 ? 2 : 1) + 1).padStart(2, "0")}>FAQs</Label>
                <h2>Frequently Asked Questions</h2>
                <ServicesFaq faqs={faqs} />
              </div>
            )}
            {note && <p className="sd-note">{note}</p>}
          </div>

          <aside className="sd-side">
            <ServicesConsultForm interest={interest} />

            <Link className="sd-promo" href="/resources/startup-checklist">
              <span className="faq-ci">
                <Icon name="checkCircle" size={22} />
              </span>
              <b>Your free Startup Checklist</b>
              <p>Startup Compliance &amp; Funding Checklist 2026 — every registration, certificate and scheme in one list.</p>
              <span className="sd-promo-go">
                Open the checklist <Icon name="arrow" size={16} />
              </span>
            </Link>

            <nav className="sd-cats" aria-label="Service categories">
              <p>Explore other services</p>
              {serviceSections.map((s) => (
                <Link key={s.id} href={`/services#${s.id}`} aria-current={s.id === category.id ? "true" : undefined}>
                  <span className="sd-cat-ic">
                    <Icon name={CATEGORY_ICON[s.id] ?? "rocket"} size={18} />
                  </span>
                  {s.title}
                  <Icon name="arrow" size={15} />
                </Link>
              ))}
            </nav>
          </aside>
        </div>
      </section>
      {closing}
    </>
  );
}
