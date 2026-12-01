// Home page content (text from "Startup Healer Home Page Content.pdf").
//
// Two kinds of data live here:
//  1. FIXED STRUCTURE (code-managed): page URLs, icons, the popup's dropdown options. Changing these could break
//     navigation or form validation, so they are not editable in the admin panel.
//  2. `defaultHomeContent`: all text, numbers, images, team members and partners. Admins can override it in
//     Admin → Homepage (stored in MongoDB, collection `sitecontents`, key "home"). These defaults are used until
//     something is saved there, and whenever the API cannot be reached.
// The shape of `HomeContent` must stay in sync with `homeContentSchema` in api/src/validators.js.

/* =====================================================================================
 * 1. FIXED STRUCTURE
 * ===================================================================================== */

// Consultation popup options. Keep in sync with JOURNEY_STAGES / SERVICE_CATEGORIES in api/src/validators.js.
export const JOURNEY_STAGES = ["I Have an Idea", "I Want to Start", "I Need Funding", "I Want to Grow"] as const;

export type CategoryIcon = "rocket" | "shield" | "funding" | "digital";

/** The four service categories (header dropdown, Home page cards, /services/<slug> pages). */
export const serviceCategories = [
  {
    slug: "start-your-business",
    title: "Start Your Business",
    icon: "rocket" as CategoryIcon,
    // Existing /services/[slug] detail pages for the listed services, in order.
    itemSlugs: ["startup-india-certificate", "msme-certificate", "gst-registration", "company-registration"],
  },
  {
    slug: "protect-and-build-credibility",
    title: "Protect & Build Credibility",
    icon: "shield" as CategoryIcon,
    itemSlugs: ["trademark-registration", "iso-9001-certification"],
  },
  {
    slug: "raise-funds-and-grow",
    title: "Raise Funds & Grow",
    icon: "funding" as CategoryIcon,
    itemSlugs: ["funding-investment-support"],
  },
  {
    slug: "build-your-digital-presence",
    title: "Build Your Digital Presence",
    icon: "digital" as CategoryIcon,
    itemSlugs: ["website-design-development", "digital-marketing"],
  },
];

export const SERVICE_CATEGORY_TITLES = serviceCategories.map((c) => c.title);
/** Each category is a section of the Services page (old /services/<category> URLs redirect there). */
export const categoryHref = (slug: string) => `/services#${slug}`;
export const categoryIndex = (slug: string) => serviceCategories.findIndex((c) => c.slug === slug);

/** Journey cards (same order as the content): icon + destination category. */
export const JOURNEY_LINKS = [
  { icon: "idea", category: "start-your-business" },
  { icon: "start", category: "start-your-business" },
  { icon: "funding", category: "raise-funds-and-grow" },
  { icon: "grow", category: "build-your-digital-presence" },
];
export const DIGITAL_MARKETING_ICONS = ["ads", "seo", "social", "conversion", "automation", "analytics"];
export const WHY_ICONS = ["listen", "all", "talk", "support"];

/* =====================================================================================
 * 2. EDITABLE CONTENT (defaults)
 * ===================================================================================== */

type TitledText = { title: string; desc: string };

export type TeamMember = {
  name: string;
  role: string;
  about: string;
  skills: string[];
  /** "/images/team/x.jpg" (file in web/public) or an https:// URL. Empty = initials. */
  photo: string;
  /** Optional LinkedIn profile URL; makes the name a link. */
  linkedin: string;
};

export type Partner = {
  name: string;
  /** "/images/partners/x.png" or https:// URL. Empty = placeholder icon. */
  logo: string;
  desc: string;
  /** Optional website; when set the card opens it in a new tab. */
  url: string;
};

