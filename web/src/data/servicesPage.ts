// Services page content — text from "StartupHealer_Services_Page_Content.pdf" (7 pages), used as written.
// Shared by /services, the /services/[slug] detail pages (description, "How we help", "Best for")
// and the consultation popup (service → category pre-selection).
import type { Service } from "./services";

export type ServiceOffer = {
  /** /services/<slug> detail page (existing routing). */
  slug: string;
  /** Exact service name; also the value pre-selected in the consultation popup. */
  name: string;
  icon: Service["icon"];
  description: string;
  help: string[];
  bestFor: string;
  /** "consult" = Get Started opens the consultation popup; "link" = button goes to the detail page. */
  action: { type: "consult"; label: string } | { type: "link"; label: string };
  /** Digital Marketing lists its six service groups instead of "How we help". */
  includesIntro?: string;
};

export type ServiceSection = {
  id: string; // section anchor; same slugs as the Home page categories
  title: string; // category title (= consultation popup "Which service do you need?" option)
  icon: "rocket" | "shield" | "funding" | "digital";
  boxText: string; // Section 2 box text
  eyebrow: string;
  heading: string;
  description: string;
  services: ServiceOffer[];
  /** Shown only when set: content the StartupHealer team still has to confirm. */
  toConfirm?: string;
};

const getStarted = { type: "consult", label: "Get Started" } as const;

export const servicesBanner = {
  breadcrumb: [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
  ],
  heading: "Our Services",
  subheading: "Everything Your Business Needs, Under One Roof.",
  description: "From registration and compliance to funding and digital growth, we support you at every stage of your business journey.",
  primaryCta: "Book a Free Consultation",
  secondaryCta: "Explore Services",
};

export const chooseSection = {
  id: "choose-your-service",
  eyebrow: "OUR SERVICES",
  heading: "Choose the Support You Need",
  description: "Pick a category to see what we offer.",
};

export const DIGITAL_MARKETING_GROUPS = [
  "Paid Advertising & Performance Marketing",
  "SEO & Search Engine Optimisation",
  "Social Media & Content Marketing",
  "Website & Conversion Optimisation",
  "Marketing Automation & Customer Engagement",
  "Analytics, Tracking & Growth Strategy",
];

export const serviceSections: ServiceSection[] = [
  {
    id: "start-your-business",
    title: "Start Your Business",
    icon: "rocket",
    boxText: "Startup India, MSME, GST and Company Registration.",
    eyebrow: "START YOUR BUSINESS",
    heading: "Start Your Business the Right Way",
    description:
      "Starting a business comes with many forms, rules and decisions. We handle the paperwork and guide you step by step, so you can focus on your idea.",
    services: [
      {
        slug: "startup-india-certificate",
        name: "Startup India Certificate",
        icon: "rocket",
        description:
          "Get your business recognised under the Government of India’s Startup India initiative and get access to schemes and benefits you may be eligible for.",
        help: ["Check if your business is eligible", "Prepare and submit your application", "Guide you on the benefits available after recognition"],
        bestFor: "New startups and early-stage founders",
        action: getStarted,
      },
      {
        slug: "msme-certificate",
        name: "MSME Certificate",
        icon: "industry",
        description:
          "Register your business as a Micro, Small or Medium Enterprise (Udyam Registration) to access government schemes, easier loans and other support.",
        help: ["Check the right category for your business", "Prepare and submit your registration", "Share your certificate and explain how to use it"],
        bestFor: "Small businesses, shops, manufacturers and service providers",
        action: getStarted,
      },
      {
        slug: "gst-registration",
        name: "GST Registration",
        icon: "gst",
        description: "Get your business registered for GST so you can run your business legally, issue GST invoices and claim input tax credit.",
        help: ["Check if GST is needed for your business", "Collect your documents and file the application", "Guide you on what to do after registration"],
        bestFor: "Businesses selling products or services in India",
        action: getStarted,
      },
      {
        slug: "company-registration",
        name: "Company Registration",
        icon: "company",
        description: "Set up your business as a proper legal entity. We help you choose the right structure and complete the registration.",
        help: [
          "Explain the options in plain language (Private Limited, LLP, One Person Company and more)",
          "Help you choose the structure that fits your goals",
          "Prepare and file all registration documents",
        ],
        bestFor: "Founders who want to start a registered company",
        action: getStarted,
      },
    ],
  },
  {
    id: "protect-and-build-credibility",
    title: "Protect & Build Credibility",
    icon: "shield",
    boxText: "Trademark Registration and ISO 9001:2015 Certification.",
    eyebrow: "PROTECT & BUILD CREDIBILITY",
    heading: "Protect Your Brand. Earn Customer Trust.",
    description: "Your brand is one of your most valuable assets. We help you protect it and show customers that your business can be trusted.",
    services: [
      {
        slug: "trademark-registration",
        name: "Trademark Registration",
        icon: "trademark",
        description: "Protect your brand name, logo or tagline so that nobody else can use it for similar products or services.",
        help: ["Search to check if your name or logo is available", "Prepare and file your trademark application", "Guide you through the process until completion"],
        bestFor: "Any business with a brand name, logo or tagline",
        action: getStarted,
      },
      {
        slug: "iso-9001-certification",
        name: "ISO 9001:2015 Certification",
        icon: "iso",
        description: "Show customers and partners that your business follows international standards for quality management.",
        help: [
          "Explain what ISO 9001:2015 means for your business",
          "Help prepare the documents and processes needed",
          "Support you through the certification process",
        ],
        bestFor: "Businesses that want to win larger clients, tenders and customer trust",
        action: getStarted,
      },
    ],
  },
  {
    id: "raise-funds-and-grow",
    title: "Raise Funds & Grow",
    icon: "funding",
    boxText: "Funding and investment support for your business.",
    eyebrow: "RAISE FUNDS & GROW",
    heading: "Find the Right Funding for Your Business",
    description: "Every business needs funding at some point. We help you understand your options and get ready to approach the right source.",
    // PDF: "TO CONFIRM WITH YOUR TEAM: please check this list matches what your funding service really includes
    // (for example business plan, pitch deck, loan support, grant or scheme guidance, investor introductions)."
    // Kept exactly as written until confirmed; nothing else is promised.
    services: [
      {
        slug: "funding-investment-support",
        name: "Funding & Investment Support",
        icon: "funding",
        description: "Get guidance on the funding options that suit your business, whether you are just starting or ready to scale.",
        help: ["Understand your funding needs and options", "Prepare your business for investors, banks and schemes", "Mentorship and guidance throughout the process"],
        bestFor: "Startups and growing businesses looking for funds",
        action: getStarted,
      },
    ],
  },
  {
    id: "build-your-digital-presence",
    title: "Build Your Digital Presence",
    icon: "digital",
    boxText: "Website Design & Development and Digital Marketing.",
    eyebrow: "BUILD YOUR DIGITAL PRESENCE",
    heading: "Get Found Online. Get Chosen by Customers.",
    description: "Today, customers look for you online first. We help you build a strong online presence that brings in the right customers.",
    services: [
      {
        slug: "website-design-development",
        name: "Website Design & Development",
        icon: "web",
        description: "A professional, fast and mobile-friendly website that shows your brand clearly and turns visitors into customers.",
        help: ["Modern design that matches your brand", "Works smoothly on mobile, tablet and desktop", "Built to be easy to update and ready to grow"],
        bestFor: "New businesses and existing businesses that need a better website",
        action: getStarted,
      },
      {
        slug: "digital-marketing",
        name: "Digital Marketing",
        icon: "marketing",
        description: "Reach more customers and grow your business with marketing that is planned, tracked and focused on results.",
        includesIntro: "Our Digital Marketing services include:",
        help: DIGITAL_MARKETING_GROUPS,
        bestFor: "Businesses that want more leads, more visibility and steady growth",
        action: { type: "link", label: "Explore Digital Marketing" },
      },
    ],
  },
];

