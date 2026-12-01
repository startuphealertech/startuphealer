import Link from "next/link";
import { FaArrowLeft, FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/data/site";
import PrintButton from "@/components/PrintButton";

export const metadata = pageMetadata({
  title: "Startup Compliance & Funding Checklist 2026",
  description: "Free checklist of registrations, certificates and schemes for Indian startups.",
  path: "/resources/startup-checklist",
  noindex: true, // gated lead-magnet content
});

const sections = [
  {
    title: "1. Set up the legal entity",
    items: [
      "Choose structure: Private Limited / LLP / OPC / Partnership / Proprietorship",
      "Company name approval with RoC",
      "MOA / AOA drafting & incorporation certificate",
      "PAN & TAN for the business",
      "Open a current bank account",
    ],
  },
  {
    title: "2. Core registrations",
    items: [
      "GST registration (mandatory above turnover threshold or for inter-state / online sales)",
      "MSME / Udyam registration — collateral-free loans, subsidies, lower interest",
      "Shop & Establishment licence (state-specific)",
      "Professional tax registration (where applicable)",
    ],
  },
  {
    title: "3. Startup India (DPIIT) recognition",
    items: [
      "Check eligibility: entity < 10 years old, turnover < ₹100 Cr, working on innovation",
      "Prepare a short write-up of your innovation / scalability",
      "Apply for DPIIT recognition certificate",
      "Explore tax exemption (3 years), IPR fast-track and government tenders",
      "State schemes — e.g. iStart Rajasthan, SIC registration",
    ],
  },
  {
    title: "4. Protect your brand & quality",
    items: [
      "Trademark search & filing for your brand name / logo",
      "ISO 9001:2015 certification for process credibility",
      "Industry-specific certifications (CE, GMP, FSSAI, etc.)",
    ],
  },
  {
    title: "5. Get funding-ready",
    items: [
      "Professional pitch deck (problem, solution, market, traction, team, ask)",
      "3–5 year financial model",
      "Cap table & founder agreements",
      "Explore Seed Fund Scheme, incubation programmes & hackathons (e.g. MSME Hackathon 5.0)",
      "Build investor list & practise your pitch",
    ],
  },
  {
    title: "6. Go to market",
    items: [
      "SEO-friendly, mobile-first website",
      "Google Business Profile & social pages",
      "Performance marketing plan with clear ROI tracking",
    ],
  },
];

// Print / "Save as PDF": show only the checklist (no navbar, footer, floating buttons or background art).
// Scoped to this page; ticked boxes print as ticked.
const printCss = `
@media print {
  @page { margin: 14mm 12mm; }
  body { background: #fff !important; }
  body * { visibility: hidden !important; }
  #startup-checklist, #startup-checklist * { visibility: visible !important; }
  #startup-checklist { position: absolute; left: 0; top: 0; width: 100%; margin: 0; padding: 0; }
  #startup-checklist .no-print { display: none !important; }
  #startup-checklist section { box-shadow: none !important; break-inside: avoid; }
  #startup-checklist input[type="checkbox"] { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .site-bg { display: none !important; }
}`;

export default function ChecklistPage() {
  return (
    <>
      <style>{printCss}</style>
      <article id="startup-checklist" className="container-x max-w-3xl py-10 sm:py-14">
        <nav aria-label="Breadcrumb" className="no-print mb-6">
          <Link
            href="/services"
            className="-ml-3 inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-white hover:text-cyan-700 hover:shadow-sm focus-visible:outline-3 focus-visible:outline-cyan-300"
          >
            <FaArrowLeft aria-hidden className="text-xs" /> All Services
          </Link>
        </nav>

        <header className="card bg-white/95 p-6 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">Free Resource · StartupHealer</p>
          <h1 className="mt-2 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">Startup Compliance & Funding Checklist 2026</h1>
          <p className="mt-3 text-slate-600">Tick off each item as you go. Need help with any step? Our experts handle it end-to-end.</p>
          <div className="no-print mt-6">
            <PrintButton className="btn btn-primary" />
          </div>
        </header>

        <div className="mt-6 space-y-5">
          {sections.map((s) => {
            const [num, ...rest] = s.title.split(". ");
            return (
              <section key={s.title} aria-labelledby={`step-${num}`} className="card break-inside-avoid bg-white/95 p-5 sm:p-6">
                <h2 id={`step-${num}`} className="flex items-center gap-3 text-lg font-bold text-slate-900 sm:text-xl">
                  <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-emerald-500 text-base font-bold text-white">
                    {num}
                  </span>
                  <span>
                    <span className="sr-only">{num}. </span>
                    {rest.join(". ")}
                  </span>
                </h2>
                <ul className="mt-4 divide-y divide-slate-100">
                  {s.items.map((it, i) => (
                    <li key={it}>
                      <label
                        htmlFor={`item-${num}-${i}`}
                        className="flex cursor-pointer items-start gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-slate-50 has-[:checked]:bg-emerald-50/60"
                      >
                        <input
                          id={`item-${num}-${i}`}
                          type="checkbox"
                          className="peer mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded accent-emerald-600"
                        />
                        <span className="text-slate-700 transition-colors peer-checked:text-slate-400 peer-checked:line-through">{it}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        <aside className="mt-8 break-inside-avoid rounded-3xl border border-emerald-100 bg-gradient-to-r from-cyan-50 to-emerald-50 p-6 text-center sm:p-8">
          <p className="text-xl font-bold text-slate-900">Want us to do this for you?</p>
          <p className="mt-2 flex flex-col items-center justify-center gap-1 text-slate-700 sm:flex-row sm:gap-2">
            <a href={site.phoneHref} className="inline-flex items-center gap-2 font-semibold text-cyan-700 hover:underline">
              <FaPhoneAlt aria-hidden className="text-sm" /> Call {site.phone}
            </a>
            <span aria-hidden className="hidden text-slate-400 sm:inline">·</span>
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 font-semibold text-cyan-700 hover:underline">
              <FaEnvelope aria-hidden className="text-sm" /> {site.email}
            </a>
          </p>
          <Link href="/contact" className="no-print btn btn-primary mt-5">
            Book a Free Consultation
          </Link>
        </aside>
      </article>
    </>
  );
}
