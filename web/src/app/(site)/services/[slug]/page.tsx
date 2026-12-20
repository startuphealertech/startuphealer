import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { services, getService } from "@/data/services";
import { schemes, getScheme } from "@/data/schemes";
import { SITE_URL } from "@/data/site";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { PageBannerSkeleton } from "@/components/ui/Sections";
import ServiceDetail from "@/components/services/ServiceDetail";
import { finalCta, getServiceOffer, serviceSections } from "@/data/servicesPage";
import { site, whatsappLink } from "@/data/site";
import { CtaPanel } from "@/components/ui/Sections";
import ConsultationButton from "@/components/consultation/ConsultationButton";
import Icon from "@/components/site/Icon";
import ServiceCategoryDetail from "@/components/services/ServiceCategoryDetail";
import { getHomeContent } from "@/lib/homeContent";
import ServiceOfferDetails from "@/components/services/ServiceOfferDetails";
import { getServiceDetail } from "@/data/serviceDetails";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...serviceSections.map((c) => ({ slug: c.id })), ...[...services, ...schemes].map((s) => ({ slug: s.slug }))];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = serviceSections.find((c) => c.id === slug);
  if (cat)
    return pageMetadata({
      title: `${cat.title} — ${cat.heading}`,
      description: `${cat.description} ${cat.boxText}`.slice(0, 160),
      path: `/services/${cat.id}`,
      keywords: cat.services.map((o) => o.name),
    });
  const s = getService(slug);
  if (s) {
    const doc = getServiceDetail(slug);
    if (doc) return pageMetadata({ title: doc.seo.title, description: doc.seo.description, path: `/services/${s.slug}`, keywords: doc.seo.keywords });
    const offer = getServiceOffer(slug);
    return pageMetadata({
      title: `${s.title} — ${s.price}`,
      description: (offer?.description ?? `${s.short} ${s.description}`).slice(0, 160),
      path: `/services/${s.slug}`,
      keywords: s.keywords,
    });
  }
  const sc = getScheme(slug);
  if (!sc) return {};
  return pageMetadata({ title: sc.heading, description: sc.description.slice(0, 160), path: `/services/${sc.slug}`, keywords: sc.keywords });
}

// Same steps as before ("How it works"); only for a service without document content (serviceDetails.ts).
const howItWorks = [
  "Free consultation: we understand your business and requirement.",
  "Documents: we share an exact checklist and prepare everything.",
  "Filing & follow-up: we handle submission and liaison.",
  "Delivery: you receive your certificate / deliverable.",
];

