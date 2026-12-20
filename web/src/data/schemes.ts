// Government schemes StartupHealer helps founders apply for. Kept separate from `services`
// (paid StartupHealer packages, used across the site) so they only appear on /services pages.
//
// Facts below are taken from official RKVY-RAFTAAR AOP documents, e.g. the Central Agricultural
// University R-ABI call (cau.ac.in, "Agripreneurship Orientation Programme") and rkvy.nic.in.
// Terms that differ between incubators (stipend, region, contribution, dates) are flagged as
// "confirm with the incubator" instead of being stated as fact.

export type SchemeTopic = {
  title: string;
  intro?: string;
  items?: string[];
  /** Closing remark under the list (shown in the existing `.sd-note` style). */
  note?: string;
  /** Sub-headed paragraphs, e.g. the business structures on Company Registration. */
  entries?: { title: string; text: string }[];
  /** Question / answer pairs (service-page FAQs). */
  faqs?: { q: string; a: string }[];
  /** Show this topic's accordion title in bold (700), e.g. "How StartupHealer helps". */
  boldTitle?: boolean;
};

export type Scheme = {
  slug: string;
  name: string;
  /** Amount shown on the cover, e.g. "₹5 LAKH" */
  amount: string;
  amountLabel: "UPTO" | "STARTING";
  heading: string;
  description: string;
  benefits: string[];
  topics: SchemeTopic[];
  keywords: string[];
};

export const schemes: Scheme[] = [
  {
    slug: "agri-preneur-cohort",
    name: "Agri-Preneur Cohort",
    amount: "₹5 LAKH",
    amountLabel: "UPTO",
    heading: "Agri-Preneur Cohort: Orientation, Mentorship & Grant up to ₹5 Lakh for Agri Startups",
    description:
      "The Agri-Preneur Cohort is the Agripreneurship Orientation Programme (AOP) under RKVY-RAFTAAR, the Ministry of Agriculture & Farmers' Welfare scheme. Selected founders get a two-month mentored orientation at an RKVY-RAFTAAR agribusiness incubator and can then pitch for Idea/Pre-Seed grant-in-aid of up to ₹5 Lakh to turn their idea into a prototype or product. StartupHealer helps you prepare and submit a strong application.",
    benefits: [
      "Grant-in-Aid Up to ₹5 Lakh",
      "Two-Month Mentored Orientation",
      "Hosted by RKVY-RAFTAAR Agribusiness Incubators",
      "Agri-Tech, Food Processing & Allied Sectors",
      "Support to Incorporate Your Startup",
      "Pathway to Seed-Stage Incubation Funding",
    ],
    topics: [
      {
        title: "Scheme Overview and Sector Focus",
        intro:
          "RKVY-RAFTAAR supports agribusiness incubation by turning innovations into new ventures in agriculture and allied sectors. The AOP is its idea / pre-seed stage track.",
        items: [
          "Sectors: agri-biotech, precision farming, farm mechanisation, micro-irrigation, post-harvest processing, food processing, supply chain, farm retail, IoT/AI in agriculture, animal husbandry, dairy and fisheries, waste-to-wealth and more.",
          "Grant: Idea/Pre-Seed Stage grant-in-aid of up to ₹5 Lakh per startup to convert an idea into a prototype or product.",
          "Implementation: run in cohorts by RKVY-RAFTAAR agribusiness incubators (R-ABIs) at agricultural universities and institutes across India.",
        ],
      },
      {
        title: "Support & Mentorship Under the Cohort",
        items: [
          "Orientation: about two months of training cum internship (around 60 hours), online or in person depending on the incubator.",
          "Mentoring: guidance from experienced technology mentors and successful innovators on business concepts, strategy and markets.",
          "Incorporation: the incubator helps viable ideas incorporate as a company after the orientation.",
          "Next stage: startups can later apply to the incubator's seed-stage programme for larger grant support.",
          "Stipend, food and accommodation vary by incubator. Confirm with the incubator running the current cohort.",
        ],
      },
      {
        title: "Eligibility Criteria",
        items: [
          "Who can apply: students, youths and individuals with an innovative idea, or an applicant representing a team or company.",
          "Idea: one innovative idea based on technology, service, process or business platform that improves agriculture and allied activities.",
          "Plan: an initial business plan / proposal for the idea.",
          "Commitment: applicants are expected to pursue the venture full time and stay registered with the incubator through the pre-seed stage.",
          "Registration: the startup must be incorporated (a recognised Indian startup) before the grant is released.",
          "Some incubators add regional or other conditions. Confirm with the incubator running the current cohort.",
        ],
      },
      {
        title: "Application and Selection Process",
        intro: "Each incubator announces its own cohort with a fixed application window.",
        items: [
          "Apply: submit the incubator's application form with supporting documents within the cohort deadline.",
          "Screening: the incubator's committee shortlists applicants with a workable, innovative idea for the orientation batch.",
          "Pitch: after the orientation, interns present their business proposal; the committees evaluate progress and recommend startups for funding.",
          "Funding: selected startups receive Idea/Pre-Seed grant-in-aid of up to ₹5 Lakh. Release terms and any founder contribution are set by the incubator.",
        ],
      },
    ],
    keywords: ["Agri-Preneur Cohort", "RKVY-RAFTAAR AOP", "Agripreneurship Orientation Programme", "agri startup grant 5 lakh"],
  },
];

export const getScheme = (slug: string) => schemes.find((s) => s.slug === slug);
