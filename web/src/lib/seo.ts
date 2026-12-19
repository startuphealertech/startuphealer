import type { Metadata } from "next";
import { SITE_URL, mapsLink, site } from "@/data/site";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noindex?: boolean;
};

export function pageMetadata({ title, description, path, keywords, noindex }: PageSeo): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url,
      title: `${title} | ${site.name}`,
      description,
      siteName: site.name,
      locale: "en_IN",
      images: [{ url: "/images/logo.jpeg", width: 773, height: 405, alt: site.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
      images: ["/images/logo.jpeg"],
    },
    robots: noindex ? { index: false, follow: false } : undefined,
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: site.name,
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.jpeg`,
  image: `${SITE_URL}/images/logo.jpeg`,
  description: site.description,
  email: site.email,
  telephone: site.phone,
  priceRange: "₹1,000 - ₹25,000+",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  // No GeoCoordinates: the office moved and verified coordinates for it are not on file; hasMap points to the address.
  hasMap: mapsLink(),
  areaServed: { "@type": "Country", name: "India" },
  sameAs: [site.socials.facebook, site.socials.instagram, site.socials.linkedin],
  // No aggregateRating / review here: Google does not allow a business to mark up ratings of itself on its own
  // site ("self-serving reviews") and may apply a manual action. The testimonials stay visible on the pages.
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: site.name,
  url: SITE_URL,
  inLanguage: "en-IN",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: `${SITE_URL}${it.path}`,
  })),
});