// `params` is read inside <Suspense> so the route keeps one shared shell for instant navigations
// (Next.js 16: https://nextjs.org/docs/messages/instant-shell-url-data).
export default function ServiceDetailPage({ params }: Props) {
  return (
    <Suspense fallback={<PageBannerSkeleton />}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}

async function ServiceDetailContent({ params }: Props) {
  const { slug } = await params;

  // Category detail page ("View Details" on /services): /services/start-your-business etc.
  const catIndex = serviceSections.findIndex((c) => c.id === slug);
  if (catIndex >= 0) {
    const cat = serviceSections[catIndex];
    const dmGroups = cat.services.some((o) => o.slug === "digital-marketing") ? (await getHomeContent()).digitalMarketing.items.map((d) => d.title) : [];
    return (
      <>
        <JsonLd
          data={breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: cat.title, path: `/services/${cat.id}` },
          ])}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: cat.title,
            itemListElement: cat.services.map((o, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}/services/${o.slug}`, name: o.name })),
          }}
        />
        <ServiceCategoryDetail section={cat} index={catIndex} dmGroups={dmGroups} />
      </>
    );
  }

  const s = getService(slug);
  const sc = s ? undefined : getScheme(slug);
  if (!s && !sc) notFound();

  const name = s ? s.title : sc!.name;
  const breadcrumb = (
    <JsonLd
      data={breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: (s && getServiceDetail(slug)?.docTitle) || name, path: `/services/${slug}` },
      ])}
    />
  );

  if (sc) {
    return (
      <>
        {breadcrumb}
        <ServiceDetail
          slug={sc.slug}
          price={`${sc.amountLabel === "UPTO" ? "Up to" : "Starting"} ${sc.amount}`}
          heading={sc.heading}
          description={sc.description}
          benefits={sc.benefits}
          topics={sc.topics}
          interest={sc.name}
          note="StartupHealer is a private consultancy that helps with applications. Grants are awarded by the implementing incubator under RKVY-RAFTAAR; we are not affiliated with any government body."
        />
      </>
    );
  }

  const svc = s!;
  // Services page content (description, "How we help", "Best for", Get Started) for this service.
  const offer = getServiceOffer(svc.slug);
  const dmItems = svc.slug === "digital-marketing" ? (await getHomeContent()).digitalMarketing.items : undefined;
  const price = svc.price.match(/₹[\d,]+(?:\/month)?/)?.[0];
  const doc = getServiceDetail(svc.slug);
  const pricing = { title: "Pricing & Timeline", items: [svc.price, ...(svc.timeline ? [svc.timeline] : [])] };
  // Digital Marketing's card lists its six service groups, so "How StartupHealer helps" goes in the accordion (document order).
  // FAQs are shown in their own accordion block (one question per item), not as a topic.
  const docFaqs = doc?.topics.find((t) => t.faqs)?.faqs ?? [];
  const docBase = (doc?.topics ?? []).filter((t) => !t.faqs);
  const docTopics = dmItems
    ? docBase.flatMap((t) => (t.title === "Important things to know" ? [{ title: "How StartupHealer helps", items: doc!.help, boldTitle: true }, t] : [t]))
    : docBase;
  const consult = (
    <ConsultationButton service={svc.title} className="btn btn-p">
      Book a Free Consultation <Icon name="arrow" size={17} />
    </ConsultationButton>
  );
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: svc.title,
    description: doc?.heroText ?? offer?.description ?? `${svc.short} ${svc.description}`,
    serviceType: svc.title,
    url: `${SITE_URL}/services/${svc.slug}`,
    areaServed: { "@type": "Country", name: "India" },
    provider: { "@id": `${SITE_URL}/#organization` },
    offers: { "@type": "Offer", priceCurrency: "INR", description: svc.price },
  };

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      {breadcrumb}
      {docFaqs.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: docFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }}
        />
      )}
      {doc ? (
        <ServiceDetail
          slug={svc.slug}
          price={price ? `Starting ${price}` : undefined}
          heading={doc.heroHeading}
          description={doc.heroText}
          benefits={doc.benefits}
          benefitsTitle={doc.benefitsTitle}
          topics={[...docTopics, pricing]}
          interest={svc.title}
          ctaLabel="Book a Free Consultation"
          crumb={doc.docTitle}
          trail={[{ name: "Services", href: "/services" }]}
          backLink={{ label: "Back to Services", href: `/services#svc-${svc.slug}` }}
          benefitsCta={consult}
          faqs={docFaqs}
          closing={
            <CtaPanel title={finalCta.heading} text={finalCta.description}>
              <ConsultationButton service={svc.title} className="btn btn-w">
                {finalCta.consult} <Icon name="arrow" size={17} />
              </ConsultationButton>
              <a className="btn btn-o" href={site.phoneHref} aria-label={`${finalCta.call}: ${site.phone}`}>
                <Icon name="phone" size={17} /> {finalCta.call}
              </a>
              <a className="btn btn-o" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" size={17} /> {finalCta.whatsapp}
              </a>
            </CtaPanel>
          }
        >
          {offer && (
            <ServiceOfferDetails
              offer={{ ...offer, help: doc.help, bestFor: doc.bestFor }}
              digitalMarketing={dmItems}
              helpTitle="How StartupHealer helps"
              ctaLabel="Book a Free Consultation"
            />
          )}
        </ServiceDetail>
      ) : (
        <ServiceDetail
          slug={svc.slug}
          price={price ? `Starting ${price}` : undefined}
          heading={offer ? svc.title : `${svc.title}: ${svc.short}`}
          description={offer?.description ?? svc.description}
          benefits={svc.benefits}
          topics={[...(svc.features.length ? [{ title: "What's Included", items: svc.features }] : []), { title: "How It Works", items: howItWorks }, pricing]}
          interest={svc.title}
        >
          {offer && <ServiceOfferDetails offer={offer} digitalMarketing={dmItems} />}
        </ServiceDetail>
      )}
    </>
  );
}
