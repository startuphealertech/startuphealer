export type Service = {
  slug: string;
  name: string; // short card name used on home page
  title: string;
  short: string;
  description: string;
  features: string[];
  benefits: string[];
  price: string;
  timeline?: string;
  icon: "rocket" | "industry" | "gst" | "iso" | "trademark" | "company" | "funding" | "web" | "marketing";
  keywords: string[];
};

export const services: Service[] = [
  {
    slug: "startup-india-certificate",
    name: "Startup India Certificate",
    title: "Startup India Certificate",
    short: "Get recognized under the Startup India scheme with complete registration support.",
    description:
      "Unlock exclusive benefits including tax exemptions, faster patent approvals, and access to government tenders. We handle the entire certification process from eligibility assessment to final approval.",
    features: [
      "Eligibility assessment & consultation",
      "Complete document preparation & filing",
      "DPIIT registration support",
      "Government liaison & follow-up",
      "Certificate delivery & activation",
    ],
    benefits: ["Tax exemptions for 3 years", "IPR fast-track", "Access to government schemes"],
    price: "Starting from ₹5,000",
    icon: "rocket",
    keywords: ["Startup India registration", "DPIIT recognition", "Startup India certificate Jaipur"],
  },
  {
    slug: "msme-certificate",
    name: "MSME Certificate",
    title: "MSME Certificate",
    short: "Register your business under MSME and avail government benefits.",
    description:
      "Get your Udyam Registration Certificate and unlock benefits like collateral-free loans, subsidy schemes, and priority sector lending.",
    features: [
      "Udyam registration portal setup",
      "Business classification guidance",
      "Subsidy scheme consultation",
      "Annual compliance support",
      "Certificate issuance",
    ],
    benefits: ["Easy bank loans", "Government subsidies", "Lower interest rates"],
    price: "Starting from ₹1,000",
    icon: "industry",
    keywords: ["MSME registration", "Udyam registration", "MSME certificate online"],
  },
  {
    slug: "gst-registration",
    name: "GST Registration",
    title: "GST Registration",
    short: "Complete GST registration and compliance assistance.",
    description:
      "Simplify your GST journey with end-to-end registration, filing support, and compliance management. Stay penalty-free with our expert guidance.",
    features: [
      "GST number registration",
      "Monthly/Quarterly return filing",
      "Input tax credit optimization",
      "GST audit support",
      "Notice handling & consultation",
    ],
    benefits: ["Legal compliance", "Input tax benefits", "Invoice credibility"],
    price: "Starting from ₹2,500",
    icon: "gst",
    keywords: ["GST registration", "GST return filing", "GST consultant Jaipur"],
  },
  {
    slug: "iso-9001-certification",
    name: "ISO 9001-2015 Certification",
    title: "ISO 9001:2015 Certification",
    short: "International quality certification for your organization.",
    description:
      "Enhance credibility, improve processes, and access global markets with ISO certification. We provide complete documentation and audit support.",
    features: [
      "Gap analysis & consultation",
      "Complete documentation support",
      "Internal audit preparation",
      "External audit coordination",
      "Certificate issuance & maintenance",
    ],
    benefits: ["Global recognition", "Process improvement", "Customer trust"],
    price: "Starting from ₹3,300",
    icon: "iso",
    keywords: ["ISO 9001 certification", "ISO 9001:2015", "ISO certification consultant"],
  },
  // The former combined "Trademark & Company Registration" page was split into two pages to match the Services page
  // content (old URL /services/trademark-company-registration redirects to /services/trademark-registration).
  {
    slug: "company-registration",
    name: "Company Registration",
    title: "Company Registration",
    short: "Set up your business as a proper legal entity.",
    description:
      "Set up your business as a proper legal entity. We help you choose the right structure and complete the registration.",
    features: ["Company name approval (RoC)", "MOA/AOA drafting", "PAN, TAN & other registrations"],
    benefits: ["Legal business entity", "Business credibility"],
    timeline: "Company: 7-10 days",
    price: "Company from ₹12,999",
    icon: "company",
    keywords: ["Company registration", "Private limited company registration", "Company incorporation", "LLP registration"],
  },
  {
    slug: "trademark-registration",
    name: "Trademark Registration",
    title: "Trademark Registration",
    short: "Protect your brand name, logo or tagline.",
    description:
      "Protect your brand name, logo or tagline so that nobody else can use it for similar products or services.",
    features: ["Comprehensive trademark search", "Application drafting & filing"],
    benefits: ["Legal protection", "Brand ownership"],
    timeline: "Trademark: 12-18 months",
    price: "Trademark from ₹9,000",
    icon: "trademark",
    keywords: ["Trademark registration", "Brand registration", "Logo trademark"],
  },
  {
    slug: "funding-investment-support",
    name: "Funding & Investment",
    title: "Funding & Investment Support",
    short: "Guidance on the funding options that suit your business.",
    description:
      "Get guidance on the funding options that suit your business, whether you are just starting or ready to scale.",
    // Funding details are "TO CONFIRM WITH YOUR TEAM" (Services page content) - no unconfirmed inclusions listed.
    features: [],
    benefits: [],
    price: "Custom packages from ₹25,000",
    icon: "funding",
    keywords: ["Startup funding", "Funding support", "Business funding guidance"],
  },
  {
    // Renamed from /services/web-design-development (redirects here).
    slug: "website-design-development",
    name: "Website Design & Development",
    title: "Website Design & Development",
    short: "Modern, responsive, and conversion-focused websites.",
    description:
      "Build a stunning online presence that converts visitors into customers. Custom designs, SEO optimization, and mobile-first approach included.",
    features: [
      "Custom UI/UX design",
      "Responsive mobile layouts",
      "SEO-friendly development",
      "E-commerce integration",
      "Hosting & maintenance support",
    ],
    benefits: ["Professional presence", "Lead generation", "24/7 availability"],
    price: "Starting from ₹19,999",
    icon: "web",
    keywords: ["Website development", "Web design company Jaipur", "SEO friendly website"],
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    title: "Digital Marketing",
    short: "Data-driven strategies to grow your online presence.",
    description:
      "Reach your target audience effectively with SEO, social media, and performance marketing. We focus on ROI, not vanity metrics.",
    features: [
      "SEO & keyword strategy",
      "Social media management",
      "Google & Facebook ads",
      "Content marketing",
      "Analytics & reporting",
    ],
    benefits: ["Increased visibility", "Quality leads", "Brand awareness", "Ongoing campaigns"],
    price: "Starting from ₹14,999/month",
    icon: "marketing",
    keywords: ["Digital marketing agency", "SEO services", "Social media marketing"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
