import Link from "next/link";
import { FaLocationArrow } from "react-icons/fa";
import { FiArrowUpRight, FiTrendingUp } from "react-icons/fi";
import { successStories, storyStats } from "@/data/content";
import { stories, serviceCounts } from "@/data/stories";
import { services } from "@/data/services";
import { homeStats, whatsappLink, SITE_URL } from "@/data/site";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import SuccessRecordBoard from "@/components/stories/SuccessRecordBoard";
import { archivoNarrow, cormorant } from "@/components/ui/fonts";

export const metadata = pageMetadata({
  title: "Success Stories — What Our Clients Say",
  description:
    "Real success stories from founders who got Startup India, MSME, SIC, iStart Rajasthan, ISO 9001, CE & GMP approvals with StartupHealer. 500+ happy clients, 4.9/5 average rating.",
  path: "/success-stories",
});

const reviewsJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: "StartupHealer",
  review: successStories.map((t) => ({
    "@type": "Review",
    author: { "@type": "Person", name: t.name },
    reviewBody: t.content,
    reviewRating: { "@type": "Rating", ratingValue: t.rating, bestRating: 5 },
  })),
};

const fCormorant = { fontFamily: "var(--font-cormorant)" };
const fArchivo = { fontFamily: "var(--font-archivo-narrow)" };
// Global h1–h4 use Poppins (unlayered CSS beats utilities), so headings set the grotesk inline.
const fSans = { fontFamily: "var(--font-inter), ui-sans-serif, system-ui, sans-serif" };
const floatCard = "relative rounded-2xl border border-black/5 bg-white p-2 pt-3 shadow-[0_6px_40px_-10px_rgba(0,0,0,0.15)]";

// Bar chart: share of the stories that used each service (real counts from data/stories.ts).
const barColors = ["#b7eadd", "#7ad1e1", "#41b8d5", "#2d8bba"];
const topServices = serviceCounts.slice(0, 4).map((s) => ({ ...s, pct: Math.round((s.count / stories.length) * 100) }));

const startups = homeStats[0]; // 500+ Startups Supported
const rating = storyStats[1]; // 4.9/5 Average Rating
const successRate = parseInt(storyStats[2].value, 10); // 95

function StatCard({ value, top, bottom }: { value: string; top: string; bottom: string }) {
  return (
    <div className={`${floatCard} h-min px-4 shadow-lg`}>
      <p className="text-center text-xs leading-none tracking-[0.4px]">
        <span style={fArchivo} className="text-[20px] font-bold leading-none tracking-[0.4px] text-[#C759FB]">
          {value}
        </span>{" "}
        {top}
      </p>
      <p style={fCormorant} className="mt-1 text-center text-[20px] font-bold italic text-gray-800">
        {bottom}
      </p>
    </div>
  );
}