export const processSection = {
  eyebrow: "OUR PROCESS",
  heading: "Simple Steps. Clear Support.",
  description: "We keep the process easy to understand from the first call to the final result.",
  steps: [
    { title: "We Listen", text: "We understand your business, your goals and your challenges first.", icon: "listen" },
    { title: "We Plan", text: "We suggest the right services and give you a clear roadmap.", icon: "plan" },
    { title: "We Do the Work", text: "Our experts take care of the paperwork, filings and setup for you.", icon: "work" },
    { title: "We Stay With You", text: "We keep supporting you as your business grows.", icon: "support" },
  ],
};

// PDF: "Answers are kept general and safe. Please add exact fees, timelines and document lists only after your team confirms them."
export const servicesFaqs = [
  {
    q: "Is the first consultation really free?",
    a: "Yes. You can book a free consultation to tell us about your business. Our startup expert will explain which services you need and what the next steps are.",
  },
  {
    q: "I only have an idea. Can you still help me?",
    a: "Absolutely. Many of our clients come to us at the idea stage. We help you plan, choose the right structure and register your business step by step.",
  },
  {
    q: "How do I know which registration my business needs?",
    a: "It depends on your business type, size and goals. In your free consultation, our expert will check your situation and suggest what you need, such as Company Registration, GST, MSME or Startup India.",
  },
  {
    q: "Is MSME registration compulsory?",
    a: "It is not compulsory for every business, but it can help you access government schemes, easier loans and other benefits. We will tell you whether it makes sense for you.",
  },
  {
    q: "Do I need GST registration?",
    a: "It depends on your business type, turnover and the places you sell to. We will check this for you and register you if it is needed.",
  },
  {
    q: "How long does each service take?",
    a: "The time depends on the service and on government processing. After understanding your needs, our expert will share an estimated time for your case.",
  },
  {
    q: "What documents will I need?",
    a: "Each service needs different documents. Once you choose a service, we will share a clear checklist and help you with every step.",
  },
  {
    q: "Will you support me after the registration is done?",
    a: "Yes. We are here for your long-term growth, not just the first step. You can come back to us for funding, compliance, branding and digital marketing.",
  },
  {
    q: "How do I get started?",
    a: "Click “Book a Free Consultation”, fill in a short form, and our team will contact you.",
  },
];

export const finalCta = {
  // "Final website-wide conversion section" of StartupHealer_Detailed_Service_Page_Content-20.docx.
  heading: "Ready to Take the Next Step in Your Business Journey?",
  description:
    "Tell us what you are building and where you need support. The StartupHealer team will understand your requirements and help you identify the next practical steps.",
  consult: "Book a Free Consultation",
  call: "Call Us Now",
  whatsapp: "Chat on WhatsApp",
};

export const servicesSeo = {
  title: "Startup Registration, Compliance & Funding Services | StartupHealer",
  description:
    "StartupHealer services: Startup India, MSME, GST, company and trademark registration, ISO 9001, funding support, websites and digital marketing.",
};

/* ---------- helpers ---------- */
export const allServiceOffers = serviceSections.flatMap((s) => s.services.map((o) => ({ ...o, category: s.title })));
/** Specific service names accepted by the consultation popup / API (keep in sync with SPECIFIC_SERVICES in api/src/validators.js). */
export const SPECIFIC_SERVICES = allServiceOffers.map((o) => o.name);
export const categoryOfService = (name: string) => allServiceOffers.find((o) => o.name === name)?.category;
export const getServiceOffer = (slug: string) => allServiceOffers.find((o) => o.slug === slug);
