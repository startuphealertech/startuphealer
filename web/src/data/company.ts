import { site } from "@/data/site";

// Company details shown in the website footer, managed in Admin → Company Details
// (MongoDB `sitecontents`, key "company"). These are the initial values, used until an admin saves
// and whenever the API cannot be reached, so the footer never breaks.

export type CompanySocials = { facebook: string; instagram: string; linkedin: string };

export type CompanyDetails = {
  name: string;
  tagline: string;
  description: string;
  email: string;
  phone: string;
  address: string;
  hours: string;
  socials: CompanySocials;
};

export const defaultCompany: CompanyDetails = {
  name: "StartupHealer",
  tagline: "We Don’t Just Consult — We Care. Your Growth Partner for Compliance, Funding, and Scale.",
  description: site.shortAbout,
  email: "sales@startuphealer.com",
  phone: "+91 96103 32259",
  address: site.address.full,
  hours: "Open · Closes 7:00 PM",
  socials: { ...site.socials },
};

const str = (v: unknown, fallback: string) => (typeof v === "string" ? v : fallback);

/** Saved values (possibly partial or from an older version) over the defaults. Social links may be "" (= hidden). */
export function mergeCompany(saved: unknown): CompanyDetails {
  if (!saved || typeof saved !== "object") return { ...defaultCompany, socials: { ...defaultCompany.socials } };
  const s = saved as Partial<Record<keyof CompanyDetails, unknown>> & { socials?: Partial<Record<keyof CompanySocials, unknown>> };
  const d = defaultCompany;
  return {
    name: str(s.name, d.name) || d.name,
    tagline: str(s.tagline, d.tagline),
    description: str(s.description, d.description),
    email: str(s.email, d.email) || d.email,
    phone: str(s.phone, d.phone) || d.phone,
    address: str(s.address, d.address),
    hours: str(s.hours, d.hours),
    socials: {
      facebook: str(s.socials?.facebook, d.socials.facebook),
      instagram: str(s.socials?.instagram, d.socials.instagram),
      linkedin: str(s.socials?.linkedin, d.socials.linkedin),
    },
  };
}

/** tel: link for a display number such as "+91 96103 32259". */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
