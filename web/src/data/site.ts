import type { IconName } from "@/components/site/Icon";

// Canonical origin for URLs, sitemap and Open Graph. A non-local http:// value is upgraded to https://
// so production canonicals are always HTTPS.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://startuphealer.com")
  .replace(/\/$/, "")
  .replace(/^http:\/\/(?!localhost|127\.0\.0\.1)/, "https://");

/** 1200×630 social share card (Open Graph / Twitter / schema image), built from the brand colours and logo. */
export const OG_IMAGE = "/images/og-cover.jpg";

export const site = {
  name: "StartupHealer",
  legalName: "StartupHealer",
  tagline: "We Don't Just Consult — We Care",
  description:
    "StartupHealer is your growth partner for Compliance, Funding and Scale. Startup India (DPIIT), MSME, GST, ISO 9001, Trademark & Company Registration, Funding support, Web Design and Digital Marketing for Indian startups — Jaipur, Rajasthan.",
  shortAbout:
    "At StartupHealer, we empower entrepreneurs with the right tools and guidance to launch, grow, and scale their businesses. From registrations and certifications to funding, branding, and digital growth — we are your trusted startup partner.",
  phone: "+91 9610332259",
  phoneHref: "tel:9610332259",
  whatsapp: "919610332259",
  whatsappText: "Hello! I want to get started with StartupHealer.",
  email: "sales@startuphealer.com",
  // Office address: the single source for the Contact page, map, footer defaults and JSON-LD.
  address: {
    line1: "2nd Floor, Startup Healer, Tonk Road,",
    line2: "Laxmi Colony, Madhuvan Colony, Barkat Nagar, Tonk Phatak,",
    line3: "Jaipur, Rajasthan 302015",
    full: "2nd Floor, Startup Healer, Tonk Road, Laxmi Colony, Madhuvan Colony, Barkat Nagar, Tonk Phatak, Jaipur, Rajasthan 302015",
    street: "2nd Floor, Startup Healer, Tonk Road, Laxmi Colony, Madhuvan Colony, Barkat Nagar, Tonk Phatak",
    area: "Tonk Phatak",
    locality: "Jaipur",
    region: "Rajasthan",
    postalCode: "302015",
    country: "IN",
  },
  socials: {
    facebook: "https://www.facebook.com/share/1YihEGHF8S/",
    instagram: "https://www.instagram.com/startuphealer?utm_source=qr&igsh=MTM0bHR3bm1iZ3h3eg==",
    linkedin:
      "https://www.linkedin.com/in/startup-healer-7773b2377?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
  },
};

export const whatsappLink = (text: string = site.whatsappText) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

/** Google Maps page for an address (defaults to the office): opens the location, with a Directions button. */
export const mapsLink = (address: string = site.address.full) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
/** Google Maps embed for an address (no API key needed). */
export const mapsEmbed = (address: string = site.address.full) =>
  `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;

// Header navigation (desktop bar + mobile drawer), in this order.
// "Success Stories" → /success-stories (the old /testimonials URL 301-redirects there).
// Items with `children` render a dropdown; `href` (optional for dropdowns) is the parent link itself.
// `match` = extra path prefixes that mark the item active. `heading` = small title shown at the top of the dropdown.
// Child `desc` / `icon` are the dropdown's second line and tile icon (approved design).
export type NavChild = { name: string; href: string; desc: string; icon: IconName };
export type NavItem = { name: string; href?: string; match?: string[]; heading?: string; allLabel?: string; children?: NavChild[] };

export const mainNav: NavItem[] = [
  { name: "Home", href: "/" },
  {
    name: "Services",
    href: "/services",
    heading: "Services",
    allLabel: "View all services",
    children: [
      { name: "Start Your Business", href: "/services#start-your-business", desc: "Startup India, MSME, GST and Company Registration.", icon: "rocket" },
      { name: "Protect & Build Credibility", href: "/services#protect-and-build-credibility", desc: "Trademark Registration and ISO 9001:2015 Certification.", icon: "shield" },
      { name: "Raise Funds & Grow", href: "/services#raise-funds-and-grow", desc: "Funding and investment support for your business.", icon: "coins" },
      { name: "Build Your Digital Presence", href: "/services#build-your-digital-presence", desc: "Website Design & Development and Digital Marketing.", icon: "monitor" },
    ],
  },
  { name: "About Us", href: "/about" },
  { name: "Success Stories", href: "/success-stories" },
  {
    name: "Resources",
    href: "/resources",
    match: ["/faq"],
    // Same three entries as the approved design; each opens its section of the /resources hub.
    children: [
      { name: "Blog", href: "/resources#blog", desc: "Articles for founders", icon: "layers" },
      { name: "Guides", href: "/resources#guides", desc: "Step-by-step guides", icon: "map" },
      { name: "FAQs", href: "/resources#faqs", desc: "Answers to common questions", icon: "chat" },
    ],
  },
  { name: "Contact", href: "/contact" },
];

export const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi", "Goa", "Gujarat",
  "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra",
  "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
];

export const PROFILE_ROLES = [
  { value: "Founder", label: "Are you a Founder?" },
  { value: "Mentor", label: "Are you a Mentor?" },
  { value: "Investor", label: "Are you an Investor?" },
  { value: "Business Analyst", label: "Are you a Business Analyst?" },
  { value: "Job Seeker", label: "Are you a Job seeker?" },
  { value: "Job Provider", label: "Are you a Job Provider?" },
  { value: "Website Seeker", label: "Are you looking for Website?" },
  { value: "Marketing Strategy Seeker", label: "Are you looking for Marketing Strategy?" },
];
