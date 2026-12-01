import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { services, getService } from "@/data/services";
import { schemes, getScheme } from "@/data/schemes";
import { paletteFor } from "@/data/serviceCatalog";
import { SITE_URL } from "@/data/site";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import ServiceDetail from "@/components/services/ServiceDetail";
import { getServiceOffer } from "@/data/servicesPage";
import { getHomeContent } from "@/lib/homeContent";
import ServiceOfferDetails from "@/components/services/ServiceOfferDetails";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...services, ...schemes].map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (s) {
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

// Same steps as before ("How it works").
const howItWorks = [
  "Free consultation: we understand your business and requirement.",
  "Documents: we share an exact checklist and prepare everything.",
  "Filing & follow-up: we handle submission and liaison.",
  "Delivery: you receive your certificate / deliverable.",
];

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  const sc = s ? undefined : getScheme(slug);
  if (!s && !sc) notFound();

  const name = s ? s.title : sc!.name;
  const breadcrumb = (
    <JsonLd
      data={breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name, path: `/services/${slug}` },
      ])}
    />
  );

  if (sc) {
    return (
      <>
        {breadcrumb}
        <ServiceDetail
          cover={{ title: sc.name, palette: paletteFor(sc.slug), amountLabel: sc.amountLabel, amount: sc.amount, funding: true }}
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
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: svc.title,
    description: offer?.description ?? `${svc.short} ${svc.description}`,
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
      <ServiceDetail
        cover={{
          title: svc.name,
          palette: paletteFor(svc.slug),
          amountLabel: price ? "STARTING" : undefined,
          amount: price,
          funding: svc.slug === "funding-investment-support",
        }}
        heading={offer ? svc.title : `${svc.title}: ${svc.short}`}
        description={offer?.description ?? svc.description}
        benefits={svc.benefits}
        topics={[
          ...(svc.features.length ? [{ title: "What's Included", items: svc.features }] : []),
          { title: "How It Works", items: howItWorks },
          { title: "Pricing & Timeline", items: [svc.price, ...(svc.timeline ? [svc.timeline] : [])] },
        ]}
        interest={svc.title}
      >
        {offer && <ServiceOfferDetails offer={offer} digitalMarketing={dmItems} />}
      </ServiceDetail>
    </>
  );
}