export type HomeContent = {
  hero: {
    heading: string;
    headingHighlight: string;
    subheading: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    handwritten: string;
    imageSrc: string;
    imageAlt: string;
  };
  numbers: { value: number; suffix: string; decimals: number; label: string }[];
  journey: { eyebrow: string; heading: string; description: string; cards: TitledText[] };
  services: {
    eyebrow: string;
    heading: string;
    description: string;
    linkLabel: string;
    /** Same order as `serviceCategories`; `items` same order as each category's `itemSlugs`. */
    cards: { items: string[] }[];
  };
  digitalMarketing: { eyebrow: string; heading: string; description: string; items: TitledText[] };
  why: {
    eyebrow: string;
    heading: string;
    subheading: string;
    description: string;
    imageSrc: string;
    imageAlt: string;
    cards: TitledText[];
  };
  team: { eyebrow: string; heading: string; description: string; cta: string; members: TeamMember[] };
  partners: { eyebrow: string; heading: string; description: string; cta: string; items: Partner[] };
};

export const defaultHomeContent: HomeContent = {
  hero: {
    heading: "We Don’t Just Consult —",
    headingHighlight: "We Care.",
    subheading: "Your Growth Partner for Compliance, Funding, and Scale.",
    description: "From idea to impact — get expert guidance, dedicated support, and a clear roadmap to grow your business.",
    primaryCta: "Talk to a Startup Expert",
    secondaryCta: "Explore Our Services",
    handwritten: "Your Idea. Our Support.",
    // Sample stock photo (Unsplash licence). The PDF asks for real team photos on the live site.
    imageSrc: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Startup founders working together on laptops around a table",
  },
  // PDF note: "Please check the numbers (500+, 95%, 4.9/5, 50+) are correct before publishing."
  numbers: [
    { value: 500, suffix: "+", decimals: 0, label: "Businesses Supported" },
    { value: 95, suffix: "%", decimals: 0, label: "Client Success Rate" },
    { value: 4.9, suffix: "/5", decimals: 1, label: "Client Rating" },
    { value: 50, suffix: "+", decimals: 0, label: "Expert Consultants" },
  ],
  journey: {
    eyebrow: "Your Business Journey",
    heading: "Where Are You in Your Business Journey?",
    description: "Choose your stage, and let’s find the right solution for you.",
    cards: [
      { title: "I Have an Idea", desc: "Turn your idea into a business." },
      { title: "I Want to Start", desc: "Registration and compliance." },
      { title: "I Need Funding", desc: "Explore funding options." },
      { title: "I Want to Grow", desc: "Scale your business." },
    ],
  },
  services: {
    eyebrow: "EXPLORE OUR SERVICES",
    heading: "Explore Our Services",
    description: "Choose the support that matches your next business milestone.",
    linkLabel: "Explore services",
    cards: [
      {
        items: ["Startup India Certificate", "MSME Certificate", "GST Registration", "Company Registration"],
      },
      {
        items: ["Trademark Registration", "ISO 9001:2015 Certification"],
      },
      {
        items: ["Funding & Investment Support"],
      },
      {
        items: ["Website Design & Development", "Digital Marketing"],
      },
    ],
  },
  digitalMarketing: {
    eyebrow: "Build Your Digital Presence",
    heading: "Digital Marketing Services",
    description: "",
    items: [
      {
        title: "Paid Advertising & Performance Marketing",
        desc: "Google, Meta and LinkedIn ad campaigns planned and optimised for leads and sales, not just clicks.",
      },
      {
        title: "SEO & Search Engine Optimisation",
        desc: "Keyword research, on-page improvements and content that help customers find your business on Google.",
      },
      { title: "Social Media & Content Marketing", desc: "Consistent posts, creatives and content calendars that build trust with your audience." },
      { title: "Website & Conversion Optimisation", desc: "Faster pages, clearer messaging and better forms that turn more visitors into enquiries." },
      {
        title: "Marketing Automation & Customer Engagement",
        desc: "Email, WhatsApp and CRM workflows that follow up with leads and keep customers coming back.",
      },
      {
        title: "Analytics, Tracking & Growth Strategy",
        desc: "Conversion tracking, reports and clear insights that show what is working and where to invest next.",
      },
    ],
  },
  why: {
    eyebrow: "WHY STARTUPHEALER",
    heading: "Good Businesses Need the Right People.",
    subheading: "And that’s where we come in.",
    description: "Starting and growing a business can feel overwhelming — with so many decisions, rules and moving parts.",
    // Sample stock photo (Unsplash licence): a small team around a laptop. Replace with a real team photo.
    imageSrc: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "A small team smiling and talking around a laptop",
    cards: [
      { title: "We Listen First", desc: "Understand your business, goals and challenges before suggesting solutions." },
      { title: "Everything in One Place", desc: "From registration to funding, get all the support you need under one roof." },
      { title: "Simple Communication", desc: "No jargon, no confusion. Just clear guidance in plain language." },
      { title: "Support That Continues", desc: "We’re here not just for the first step, but for your long-term growth." },
    ],
  },
  team: {
    eyebrow: "Meet the People Behind StartupHealer",
    heading: "Good ideas deserve the right people behind them.",
    description:
      "We’re here to make your business journey easier, from your first big idea to your next milestone. Get to know the people who make it happen.",
    cta: "Connect with our team",
    // No team photographs exist yet, so cards show initials until a photo is added (Admin → Homepage).
    members: [
      {
        name: "Lalit Paliwal",
        role: "Founder & CEO",
        about: "Turning business dreams into reality with 10+ years of startup experience and a passion for helping entrepreneurs succeed.",
        skills: ["Business Strategy", "Startup Funding", "Mentorship"],
        photo: "",
        linkedin: "",
      },
      {
        name: "Amit Kumar",
        role: "Co-Founder & COO",
        about: "Making the complicated stuff simpler, from business registrations and compliance to keeping operations on track.",
        skills: ["Operations", "Compliance", "Legal", "Documentation"],
        photo: "",
        linkedin: "",
      },
      {
        name: "Priya Singh",
        role: "Lead Startup Consultant",
        about: "Helping brands find their voice, reach the right audience and turn great ideas into growing businesses.",
        skills: ["Digital Marketing", "Branding", "Business Growth"],
        photo: "",
        linkedin: "",
      },
    ],
  },
  partners: {
    eyebrow: "OUR PARTNERS",
    heading: "Trusted by the Best. Backed by Strong Partnerships.",
    description: "We work with leading organisations to bring you better funding, compliance and growth opportunities.",
    cta: "Become a Partner",
    // PLACEHOLDERS from the PDF — replace with real partner details in Admin → Homepage.
    items: [
      { name: "Partner Name 1", logo: "", desc: "", url: "" },
      { name: "Partner Name 2", logo: "", desc: "", url: "" },
      { name: "Partner Name 3", logo: "", desc: "", url: "" },
      { name: "Partner Name 4", logo: "", desc: "", url: "" },
    ],
  },
};

