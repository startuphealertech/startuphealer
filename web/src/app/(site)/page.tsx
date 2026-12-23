import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import { JOURNEY_LINKS, categoryHref, categoryViews } from "@/data/home";
import { serviceSections } from "@/data/servicesPage";
import { getHomeContent } from "@/lib/homeContent";
import { getPartners } from "@/lib/partners";
import { partnerInitials } from "@/lib/partnerInitials";
import { CertificateCube, GradientText, Label, SectionHead } from "@/components/ui/Sections";
import ContentImage from "@/components/ui/ContentImage";
import CountUp from "@/components/home/CountUp";
import TeamSection from "@/components/home/TeamSection";
import PartnerEnquiry from "@/components/home/PartnerEnquiry";
import ConsultationButton from "@/components/consultation/ConsultationButton";
import Icon, { type IconName } from "@/components/site/Icon";

export const metadata: Metadata = {
  // Search-snippet length (the shared site.description is longer and still used for Open Graph / JSON-LD).
  description:
    "StartupHealer helps Indian startups and MSMEs with Startup India (DPIIT), MSME, GST, ISO 9001, trademark and company registration, funding and digital growth.",
  alternates: { canonical: "/" },
};

const JOURNEY_ICONS: IconName[] = ["bulb", "rocket", "coins", "trend"];
const SERVICE_ICONS: IconName[] = ["rocket", "shield", "coins", "monitor"];
const SERVICE_IMAGES = ["/images/start.jpg", "/images/protect.jpg", "/images/funding.jpg", "/images/digital.jpg"];
const WHY_ICONS: IconName[] = ["ear", "grid", "chat", "heart"];
// Decorative cards floating over the hero photo (approved design).
const CHECKLIST = [
  { name: "Company Registration", on: true },
  { name: "Startup India Certificate", on: true },
  { name: "GST Registration", on: true },
  { name: "Funding Support", on: false },
];
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

