import Link from "next/link";
import { FaBookmark, FaChevronDown, FaChevronLeft } from "react-icons/fa";
import type { SchemeTopic } from "@/data/schemes";
import BookCover, { type CoverProps } from "./BookCover";
import ServicesSidebar from "./ServicesSidebar";
import ServicesConsultForm from "./ServicesConsultForm";
import { cormorant } from "@/components/ui/fonts";

const sans = { fontFamily: "var(--font-inter), ui-sans-serif, system-ui, sans-serif" };

// Shared layout for /services/[slug]: cover + "All Services" on the left, then title, description,
// Benefits grid, Topics accordion and the "Want to Apply?" request form.
export default function ServiceDetail({
  cover,
  heading,
  description,
  benefits,
  topics,
  interest,
  note,
  children,
}: {
  cover: CoverProps;
  heading: string;
  description: string;
  benefits: string[];
  topics: SchemeTopic[];
  interest: string;
  note?: string;
  /** Extra content under the description (Services page details: How we help, Best for, Get Started). */
  children?: React.ReactNode;
}) {
  return (
    <div className={`${cormorant.variable} bg-gray-50`}>
      <div className="pt-6">
        <div className="relative md:flex md:items-start md:gap-6 md:px-6 xl:gap-8 xl:px-8">
          <ServicesSidebar base="/services" />

          <div className="mt-6 min-w-0 rounded-2xl bg-white md:flex-1 md:px-4 md:pt-4 md:shadow-lg lg:mt-24 lg:px-6 xl:px-12">
            <div className="flex flex-col items-center md:gap-8 xl:mt-4 xl:flex-row xl:items-start">
              {/* Cover column */}
              <div className="w-1/2 pt-4 md:w-1/3 lg:top-28 lg:w-2/5 xl:sticky xl:w-1/5 xl:pt-0">
                <nav aria-label="Breadcrumb">
                  <Link href="/services" className="hidden w-fit items-center gap-2 rounded-lg font-semibold transition-all hover:bg-gray-300/40 hover:px-4 hover:py-1 xl:flex">
                    <FaChevronLeft aria-hidden className="text-xs" /> All Services
                  </Link>
                </nav>
                <div className="relative my-3 pb-4 md:my-12 lg:my-6">
                  {/* page edges behind the cover */}
                  <span aria-hidden className="absolute right-[-10px] top-[10px] h-[calc(100%-36px)] w-full rounded-sm border border-gray-200 bg-white" />
                  <span aria-hidden className="absolute right-[-5px] top-[5px] h-[calc(100%-26px)] w-full rounded-sm border border-gray-200 bg-white" />
                  <div className="relative h-64 shadow-[0_10px_25px_-8px_rgba(0,0,0,0.35)] [transform:perspective(1500px)_rotateY(-8deg)] [transform-origin:left] md:h-80">
                    <BookCover {...cover} className="h-full w-full" />
                  </div>
                </div>
              </div>

              {/* Content column */}
              <div className="w-full px-4 md:px-0 xl:w-4/5">
                <Link href="/services" className="mb-4 inline-flex items-center gap-2 text-sm font-semibold xl:hidden">
                  <FaChevronLeft aria-hidden className="text-xs" /> All Services
                </Link>
                <div className="mb-8 flex items-start justify-between gap-4">
                  <h1 style={sans} className="text-2xl font-semibold text-gray-900">
                    {heading}
                  </h1>
                </div>
                <p className="mb-6 text-sm text-gray-600">{description}</p>
                {children}

                {benefits.length > 0 && (
                <div className="mb-6">
                  <h2 style={sans} className="mb-4 text-base font-semibold">
                    Benefits
                  </h2>
                  <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {benefits.map((b) => (
                      <li key={b} className="group relative rounded border border-gray-200 font-medium text-gray-700 transition-all hover:border-black hover:shadow-lg">
                        <FaBookmark aria-hidden className="absolute right-3 top-0 text-sm text-gray-200 transition-colors group-hover:text-gray-400" />
                        <p className="p-5">{b}</p>
                      </li>
                    ))}
                  </ul>
                </div>
                )}

                <h2 style={sans} className="mb-4 text-base font-semibold">
                  Topics
                </h2>
                <hr className="mb-6 w-full border-gray-200" />
                <div className="mb-10 space-y-4">
                  {topics.map((t) => (
                    <details key={t.title} className="group overflow-hidden rounded-lg">
                      <summary className="flex cursor-pointer list-none items-center justify-between border-b border-b-gray-200 py-3 text-left transition-colors hover:border-b-black [&::-webkit-details-marker]:hidden">
                        <h3 style={sans} className="pr-4 text-base font-semibold text-gray-800">
                          {t.title}
                        </h3>
                        <FaChevronDown aria-hidden className="shrink-0 text-sm text-gray-700 transition-transform duration-300 group-open:rotate-180" />
                      </summary>
                      <div className="space-y-4 border-t p-6 pt-4">
                        {t.intro && <p className="mb-4 leading-relaxed text-gray-600">{t.intro}</p>}
                        <ul className="space-y-3">
                          {t.items.map((it) => (
                            <li key={it} className="flex items-start text-gray-700">
                              <span className="mr-3 mt-0 font-bold text-blue-600">•</span>
                              <span className="leading-relaxed">{it}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <ServicesConsultForm
                interest={interest}
                heading={
                  <div className="mb-6 text-center" style={{ fontFamily: "var(--font-cormorant)" }}>
                    <h2 style={{ fontFamily: "var(--font-cormorant)" }} className="text-3xl font-bold italic text-gray-900 md:text-4xl">
                      Want to <span className="text-[#0CABC8]">Apply?</span>
                    </h2>
                    <p className="mt-1 text-lg font-medium italic text-gray-700 md:text-2xl">Our Experts are Here to Guide You at Every Step</p>
                  </div>
                }
              />
            </div>
            {note && <p className="-mt-4 px-4 pb-6 text-center text-xs text-gray-500">{note}</p>}
          </div>
        </div>
      </div>
      <hr className="my-8 border-t border-[#bbbbbb]" />
    </div>
  );
}
