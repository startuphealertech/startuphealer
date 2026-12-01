// Card catalogue for /services: StartupHealer services + government schemes, grouped by category.
import { services, type Service } from "./services";
import { schemes, type Scheme } from "./schemes";

export type CatalogItem = {
  slug: string;
  title: string;
  description: string;
  amountLabel?: string;
  amount?: string;
  funding?: boolean;
};

// "Starting from ₹5,000" → "₹5,000"; "Trademark from ₹9,000 | Company from ₹12,999" → "₹9,000"
const startingPrice = (price: string) => price.match(/₹[\d,]+(?:\/month)?/)?.[0];

const fromService = (s: Service, withPrice = false): CatalogItem => ({
  slug: s.slug,
  title: s.name,
  description: s.short,
  ...(withPrice && startingPrice(s.price) ? { amountLabel: "STARTING", amount: startingPrice(s.price) } : {}),
  funding: s.slug === "funding-investment-support",
});

const fromScheme = (s: Scheme): CatalogItem => ({
  slug: s.slug,
  title: s.name,
  description: s.description,
  amountLabel: s.amountLabel,
  amount: s.amount,
  funding: true,
});

const svc = (slug: string, withPrice = false) => fromService(services.find((s) => s.slug === slug)!, withPrice);
const sch = (slug: string) => fromScheme(schemes.find((s) => s.slug === slug)!);

export const popular: CatalogItem[] = [
  sch("agri-preneur-cohort"),
  svc("startup-india-certificate", true),
  svc("msme-certificate", true),
  svc("gst-registration", true),
  svc("iso-9001-certification", true),
  svc("company-registration", true),
  svc("trademark-registration", true),
  svc("funding-investment-support", true),
];

// `bold`+`rest` = section heading; `button`+`label` = sidebar button text (visual only; link stays `#id`).
export const groups = [
// `id`s match the section anchors on the /services page (Start Your Business, Protect & Build Credibility, ...).
  { id: "start-your-business", bold: "Start", rest: "YourBusiness", button: "Start", label: "MyBusiness", items: [svc("startup-india-certificate"), svc("msme-certificate"), svc("gst-registration"), svc("company-registration")] },
  { id: "protect-and-build-credibility", bold: "Protect", rest: "YourBusiness", button: "Protect", label: "MyBusiness", items: [svc("trademark-registration"), svc("iso-9001-certification")] },
  { id: "raise-funds-and-grow", bold: "Fund", rest: "YourBusiness", button: "Fund", label: "MyBusiness", items: [svc("funding-investment-support")] },
  { id: "build-your-digital-presence", bold: "Grow", rest: "YourBusiness", button: "Grow", label: "MyBusiness", items: [svc("website-design-development"), svc("digital-marketing")] },
];

/** Cover colour per card (0 purple, 1 green, 2 blue, 3 pink, 4 cyan), same on list and detail page.
 *  Chosen so neighbouring cards in every row differ. */
const PALETTE: Record<string, number> = {
  "agri-preneur-cohort": 0,
  "startup-india-certificate": 1,
  "msme-certificate": 2,
  "gst-registration": 3,
  "iso-9001-certification": 4,
  "company-registration": 0,
  "trademark-registration": 3,
  "funding-investment-support": 1,
  "website-design-development": 2,
  "digital-marketing": 3,
};
export const paletteFor = (slug: string) => PALETTE[slug] ?? 0;
