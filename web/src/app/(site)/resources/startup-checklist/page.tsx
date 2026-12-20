import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/data/site";
import PrintButton from "@/components/PrintButton";
import { CtaPanel, PageBanner, SectionHead } from "@/components/ui/Sections";
import ConsultationButton from "@/components/consultation/ConsultationButton";
import Icon from "@/components/site/Icon";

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

// Print / "Save as PDF": show only the checklist (no navbar, banner, footer, floating buttons or background art).
// Scoped to this page; ticked boxes print as ticked.
const printCss = `
@media print {
  @page { margin: 14mm 12mm; }
  body { background: #fff !important; }
  body * { visibility: hidden !important; }
  #startup-checklist, #startup-checklist * { visibility: visible !important; }
  #startup-checklist { position: absolute; left: 0; top: 0; width: 100%; margin: 0; padding: 0; }
  #startup-checklist .no-print { display: none !important; }
  #startup-checklist .chk-print { display: block !important; margin-bottom: 18px; }
  #startup-checklist .chk-card { box-shadow: none !important; break-inside: avoid; }
  #startup-checklist input[type="checkbox"] { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .site::before { display: none !important; }
}`;

// Resources → Startup checklist, in the approved design: page banner → numbered checklist cards → CTA panel.
export default function ChecklistPage() {
  return (
    <>
      <style>{printCss}</style>
      <PageBanner
        image="/images/hero-c2.jpg"
        imageAlt="A founder presenting ideas to her team in a bright office"
        crumb="Resources"
        title="Startup Compliance & Funding Checklist 2026"
        sub="Free Resource · StartupHealer"
        text="Tick off each item as you go. Need help with any step? Our experts handle it end-to-end."
      >
        <PrintButton className="btn btn-w" />
        <Link className="btn btn-o" href="/services">
          All Services <Icon name="arrow" size={17} />
        </Link>
      </PageBanner>

      <section className="sec chk" aria-labelledby="chk-h">
        <div className="wrap">
          <SectionHead id="chk-h" num="01" label="Checklist" title="Six Steps From Idea to Market" text="Registrations, certificates and schemes for Indian startups — in the order most founders need them." />
          <article id="startup-checklist" className="chk-grid">
            <header className="chk-print">
              <h2>Startup Compliance &amp; Funding Checklist 2026</h2>
              <p>StartupHealer · {site.phone} · {site.email}</p>
            </header>
            {sections.map((s, si) => {
              const [num, ...rest] = s.title.split(". ");
              return (
                <section key={s.title} aria-labelledby={`step-${num}`} className="chk-card rv" style={{ "--d": `${(si % 2) * 80}ms` } as React.CSSProperties}>
                  <h3 id={`step-${num}`}>
                    <span aria-hidden className="chk-n">
                      {num.padStart(2, "0")}
                    </span>
                    <span>
                      <span className="sr-only">{num}. </span>
                      {rest.join(". ")}
                    </span>
                  </h3>
                  <ul>
                    {s.items.map((it, i) => (
                      <li key={it}>
                        <label htmlFor={`item-${num}-${i}`}>
                          <input id={`item-${num}-${i}`} type="checkbox" />
                          <span>{it}</span>
                        </label>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </article>
        </div>
      </section>

      <CtaPanel title="Want Us to Do This for You?" text={`Our experts handle every step end-to-end. Call ${site.phone} or email ${site.email}.`}>
        <ConsultationButton className="btn btn-w">
          Book a Free Consultation <Icon name="arrow" size={17} />
        </ConsultationButton>
        <a className="btn btn-o" href={site.phoneHref}>
          <Icon name="phone" size={17} /> Call {site.phone}
        </a>
      </CtaPanel>
    </>
  );
}
