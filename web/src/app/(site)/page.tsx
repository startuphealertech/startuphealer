import Link from "next/link";
import type { Metadata } from "next";
import { FaArrowRight, FaQuoteLeft, FaBuilding, FaExternalLinkAlt } from "react-icons/fa";
import { successStories } from "@/data/content";
import { JOURNEY_LINKS, WHY_ICONS, categoryHref, categoryViews } from "@/data/home";
import { getHomeContent } from "@/lib/homeContent";
import { CertificateCube, CtaBanner, Initials, SectionHeading, Stars } from "@/components/ui/Sections";
import ContentImage from "@/components/ui/ContentImage";
import { caveat } from "@/components/ui/fonts";
import CountUp from "@/components/home/CountUp";
import LeadMagnetButton from "@/components/home/LeadMagnetButton";
import TeamSection from "@/components/home/TeamSection";
import HomeHeading from "@/components/home/HomeHeading";
import HomeIcon from "@/components/home/HomeIcons";
import ServiceCategoryCard from "@/components/home/ServiceCategoryCard";
import DigitalMarketingGrid from "@/components/home/DigitalMarketingGrid";
import PartnerEnquiry from "@/components/home/PartnerEnquiry";
import ConsultationButton from "@/components/consultation/ConsultationButton";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Content comes from Admin → Homepage (MongoDB), falling back to the defaults in src/data/home.ts.
// Order (as in the content PDF): Header (layout) → Hero + Numbers → Business Journey → Our Services (+ 4A Digital Marketing)
// → Why StartupHealer → Our Team → Our Partners. Existing sections kept after them: Success Stories preview,
// 3D cube, free checklist, final CTA.
export default async function HomePage() {
  const content = await getHomeContent();
  const { hero, numbers, journey, services, digitalMarketing, why, team, partners } = content;
  const categories = categoryViews(content);
  const numberCols = ["", "lg:grid-cols-1", "lg:grid-cols-2", "lg:grid-cols-3"][numbers.length] ?? "lg:grid-cols-4";

  return (
    <div className={caveat.variable}>
      {/* ---------- HERO ---------- */}
      <section id="home" aria-labelledby="hero-h" className="relative overflow-hidden bg-gradient-to-b from-white/95 via-white/90 to-emerald-50/80">
        <div className="container-x grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <div className="text-center lg:text-left">
            <h1 id="hero-h" className="text-4xl font-bold leading-[1.1] text-navy-900 sm:text-5xl xl:text-6xl">
              {hero.heading}{" "}
              {hero.headingHighlight && (
                <span className="whitespace-nowrap bg-gradient-to-r from-emerald-600 to-green-500 bg-clip-text text-transparent">{hero.headingHighlight}</span>
              )}
            </h1>
            <div className="mx-auto mt-6 h-1.5 w-24 rounded-full bg-gradient-to-r from-emerald-500 to-green-500 lg:mx-0" />
            <p className="mt-6 text-xl font-semibold text-navy-800 sm:text-2xl">{hero.subheading}</p>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0">{hero.description}</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap lg:justify-start">
              <ConsultationButton className="btn btn-primary whitespace-nowrap px-7">
                {hero.primaryCta} <FaArrowRight aria-hidden />
              </ConsultationButton>
              <a
                href="#services"
                className="btn whitespace-nowrap border-2 border-navy-900 bg-white px-7 text-navy-900 hover:-translate-y-px hover:bg-navy-900 hover:text-white"
              >
                {hero.secondaryCta}
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl pb-8 lg:max-w-none">
            <div className="absolute -right-4 -top-4 h-full w-full rounded-[2rem] bg-gradient-to-br from-emerald-400 to-green-500 opacity-90 sm:-right-6 sm:-top-6" aria-hidden />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border-4 border-white bg-slate-100 shadow-2xl">
              <ContentImage src={hero.imageSrc} alt={hero.imageAlt} fill priority sizes="(min-width: 1024px) 40vw, (min-width: 640px) 576px, 92vw" className="object-cover" />
            </div>
            {hero.handwritten && (
              <p className="absolute -bottom-1 left-2 -rotate-3 rounded-2xl bg-white px-5 py-3 font-hand text-2xl font-bold text-emerald-700 shadow-xl sm:left-6 sm:text-3xl">
                {hero.handwritten}
                <svg viewBox="0 0 200 12" className="mt-0.5 h-2.5 w-full text-green-400" aria-hidden preserveAspectRatio="none">
                  <path d="M2 8 C 50 2, 120 2, 198 7" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
                </svg>
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ---------- NUMBERS ---------- */}
      <section aria-label="StartupHealer in numbers" className="container-x py-10 sm:py-12">
        <dl className={`grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-navy-700 shadow-xl ${numberCols}`}>
          {numbers.map((n) => (
            <div key={n.label} className="flex flex-col-reverse items-center bg-navy-900 px-4 py-7 text-center sm:py-9">
              <dt className="mt-2 text-sm font-medium text-slate-300 sm:text-base">{n.label}</dt>
              <dd className="text-3xl font-bold text-emerald-400 sm:text-5xl">
                <CountUp to={n.value} suffix={n.suffix} decimals={n.decimals} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ---------- YOUR BUSINESS JOURNEY ---------- */}
      <section aria-labelledby="journey-h" className="py-14 sm:py-20">
        <div className="container-x">
          <HomeHeading id="journey-h" eyebrow={journey.eyebrow} heading={journey.heading} description={journey.description} />
          <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {journey.cards.map((c, i) => (
              <li key={c.title} className="reveal h-full">
                <Link
                  href={categoryHref(JOURNEY_LINKS[i].category)}
                  className="group relative flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-emerald-300 hover:shadow-xl focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                >
                  <span className="absolute right-5 top-5 text-sm font-bold text-slate-200" aria-hidden>
                    0{i + 1}
                  </span>
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-2xl text-emerald-600 transition duration-300 group-hover:bg-emerald-600 group-hover:text-white">
                    <HomeIcon name={JOURNEY_LINKS[i].icon} />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-navy-900">{c.title}</h3>
                  <p className="mt-1.5 flex-1 text-slate-600">{c.desc}</p>
                  <span className="mt-5 flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-navy-900 transition duration-300 group-hover:border-emerald-600 group-hover:bg-emerald-600 group-hover:text-white" aria-hidden>
                    <FaArrowRight />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- OUR SERVICES ---------- */}
      <section id="services" aria-labelledby="services-h" className="scroll-mt-20 bg-slate-50/90 py-14 sm:py-20">
        <div className="container-x">
          <HomeHeading id="services-h" eyebrow={services.eyebrow} heading={services.heading} description={services.description} />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c) => (
              <li key={c.slug} className="reveal h-full">
                <ServiceCategoryCard category={c} linkLabel={services.linkLabel} />
              </li>
            ))}
          </ul>

          {/* ---------- 4A: DIGITAL MARKETING SERVICES (under Build Your Digital Presence) ---------- */}
          <div id="digital-marketing" className="mt-14 scroll-mt-24 rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-green-50 p-6 sm:mt-20 sm:p-10">
            <HomeHeading eyebrow={digitalMarketing.eyebrow} heading={digitalMarketing.heading} description={digitalMarketing.description} className="!mb-8" />
            <DigitalMarketingGrid items={digitalMarketing.items} />
            <div className="mt-8 text-center">
              <Link href={categoryHref("build-your-digital-presence")} className="btn btn-outline">
                {categories[3].title} <FaArrowRight aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- WHY STARTUPHEALER ---------- */}
      <section aria-labelledby="why-h" className="bg-white/90 py-14 sm:py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-2 mx-auto w-full max-w-xl lg:order-1 lg:max-w-none">
            <div className="absolute -bottom-4 -left-4 h-full w-full rounded-[2rem] bg-navy-900 sm:-bottom-6 sm:-left-6" aria-hidden />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border-4 border-white bg-slate-100 shadow-2xl lg:aspect-[4/5]">
              <ContentImage src={why.imageSrc} alt={why.imageAlt} fill sizes="(min-width: 1024px) 40vw, (min-width: 640px) 576px, 92vw" className="object-cover" />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <HomeHeading
              id="why-h"
              align="left"
              eyebrow={why.eyebrow}
              heading={why.heading}
              subheading={why.subheading}
              description={why.description}
              className="!mb-8"
            />
            <ul className="grid gap-4 sm:grid-cols-2">
              {why.cards.map((w, i) => (
                <li key={w.title} className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-lg text-white">
                    <HomeIcon name={WHY_ICONS[i] ?? "support"} />
                  </span>
                  <h3 className="mt-4 font-bold text-navy-900">{w.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{w.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- OUR TEAM ---------- */}
      <TeamSection team={team} />

      {/* ---------- OUR PARTNERS ---------- */}
      <section id="partners" aria-labelledby="partners-h" className="scroll-mt-24 bg-slate-50/90 py-14 sm:py-20">
        <div className="container-x">
          <HomeHeading id="partners-h" eyebrow={partners.eyebrow} heading={partners.heading} description={partners.description} />
          {partners.items.length > 0 && (
            <ul className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {partners.items.map((p, i) => {
                const body = (
                  <>
                    <div className="flex h-20 w-full items-center justify-center">
                      {p.logo ? (
                        <ContentImage src={p.logo} alt={`${p.name} logo`} width={160} height={80} className="max-h-16 w-auto object-contain" />
                      ) : (
                        <span className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 text-2xl text-slate-400">
                          <FaBuilding aria-hidden />
                        </span>
                      )}
                    </div>
                    <p className="mt-3 font-semibold text-navy-900">
                      {p.name}
                      {p.url && <FaExternalLinkAlt className="ml-1.5 inline text-xs text-slate-400" aria-label="(opens in a new tab)" />}
                    </p>
                    {p.desc && <p className="mt-1 text-xs text-slate-500">{p.desc}</p>}
                  </>
                );
                const cls = "flex h-full flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm";
                return (
                  <li key={`${p.name}-${i}`}>
                    {/* Cards link to the partner's website only when one is set; otherwise they are not clickable. */}
                    {p.url ? (
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className={`${cls} transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-md`}>
                        {body}
                      </a>
                    ) : (
                      <div className={cls}>{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
          <div className="mt-10 text-center">
            <PartnerEnquiry label={partners.cta} />
          </div>
        </div>
      </section>

      {/* ---------- SUCCESS STORIES PREVIEW (existing; content = verified client testimonials) ---------- */}
      <section className="container-x py-16 sm:py-20">
        <SectionHeading
          title="Success"
          highlight="Stories"
          description="Our clients' success is our greatest achievement. Here's what some of the founders we've worked with have to say."
        />
        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {successStories.slice(0, 3).map((t) => (
            <article key={t.id} className="flex w-[85%] shrink-0 snap-center flex-col rounded-2xl border border-cyan-100 bg-white/95 p-6 shadow-sm md:w-auto">
              <FaQuoteLeft className="text-3xl text-cyan-200" aria-hidden />
              <p className="mt-3 flex-1 text-slate-700">&ldquo;{t.content}&rdquo;</p>
              <div className="mt-5 flex items-center gap-3 border-t-2 border-cyan-100 pt-4">
                <Initials name={t.name} className="h-11 w-11 shrink-0 text-sm" />
                <div className="min-w-0">
                  <p className="font-semibold text-slate-900">{t.name}</p>
                  <p className="truncate text-xs text-slate-500">{t.role}</p>
                </div>
                <div className="ml-auto">
                  <Stars n={t.rating} />
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/success-stories" className="btn btn-outline">
            Read All Testimonials <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* ---------- 3D CERTIFICATE CUBE (existing) ---------- */}
      <CertificateCube />

      {/* ---------- LEAD MAGNET BANNER (existing) ---------- */}
      <section className="container-x">
        <div className="grid items-center gap-6 rounded-3xl border border-emerald-100 bg-gradient-to-r from-emerald-50/95 to-cyan-50/95 p-6 sm:p-10 md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">Free Resource</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">Startup Compliance & Funding Checklist 2026</h2>
            <p className="mt-2 text-slate-600">Every registration, certificate and government scheme a new Indian startup needs — in one simple checklist.</p>
          </div>
          <LeadMagnetButton />
        </div>
      </section>

      <CtaBanner
        title="Ready to Start Your Journey?"
        description="Join 500+ successful startups who chose StartupHealer as their growth partner. Let's build something amazing together!"
        primary={{ href: "/contact", label: "Get Started Today" }}
        secondary={{ href: "/services", label: "Explore Services" }}
      />
    </div>
  );
}