/* =====================================================================================
 * Helpers
 * ===================================================================================== */

export type ServiceCategoryView = {
  slug: string;
  title: string;
  icon: CategoryIcon;
  items: { label: string; slug: string }[];
};

/** Fixed category structure + editable text → what the cards/pages render. */
export function categoryViews(content: HomeContent): ServiceCategoryView[] {
  return serviceCategories.map((c, i) => {
    const card = content.services.cards[i] ?? defaultHomeContent.services.cards[i];
    return {
      slug: c.slug,
      title: c.title,
      icon: c.icon,
      items: c.itemSlugs.map((slug, j) => ({ slug, label: card.items[j] ?? defaultHomeContent.services.cards[i].items[j] })),
    };
  });
}

export const getServiceCategory = (slug: string) => serviceCategories.find((c) => c.slug === slug);

/** Use stored content section-by-section; fall back to defaults for anything missing or malformed. */
export function mergeHomeContent(stored: unknown): HomeContent {
  if (!stored || typeof stored !== "object") return defaultHomeContent;
  const s = stored as Partial<HomeContent>;
  const out = { ...defaultHomeContent };
  for (const key of Object.keys(defaultHomeContent) as (keyof HomeContent)[]) {
    const def = defaultHomeContent[key];
    const val = s[key];
    if (val && typeof val === "object" && Array.isArray(val) === Array.isArray(def)) {
      (out as Record<string, unknown>)[key] = Array.isArray(def) ? val : { ...def, ...val };
    }
  }
  return out;
}
