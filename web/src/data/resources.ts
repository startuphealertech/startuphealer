import type { IconName } from "@/components/site/Icon";

// Content of the /resources hub (approved design: Banner → Blog · Guides · FAQs).
// Only real, published content goes here: the Blog section shows a "coming soon" card while `blogPosts`
// is empty, and the Guides grid ends with a "get a checklist for your business" consultation card.
export type ResourceCard = {
  title: string;
  /** Small label above the title, e.g. "Guide · Start Your Business". */
  category: string;
  href: string;
  /** Photo for the card top; without one the design's soft icon tile is shown. */
  image?: { src: string; alt: string };
  icon: IconName;
  text?: string;
  /** Link text, e.g. "Read guide". */
  action: string;
};

export const resourcesBanner = {
  title: "Guides and Answers for Founders.",
  text: "Practical reading for every stage of your business journey.",
  image: { src: "/images/hero-c2.jpg", alt: "A founder presenting ideas to her team in a bright office" },
};

export const blogSection = {
  id: "blog",
  label: "Blog",
  heading: "Articles for Founders",
  text: "Practical tips on registration, compliance, funding and growth.",
};

/** Add published articles here (newest first). */
export const blogPosts: ResourceCard[] = [];

export const guidesSection = {
  id: "guides",
  label: "Guides",
  heading: "Step-by-Step Guides",
  text: "Clear checklists for the most common registrations and next steps.",
};

export const guides: ResourceCard[] = [
  {
    title: "Startup Compliance & Funding Checklist 2026",
    category: "Guide · Start Your Business",
    href: "/resources/startup-checklist",
    image: { src: "/images/strategy.jpg", alt: "A team planning next steps with sticky notes on a wall" },
    icon: "map",
    text: "Every registration, certificate and scheme a new Indian startup needs — in the order most founders need them.",
    action: "Read guide",
  },
];

export const faqsSection = {
  id: "faqs",
  label: "FAQs",
  heading: "Frequently Asked Questions",
  text: "Quick answers about our services, timelines and how we work.",
};
