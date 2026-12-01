import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { FaArrowDown, FaArrowRight, FaChevronRight, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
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
} from "@/data/servicesPage";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import HomeHeading from "@/components/home/HomeHeading";
import ConsultationButton from "@/components/consultation/ConsultationButton";
import ServicesTabs from "@/components/services/ServicesTabs";
import ServiceOfferCard from "@/components/services/ServiceOfferCard";
import ProcessTimeline from "@/components/services/ProcessTimeline";
import ServicesFaq from "@/components/services/ServicesFaq";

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

// Section order (content document): 1 Banner → 2 Choose Your Service (sticky tabs) → 3–6 the four categories
// → 7 How We Work → 8 FAQs → 9 Final call to action. Every "Get Started" / "Book a Free Consultation" opens the one
// shared consultation popup (components/consultation), with the service pre-selected where relevant.
export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
      <JsonLd data={itemListJsonLd} />
      <JsonLd data={faqJsonLd} />

      {/* ---------- 1. PAGE BANNER ---------- */}
      <section aria-labelledby="services-h1" className="relative overflow-hidden bg-navy-900 text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.35),transparent_55%)]" aria-hidden />
        <Image src="/images/leaf.png" alt="" width={520} height={390} className="pointer-events-none absolute -bottom-24 -right-24 w-80 opacity-30 mix-blend-multiply sm:w-[460px]" aria-hidden />
        <div className="container-x relative py-14 sm:py-20 lg:py-24">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm font-medium text-slate-300">
              {servicesBanner.breadcrumb.map((b, i) => {
                const last = i === servicesBanner.breadcrumb.length - 1;
                return (
                  <li key={b.href} className="flex items-center gap-2">
                    {last ? (
                      <span aria-current="page" className="text-emerald-300">
                        {b.name}
                      </span>
                    ) : (
                      <>
                        <Link href={b.href} className="hover:text-white hover:underline">
                          {b.name}
                        </Link>
                        <FaChevronRight size={10} aria-hidden className="text-slate-500" />
                      </>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
          <h1 id="services-h1" className="mt-5 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            {servicesBanner.heading}
          </h1>
          <div className="mt-5 h-1.5 w-24 rounded-full bg-gradient-to-r from-emerald-400 to-green-400" />
          <p className="mt-6 max-w-3xl text-xl font-semibold text-emerald-300 sm:text-2xl">{servicesBanner.subheading}</p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">{servicesBanner.description}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ConsultationButton className="btn btn-primary whitespace-nowrap px-7">
              {servicesBanner.primaryCta} <FaArrowRight aria-hidden />
            </ConsultationButton>
            <a
              href={`#${chooseSection.id}`}
              className="btn whitespace-nowrap border-2 border-white/80 px-7 text-white hover:-translate-y-px hover:bg-white hover:text-navy-900"
            >
              {servicesBanner.secondaryCta} <FaArrowDown aria-hidden />
            </a>
          </div>
        </div>
      </section>

      {/* ---------- 2. CHOOSE YOUR SERVICE (+ sticky tab bar) ---------- */}
      <section id={chooseSection.id} aria-labelledby="choose-h" className="scroll-mt-20 bg-white/95 py-14 sm:py-20">
        <div className="container-x">
          <HomeHeading id="choose-h" eyebrow={chooseSection.eyebrow} heading={chooseSection.heading} description={chooseSection.description} />
          <ServicesTabs
            regionId="service-sections"
            tabs={serviceSections.map((s) => ({ id: s.id, title: s.title, icon: s.icon, boxText: s.boxText }))}
          />
        </div>
      </section>

      {/* ---------- 3–6. SERVICE CATEGORIES ---------- */}
      <div id="service-sections">
        {serviceSections.map((sec, i) => (
          <section
            key={sec.id}
            id={sec.id}
            aria-labelledby={`${sec.id}-h`}
            // 64px header + 60px tab bar + breathing room, so the heading is never hidden under them
            className={`scroll-mt-36 py-14 sm:py-20 ${i % 2 === 0 ? "bg-slate-50/95" : "bg-white/95"}`}
          >
            <div className="container-x">
              <HomeHeading id={`${sec.id}-h`} eyebrow={sec.eyebrow} heading={sec.heading} description={sec.description} />
              <ul className={`grid gap-6 ${sec.services.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-3xl"}`}>
                {sec.services.map((o) => (
                  <li key={o.slug} className="reveal">
                    <ServiceOfferCard offer={o} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      {/* ---------- 7. HOW WE WORK ---------- */}
      <section aria-labelledby="process-h" className="bg-white/95 py-14 sm:py-20">
        <div className="container-x">
          <HomeHeading id="process-h" eyebrow={processSection.eyebrow} heading={processSection.heading} description={processSection.description} />
          <ProcessTimeline steps={processSection.steps} />
        </div>
      </section>

      {/* ---------- 8. FAQ ---------- */}
      <section id="faq" aria-labelledby="faq-h" className="scroll-mt-20 bg-slate-50/95 py-14 sm:py-20">
        <div className="container-x max-w-3xl">
          <h2 id="faq-h" className="mb-10 text-center text-3xl font-bold text-navy-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <ServicesFaq faqs={servicesFaqs} />
        </div>
      </section>

      {/* ---------- 9. FINAL CALL TO ACTION ---------- */}
      <section aria-labelledby="final-cta-h" className="container-x py-14 sm:py-20">
        <div className="relative overflow-hidden rounded-3xl bg-navy-900 px-6 py-12 text-center text-white shadow-2xl sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(16,185,129,0.35),transparent_60%)]" aria-hidden />
          <h2 id="final-cta-h" className="relative text-3xl font-bold sm:text-4xl">
            {finalCta.heading}
          </h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-slate-300 sm:text-lg">{finalCta.description}</p>
          <div className="relative mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <ConsultationButton className="btn btn-primary whitespace-nowrap px-7">{finalCta.consult}</ConsultationButton>
            {/* Number from src/data/site.ts (same as the header/footer/contact page). */}
            <a href={site.phoneHref} aria-label={`${finalCta.call}: ${site.phone}`} className="btn whitespace-nowrap border-2 border-white/80 px-7 text-white hover:bg-white hover:text-navy-900">
              <FaPhoneAlt aria-hidden /> {finalCta.call}
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn whitespace-nowrap bg-[#25D366] px-7 text-white hover:brightness-95"
            >
              <FaWhatsapp aria-hidden /> {finalCta.whatsapp}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