export default function SuccessStoriesPage() {
  const ratingCard = <StatCard value={rating.value} top="Average" bottom="Client Rating" />;
  return (
    <div className={`${cormorant.variable} ${archivoNarrow.variable} bg-white`}>
      <JsonLd data={reviewsJsonLd} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Success Stories", path: "/success-stories" }])} />

      {/* Hero */}
      <div className="mx-auto mb-20 px-3 pt-8 font-sans sm:px-6 lg:container">
        <div className="flex flex-col md:flex-row md:gap-6">
          <div className="md:w-1/2 md:py-8">
            <h1 style={fSans} className="text-3xl font-normal leading-tight text-gray-900 md:text-[40px] lg:text-[50px] lg:leading-[44px] lg:tracking-[3px]">
              <span className="whitespace-nowrap">Guiding Startups.</span>
              <br />
              <span className="whitespace-nowrap">
                Creating{" "}
                <span style={fCormorant} className="text-4xl font-semibold italic leading-none text-[#0CABC8] lg:text-[65px] lg:font-bold lg:tracking-[1.3px]">
                  Success.
                </span>
              </span>
            </h1>
            <p className="my-4 text-xs lg:text-base lg:tracking-[0.32px]">
              Every registration, certification and incubation approval below began with a free consultation. We prepare the
              documents, file the application and follow up until it&apos;s delivered, so founders can stay focused on building.
              Each delivered approval is a success we share with our clients.
            </p>
            <div className="mb-10 flex flex-wrap justify-start gap-2 md:gap-4">
              <Link
                href="/contact"
                className="inline-flex min-h-10 w-fit items-center rounded-full border border-black bg-white px-4 text-sm font-bold tracking-[-0.3px] text-black transition duration-200 hover:bg-black hover:text-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#0CABC8] sm:min-h-12 sm:px-6 sm:text-base"
              >
                Talk to an Expert
              </Link>
              <Link
                href="/services/startup-india-certificate"
                className="inline-flex min-h-10 w-fit items-center gap-2 rounded-full border border-gray-500 bg-black pl-4 pr-1.5 text-sm font-bold tracking-[-0.3px] text-white transition duration-200 hover:bg-gray-800 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#0CABC8] sm:min-h-12 sm:pl-5 sm:pr-2 sm:text-base"
              >
                <span>Save taxes for 3 years</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-500 text-white sm:h-8 sm:w-8">
                  <FiArrowUpRight aria-hidden />
                </span>
              </Link>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 w-fit items-center gap-1 rounded-full bg-gradient-to-r from-[#0BBF6A] to-[#0CABC8] px-4 text-sm font-bold tracking-[-0.3px] text-white transition duration-200 hover:brightness-105 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#0CABC8] sm:min-h-12 sm:pl-5 sm:pr-4 sm:text-base"
              >
                <span>WhatsApp Us</span>
                <FiArrowUpRight aria-hidden />
              </a>
            </div>
          </div>

          <div className="flex justify-center md:w-1/2 md:justify-end">
            <section aria-label="StartupHealer at a glance" className="relative max-w-[500px]">
              <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(#E5E7EB_1px,transparent_1px)] [background-size:14px_14px]" />
              <div className="grid grid-cols-2 gap-5">
                <div className="-ml-5 flex flex-col items-center gap-6 sm:-ml-10 sm:justify-end sm:pb-10">
                  <StatCard value={startups.number} top="Startups" bottom="Supported by us" />
                  <div className="sm:hidden">{ratingCard}</div>
                </div>

                <div className={`${floatCard} hidden sm:block md:col-start-2`}>
                  <div className="absolute left-0 top-1/4 -translate-x-full">
                    <div className="relative inline-flex items-center gap-2 rounded-full border-2 border-white bg-[#F4B7B7] px-4 py-2.5 text-gray-900 shadow">
                      <span className="text-[12px] leading-[10px] tracking-[0.24px]">
                        Chosen by <span className="font-bold">Founders</span>
                      </span>
                      <FaLocationArrow aria-hidden className="absolute -right-4 top-1 -translate-y-1/2 rotate-[97deg] text-[22px] text-[#F4B7B7] drop-shadow" />
                    </div>
                  </div>
                  <h3 style={fSans} className="mt-2 text-[10px] font-semibold text-gray-700">Most Popular Consultation Services</h3>
                  <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-[7px] font-bold text-gray-600">
                    {topServices.map((s, i) => (
                      <span key={s.tag} className="inline-flex items-center gap-0.5">
                        <span className="h-1.5 w-1.5 rounded-full" style={{ background: barColors[i] }} />
                        {s.tag}
                      </span>
                    ))}
                  </div>
                  <figure className="mt-3 px-1 pb-1" aria-label={`Share of stories by service: ${topServices.map((s) => `${s.tag} ${s.pct}%`).join(", ")}`}>
                    <div className="grid grid-cols-[64px_1fr] items-center gap-y-1.5">
                      {topServices.map((s, i) => (
                        <div key={s.tag} className="contents">
                          <span className="pr-2 text-right text-[7px] text-gray-500">{s.tag}</span>
                          <span className="h-[26px] border-l border-gray-200">
                            <span className="block h-full" style={{ width: `${s.pct}%`, background: barColors[i] }} />
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="ml-[64px] mt-1 flex justify-between text-[7px] text-gray-500" aria-hidden>
                      <span>0</span>
                      <span>50</span>
                      <span>100</span>
                    </div>
                  </figure>
                </div>

                <div className={`${floatCard} sm:-mt-12`}>
                  <div className="flex items-start justify-between">
                    <div className="text-[11px] leading-[14px] tracking-[0.22px] text-gray-900">
                      {successRate}% Client
                      <br />
                      <span className="font-semibold">Success Rate</span>
                    </div>
                    <div className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-emerald-600">
                      <FiTrendingUp aria-hidden className="text-xs" />
                      <span className="text-xs font-medium">{rating.value}</span>
                    </div>
                  </div>
                  <div className="mt-2">
                    <div className="mx-auto h-[96px] max-w-[175px]">
                      <svg viewBox="0 0 100 56" className="h-full w-full" role="img" aria-label={`${successRate}% success rate`}>
                        <path d="M14 52 A36 36 0 0 1 86 52" fill="none" stroke="#b7eadd" strokeWidth="18" />
                        <path
                          d="M14 52 A36 36 0 0 1 86 52"
                          fill="none"
                          stroke="#7ad1e1"
                          strokeWidth="18"
                          pathLength={100}
                          strokeDasharray={`${successRate} 100`}
                        />
                        <text x="50" y="50" textAnchor="middle" className="fill-gray-900 text-[15px]">
                          {successRate}%
                        </text>
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="hidden sm:flex">{ratingCard}</div>
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Records board + top services */}
      <section className="mx-auto max-w-7xl px-4 py-4">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_300px]">
          <SuccessRecordBoard stories={stories} />

          <aside className="hidden self-start lg:sticky lg:top-[calc(64px+16px)] lg:block">
            <div className="mt-[26px] px-4">
              <h2 style={fSans} className="mb-6 flex h-[24px] max-w-[170px] items-center justify-center border border-[#C34EFB] text-[13px] font-bold uppercase tracking-[0.6px] text-[#C34EFB]">
                Our top Services
              </h2>
              <ol className="list-decimal text-xs leading-none tracking-[0.84px] text-[#4B4B4B]">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="group inline-block cursor-pointer border-b-[1.5px] border-gray-200 py-2">
                      <span className="flex space-x-2 text-[14px] text-gray-800 transition-all duration-200 group-hover:text-[#C34EFB]">
                        <span>{s.name}</span>
                        <FiArrowUpRight aria-hidden className="text-gray-400 transition-all duration-200 group-hover:text-[#C34EFB]" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>

      <hr className="my-8 border-t border-[#bbbbbb]" />
    </div>
  );
}
