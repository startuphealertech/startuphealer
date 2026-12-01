// Structured success stories for /success-stories and /success-stories/[slug].
//
// Source of truth: the verified client reviews in `content.ts` (exact words from startuphealer.com).
// Everything below is derived from those reviews only — no invented clients, numbers or results.
// - `industry` is taken from the registered company name, and left undefined where the name doesn't say.
// - `achievements` restate what the client wrote in their review.
// Optional fields (`logo`, `background`, `challenge`) are for real details to be added later;
// the pages simply skip them while they're empty.
import { successStories } from "./content";
import { services, type Service } from "./services";

export type StoryCategory = "Registration" | "Certification" | "Incubation & Schemes";

export type Story = {
  id: number;
  slug: string;
  company: string;
  person: string;
  /** e.g. "Director" — only when the client gave it */
  title?: string;
  industry?: string;
  category: StoryCategory;
  /** Services / approvals the client mentioned (tags from content.ts) */
  services: string[];
  headline: string;
  summary: string;
  achievements: string[];
  quote: string;
  rating: number;
  /** Optional real logo/photo under /public, e.g. "/images/stories/acme.png" */
  logo?: string;
  background?: string;
  challenge?: string;
};

// Tags that map to a StartupHealer service page.
const TAG_TO_SERVICE: Record<string, string> = {
  "Startup India": "startup-india-certificate",
  MSME: "msme-certificate",
  "ISO 9001": "iso-9001-certification",
  CE: "iso-9001-certification",
  GMP: "iso-9001-certification",
};

const details: Record<number, Omit<Story, "id" | "slug" | "company" | "person" | "title" | "services" | "quote" | "rating">> = {
  1: {
    industry: "Health & Wellness",
    category: "Incubation & Schemes",
    headline: "MSME Hackathon 5.0 incubation approval received",
    summary: "Guided through the MSME and incubation approval journey, ending in an MSME Hackathon 5.0 incubation approval.",
    achievements: ["MSME Hackathon 5.0 incubation approval", "End-to-end MSME application guidance"],
  },
  2: {
    industry: "Surgical Products & Exports",
    category: "Certification",
    headline: "ISO 9001, CE & GMP certified for international markets",
    summary: "Achieved ISO 9001, CE and GMP certifications, making the company fully compliant and ready to expand into new international markets.",
    achievements: ["ISO 9001 certification", "CE certification", "GMP certification", "Fully compliant for international expansion"],
  },
  3: {
    category: "Incubation & Schemes",
    headline: "SIC and iStart Rajasthan applications made simple",
    summary: "Completed the SIC and iStart Rajasthan application process with a simple, hassle-free experience.",
    achievements: ["SIC application completed", "iStart Rajasthan application completed"],
  },
  4: {
    industry: "Fashion & Apparel",
    category: "Incubation & Schemes",
    headline: "SIC and iStart Rajasthan handled end-to-end",
    summary: "SIC and iStart Rajasthan applications with clear guidance and every document handled for a stress-free process.",
    achievements: ["SIC application completed", "iStart Rajasthan application completed", "All documentation handled"],
  },
  5: {
    industry: "Property Management",
    category: "Registration",
    headline: "SIC and MSME registrations achieved",
    summary: "Both SIC and MSME registrations completed, with every document handled correctly and on time.",
    achievements: ["SIC registration", "MSME registration", "Documents handled correctly and on time"],
  },
  6: {
    industry: "Textiles & Yarn",
    category: "Registration",
    headline: "SIC registration done quickly",
    summary: "A quick, simple and hassle-free SIC registration with professional support throughout.",
    achievements: ["SIC registration completed"],
  },
  7: {
    industry: "Web & IT Services",
    category: "Registration",
    headline: "Startup India certification completed",
    summary: "Startup India registration completed smoothly with clear communication and hands-on support.",
    achievements: ["Startup India certification"],
  },
  8: {
    category: "Registration",
    headline: "SIC, MSME and Startup India in one journey",
    summary: "From SIC registration to MSME and Startup India applications, plus the MSME Hackathon 5.0, with timely updates at every step.",
    achievements: ["SIC registration", "MSME application", "Startup India application", "MSME Hackathon 5.0 support"],
  },
};

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// content.ts stores "Director, Company" or just "Company" in `role`.
function splitRole(role: string) {
  const m = role.match(/^(Director),\s*(.+)$/);
  return m ? { title: m[1], company: m[2] } : { title: undefined, company: role };
}

export const stories: Story[] = successStories.map((t) => {
  const { title, company } = splitRole(t.role);
  return {
    id: t.id,
    slug: slugify(company),
    company,
    person: t.name,
    title,
    services: t.tags,
    quote: t.content,
    rating: t.rating,
    ...details[t.id],
  };
});

export const getStory = (slug: string) => stories.find((s) => s.slug === slug);

/** StartupHealer service pages related to a story (deduped). */
export function storyServices(story: Story): Service[] {
  const slugs = [...new Set(story.services.map((t) => TAG_TO_SERVICE[t]).filter(Boolean))];
  return slugs.map((slug) => services.find((s) => s.slug === slug)).filter((s): s is Service => !!s);
}

/** Service tags with how many stories mention them, most common first. */
export const serviceCounts = Object.entries(
  stories.flatMap((s) => s.services).reduce<Record<string, number>>((acc, t) => ((acc[t] = (acc[t] || 0) + 1), acc), {}),
)
  .map(([tag, count]) => ({ tag, count }))
  .sort((a, b) => b.count - a.count);

// Stages of a StartupHealer engagement (mirrors "How it works" on the service pages).
// Every story above is a completed engagement, per the client's own review.
export const journeyStages = [
  { label: "Consultation", short: "Consult" },
  { label: "Documents", short: "Docs" },
  { label: "Filing", short: "Filing" },
  { label: "Follow-up", short: "Follow-up" },
  { label: "Delivered", short: "Done" },
] as const;

// Status strip on the /success-stories record board.
export const recordStages = ["Document", "Application", "Follow-up", "Approval", "Delivered"] as const;