// Home page of the approved design. All text, numbers, images, team members and partners come from
// Admin → Homepage (MongoDB), falling back to the defaults in src/data/home.ts.
// Sections: Hero → Numbers → Business Journey → 3D cube → Our Services → Why StartupHealer → Team → Partners.
export default async function HomePage() {
  const content = await getHomeContent();
  const { hero, numbers, journey, services, why, team, partners } = content;
  const categories = categoryViews(content);

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="hero" aria-labelledby="hero-h">
        <div className="wrap hero-in">
          <div className="hero-txt rv">
            <span className="pill">
              <b>
                <Icon name="spark" size={13} />
              </b>
              Startup Advisory · Compliance · Funding · Growth
            </span>
            <h1 id="hero-h">
              {hero.heading} {hero.headingHighlight && <span className="gt">{hero.headingHighlight}</span>}
            </h1>
            <p className="hero-sub">{hero.subheading}</p>
            <p className="hero-desc">{hero.description}</p>
            <div className="btns">
              <ConsultationButton className="btn btn-p">
                {hero.primaryCta} <Icon name="arrow" size={17} />
              </ConsultationButton>
              <a className="btn btn-s" href="#services">
                {hero.secondaryCta} <Icon name="arrow" size={17} />
              </a>
            </div>
            {hero.handwritten && <p className="hand">{hero.handwritten}</p>}
          </div>
          <div className="hero-vis rv">
            {/* Animated backdrop behind the cut-out photo: brand glow, slow gradient ring, floating orbs and dots (site.css "hero backdrop"). */}
            <div className="hv-bg" aria-hidden="true">
              <span className="hv-glow" />
              <span className="hv-ring" />
              <span className="hv-orb o1" />
              <span className="hv-orb o2" />
              <span className="hv-orb o3" />
              <span className="hv-dot d1" />
              <span className="hv-dot d2" />
              <span className="hv-dot d3" />
              <span className="hv-plus" />
            </div>
            <figure className="hero-photo">
              <ContentImage src={hero.imageSrc} alt={hero.imageAlt} width={1536} height={1024} priority sizes="(max-width: 980px) 560px, 540px" />
            </figure>
            <div className="fc fc-plan" aria-hidden="true">
              <p className="fc-k">Your roadmap · example</p>
              <p className="fc-h">From idea to impact</p>
              <div className="fc-ring">
                <svg viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="15.5" />
                  <circle className="on" cx="18" cy="18" r="15.5" pathLength={100} strokeDasharray="75 100" />
                </svg>
                <span>
                  3 of 4 steps
                  <br />
                  complete
                </span>
              </div>
            </div>
            <div className="fc fc-check" aria-hidden="true">
              <p className="fc-k">Your startup checklist</p>
              <ul>
                {CHECKLIST.map((c) => (
                  <li key={c.name}>
                    <span>{c.name}</span>
                    <i className={`tg${c.on ? " on" : ""}`} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- NUMBERS ---------- */}
      <section className="stats" aria-label="StartupHealer in numbers">
        <div className="wrap">
          <div className="st-grid rv">
            {numbers.map((n) => (
              <div className="st" key={n.label}>
                <b>
                  <CountUp to={n.value} suffix={n.suffix} decimals={n.decimals} />
                </b>
                <span>{n.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- YOUR BUSINESS JOURNEY ---------- */}
      <section className="sec journey" id="journey" aria-labelledby="journey-h">
        <div className="wrap">
          <SectionHead id="journey-h" num="01" label={journey.eyebrow} title={journey.heading} text={journey.description} />
          <div className="jr-grid">
            {journey.cards.map((c, i) => (
              <Link key={c.title} className="jr rv" href={categoryHref(JOURNEY_LINKS[i].category)} style={delay(i * 80)}>
                <span className="jr-ic">
                  <Icon name={JOURNEY_ICONS[i] ?? "rocket"} size={26} />
                </span>
                <span className="jr-n">Stage 0{i + 1}</span>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                <span className="jr-go">
                  Find your path <Icon name="arrow" size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 3D CERTIFICATE CUBE (transition between 01 Business Journey and 02 Our Services) ---------- */}
      {/* The negative margin absorbs section 01's own bottom padding (--sp), so the cube is centred between the journey cards
          and the start of section 02 at every breakpoint. Padding stays equal top/bottom: the cube's shadow relies on it. */}
      <CertificateCube className="-mt-[var(--sp)] px-4 py-[96px] sm:py-[108px]" />

      {/* ---------- OUR SERVICES (four equal cards) ---------- */}
      <section className="sec hsvc" id="services" aria-labelledby="services-h">
        <div className="wrap">
          <SectionHead id="services-h" num="02" label={services.eyebrow} title={services.heading} text={services.description} />
          <div className="hs-grid">
            {categories.map((c, i) => (
              <article key={c.slug} className="hs rv" style={delay(i * 70)}>
                {/* Whole card goes to the category (content PDF): the photo links there too (display:contents = no layout change);
                    the text area is covered by the "Explore services" link (.hs-go::after). */}
                <Link href={categoryHref(c.slug)} tabIndex={-1} aria-hidden style={{ display: "contents" }}>
                  <Image
                    className="hs-img"
                    src={SERVICE_IMAGES[i]}
                    alt=""
                    width={800}
                    height={500}
                    sizes="(max-width: 680px) 100vw, (max-width: 1120px) 50vw, 320px"
                  />
                </Link>
                <div className="hs-b">
                  <span className="hs-ic">
                    <Icon name={SERVICE_ICONS[i]} size={22} />
                  </span>
                  <span className="hs-n">0{i + 1}</span>
                  <h3>{c.title}</h3>
                  <p>{serviceSections[i]?.boxText}</p>
                  <ul className="chips">
                    {c.items.map((it) => (
                      <li key={it.slug}>{it.label}</li>
                    ))}
                  </ul>
                  <Link className="hs-go" href={categoryHref(c.slug)}>
                    {services.linkLabel}
                    <span className="sr-only">: {c.title}</span> <Icon name="arrow" size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="hs-foot rv">
            <span className="hs-fi">
              <Icon name="map" size={22} />
            </span>
            <div>
              <b>Not sure where to start?</b>
              <p>Your first consultation is free — our startup expert will suggest the right services for your stage.</p>
            </div>
            <ConsultationButton className="btn btn-p">
              Book a Free Consultation <Icon name="arrow" size={17} />
            </ConsultationButton>
          </div>
        </div>
      </section>

      {/* ---------- WHY STARTUPHEALER ---------- */}
      <section className="sec why" id="why" aria-labelledby="why-h">
        <div className="wrap why-in">
          <div className="why-l rv">
            <Label num="03">{why.eyebrow}</Label>
            <h2 id="why-h">
              <GradientText text={why.heading} />
            </h2>
            {why.subheading && <p className="why-sub">{why.subheading}</p>}
            {why.description && <p className="lead">{why.description}</p>}
            <figure className="why-photo">
              <ContentImage src={why.imageSrc} alt={why.imageAlt} width={1100} height={756} sizes="(max-width: 980px) 100vw, 570px" />
              <figcaption>
                {hero.handwritten && <span className="hand">{hero.handwritten}</span>}
                <span>
                  {hero.heading} {hero.headingHighlight}
                </span>
              </figcaption>
            </figure>
          </div>
          <div className="why-r">
            {why.cards.map((w, i) => (
              <div key={w.title} className="wy rv" style={delay(i * 70)}>
                <span className="wy-ic">
                  <Icon name={WHY_ICONS[i] ?? "heart"} size={22} />
                </span>
                <span className="wy-n">0{i + 1}</span>
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- OUR TEAM ---------- */}
      <TeamSection team={team} />

      {/* ---------- OUR PARTNERS ---------- */}
      <section className="sec partners" id="partners" aria-labelledby="partners-h">
        <div className="wrap">
          <SectionHead id="partners-h" num="05" label={partners.eyebrow} title={partners.heading} text={partners.description} />
          <Suspense fallback={<PartnerGridSkeleton />}>
            <PartnerGrid />
          </Suspense>
          <div className="center">
            <PartnerEnquiry label={partners.cta} />
          </div>
        </div>
      </section>
    </>
  );
}

/** Active partners from MongoDB (Admin → Partners), in their display order. */
async function PartnerGrid() {
  // During a short API outage `items` is the last list this server loaded (error: true, stale: true).
  const { items, error } = await getPartners();
  if (!items.length && error) {
    // API unreachable and nothing loaded yet: hide the list quietly (no message for visitors). The heading, text
    // and Become a Partner stay; the server log says why (lib/partners.ts), and the list returns once the API is up.
    return null;
  }
  if (!items.length) {
    return (
      <p className="pt-empty" role="status">
        Partner details will be shared here soon.
      </p>
    );
  }
  return (
    <ul className="pt-grid">
      {items.map((p, i) => (
        <li key={p.id} className={`pt rv${p.websiteUrl ? " pt-link" : ""}`} style={delay(i * 70)}>
          <span className="pt-logo">
            {p.logoUrl ? (
              // Uploaded logo served by the API (same origin); plain <img> keeps any aspect ratio inside the fixed box.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.logoUrl} alt={`${p.name} logo`} loading="lazy" decoding="async" />
            ) : (
              <span className={`pt-mono${partnerInitials(p.name).length > 2 ? " sm" : ""}`} aria-hidden="true">
                {partnerInitials(p.name)}
              </span>
            )}
          </span>
          <h3 className="pt-name">{p.name}</h3>
          {p.description && <p className="pt-desc">{p.description}</p>}
          {p.websiteUrl && (
            <a className="pt-go" href={p.websiteUrl} target="_blank" rel="noopener noreferrer">
              Visit website <Icon name="arrow" size={15} />
              <span className="sr-only"> of {p.name} (opens in a new tab)</span>
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

function PartnerGridSkeleton() {
  return (
    <ul className="pt-grid" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <li key={i} className="pt pt-sk">
          <span className="pt-logo" />
          <span className="pt-sk-line" />
        </li>
      ))}
    </ul>
  );
}
