import Image from "next/image";
import Link from "next/link";
import { faqs } from "@/data/content";
import { servicesFaqs } from "@/data/servicesPage";
import { blogPosts, blogSection, faqsSection, guides, guidesSection, resourcesBanner, type ResourceCard } from "@/data/resources";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { Label, PageBanner, SectionHead } from "@/components/ui/Sections";
import ServicesFaq from "@/components/services/ServicesFaq";
import ConsultationButton from "@/components/consultation/ConsultationButton";
import JsonLd from "@/components/JsonLd";
import Icon from "@/components/site/Icon";

export const metadata = pageMetadata({
  title: "Resources — Guides and Answers for Founders",
  description:
    "Free step-by-step guides and answers for Indian founders on Startup India, MSME, GST, ISO, trademark, compliance and funding.",
  path: "/resources",
});

function ResourceCardView({ card }: { card: ResourceCard }) {
  return (
    <article className="rs rv">
      <Link className="rs-img" href={card.href} tabIndex={-1} aria-hidden>
        {card.image ? (
          <Image src={card.image.src} alt="" width={800} height={400} sizes="(max-width: 760px) 100vw, 33vw" />
        ) : (
          <Icon name={card.icon} size={30} />
        )}
      </Link>
      <div className="rs-b">
        <span className="rs-cat">{card.category}</span>
        <h3>
          <Link href={card.href}>{card.title}</Link>
        </h3>
        {card.text && <p>{card.text}</p>}
        <Link className="rs-go" href={card.href}>
          {card.action} <Icon name="arrow" size={16} />
        </Link>
      </div>
    </article>
  );
}

// Resources hub of the approved design (resources.html): banner → section tabs → Blog → Guides → FAQs.
// Content: src/data/resources.ts (guides, posts) and the design's FAQs (src/data/servicesPage.ts); the full list is on /faq.
export default function ResourcesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Resources", path: "/resources" }])} />
      <PageBanner image={resourcesBanner.image.src} imageAlt={resourcesBanner.image.alt} crumb="Resources" title={resourcesBanner.title} text={resourcesBanner.text} />

      <nav className="sub-nav" aria-label="Resources sections">
        <div className="wrap">
          <a href="#blog">
            <Icon name="layers" size={17} /> Blog
          </a>
          <a href="#guides">
            <Icon name="map" size={17} /> Guides
          </a>
          <a href="#faqs">
            <Icon name="chat" size={17} /> FAQs
          </a>
        </div>
      </nav>

      <section className="sec res" id={blogSection.id} aria-labelledby="blog-h">
        <div className="wrap">
          <SectionHead id="blog-h" num="01" label={blogSection.label} title={blogSection.heading} text={blogSection.text} />
          <div className="rs-grid">
            {blogPosts.map((p) => (
              <ResourceCardView key={p.href} card={p} />
            ))}
            {blogPosts.length === 0 && (
              <div className="rs rs-note rv">
                <span className="rs-note-ic">
                  <Icon name="layers" size={24} />
                </span>
                <div>
                  <h3>Articles are on the way</h3>
                  <p>Our first articles for founders are being written. Until then, our guides and FAQs below cover the questions we hear most — or ask our expert directly.</p>
                </div>
                <ConsultationButton className="btn btn-s">
                  Ask a Startup Expert <Icon name="arrow" size={17} />
                </ConsultationButton>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="sec res alt" id={guidesSection.id} aria-labelledby="guides-h">
        <div className="wrap">
          <SectionHead id="guides-h" num="02" label={guidesSection.label} title={guidesSection.heading} text={guidesSection.text} />
          <div className="rs-grid">
            {guides.map((g) => (
              <ResourceCardView key={g.href} card={g} />
            ))}
            <article className="rs rs-ask rv">
              <div className="rs-b">
                <span className="rs-cat">Need something specific?</span>
                <h3>Get a checklist for your exact business</h3>
                <p>Tell us what you are building and our expert will list the registrations, documents and schemes that apply to you.</p>
                <ConsultationButton className="rs-go">
                  Book a Free Consultation <Icon name="arrow" size={16} />
                </ConsultationButton>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="sec faq" id={faqsSection.id} aria-labelledby="faqs-h">
        <div className="wrap faq-in">
          <div className="faq-l rv">
            <Label num="03">{faqsSection.label}</Label>
            <h2 id="faqs-h">{faqsSection.heading}</h2>
            <p className="lead">{faqsSection.text}</p>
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
            <Link className="btn btn-s rs-all" href="/faq">
              More answers on the FAQ page ({faqs.length}) <Icon name="arrow" size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
