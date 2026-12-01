import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { FaArrowLeft, FaCheck, FaCheckCircle, FaQuoteLeft, FaWhatsapp } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { stories, getStory, storyServices, journeyStages } from "@/data/stories";
import { whatsappLink } from "@/data/site";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { CtaBanner, Stars } from "@/components/ui/Sections";
import JsonLd from "@/components/JsonLd";
import ServiceIcon from "@/components/ServiceIcon";
import ServiceEnquiryForm from "@/components/services/ServiceEnquiryForm";
import StoryCover from "@/components/stories/StoryCover";

type Props = { params: Promise<{ slug: string }> };

// Same steps as "How it works" on the service pages.
const steps = [
  { t: "Free consultation", d: "We understood the business and exactly what it needed." },
  { t: "Documents", d: "We shared a precise checklist and prepared every document." },
  { t: "Filing & follow-up", d: "We handled submission and liaison until the decision." },
  { t: "Delivery", d: "The certificate / approval was delivered to the client." },
];

export function generateStaticParams() {
  return stories.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getStory(slug);
  if (!s) return {};
  return pageMetadata({
    title: `${s.company} — ${s.headline}`,
    description: s.summary.slice(0, 160),
    path: `/success-stories/${s.slug}`,
  });
}

export default async function StoryDetailPage({ params }: Props) {
  const { slug } = await params;
  const s = getStory(slug);
  if (!s) notFound();

  const linked = storyServices(s);
  const idx = stories.findIndex((x) => x.slug === s.slug);
  const more = [1, 2, 3].map((n) => stories[(idx + n) % stories.length]);
  const interest = linked[0]?.title ?? s.services.join(", ");

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Success Stories", path: "/success-stories" },
          { name: s.company, path: `/success-stories/${s.slug}` },
        ])}
      />

      {/* Hero */}
      <section className="container-x pb-12 pt-8 sm:pt-12">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500">
          <Link href="/" className="hover:text-cyan-700">Home</Link> /{" "}
          <Link href="/success-stories" className="hover:text-cyan-700">Success Stories</Link> /{" "}
          <span className="text-slate-800">{s.company}</span>
        </nav>
        <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
              {s.category}
              {s.industry ? ` · ${s.industry}` : ""}
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-tight text-slate-900 sm:text-5xl">{s.headline}</h1>
            <p className="mt-4 text-lg text-slate-600">{s.summary}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {s.services.map((t) => (
                <span key={t} className="rounded-full border border-slate-300 bg-white px-3 py-1 text-sm font-medium text-slate-700">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <StoryCover story={s} className="h-56 rounded-3xl border border-slate-200 sm:h-64" />
        </div>
      </section>

      <section className="container-x grid gap-8 pb-16 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          {/* Client's words */}
          <figure className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <FaQuoteLeft className="text-3xl text-emerald-200" aria-hidden />
              <Stars n={s.rating} />
            </div>
            <blockquote className="mt-4 font-display text-lg leading-relaxed text-slate-800 sm:text-xl">{s.quote}</blockquote>
            <figcaption className="mt-5 flex items-center gap-1.5 text-sm text-slate-600">
              <strong className="text-slate-900">{s.person}</strong>
              {s.title ? `, ${s.title}` : ""} · {s.company}
              <FaCheckCircle className="ml-1 text-emerald-600" aria-label="Verified client" />
            </figcaption>
          </figure>

          {s.background && (
            <Block title="About the client">
              <p className="text-slate-600">{s.background}</p>
            </Block>
          )}

          <Block title={s.challenge ? "The challenge" : "What they needed"}>
            <p className="text-slate-600">
              {s.challenge ?? `${s.company} came to StartupHealer for ${listJoin(s.services)}.`}
            </p>
          </Block>

          <Block title="How we helped">
            <ol className="grid gap-3 sm:grid-cols-2">
              {steps.map((p, i) => (
                <li key={p.t} className="rounded-2xl bg-slate-50 p-4">
                  <span className="font-display text-sm font-bold text-emerald-700">0{i + 1}</span>
                  <p className="font-semibold text-slate-900">{p.t}</p>
                  <p className="text-sm text-slate-600">{p.d}</p>
                </li>
              ))}
            </ol>
          </Block>

          <Block title="The outcome">
            <ul className="space-y-2.5">
              {s.achievements.map((a) => (
                <li key={a} className="flex gap-3 text-slate-700">
                  <FaCheckCircle className="mt-1 shrink-0 text-emerald-500" aria-hidden /> {a}
                </li>
              ))}
            </ul>
            <div className="mt-6 grid grid-cols-5 gap-1 rounded-xl bg-slate-50 p-3" aria-label="All stages completed">
              {journeyStages.map((stage) => (
                <span key={stage.label} className="flex flex-col items-center text-center">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-[10px] text-white" aria-hidden>
                    <FaCheck />
                  </span>
                  <span className="mt-1.5 text-[11px] font-semibold text-slate-600 sm:text-xs">
                    <span className="sm:hidden">{stage.short}</span>
                    <span className="hidden sm:inline">{stage.label}</span>
                  </span>
                </span>
              ))}
            </div>
          </Block>
        </div>

        <aside className="space-y-5">
          <div className="rounded-2xl border border-slate-300 bg-white p-5">
            <h2 className="font-display text-lg font-bold text-slate-900">At a glance</h2>
            <dl className="mt-3 divide-y divide-slate-100 text-sm">
              <Row k="Company" v={s.company} />
              <Row k="Industry" v={s.industry ?? "Not disclosed"} />
              <Row k="Category" v={s.category} />
              <Row k="Services" v={s.services.join(", ")} />
              <Row k="Status" v="Completed" />
            </dl>
          </div>
          {linked.length > 0 && (
            <div className="rounded-2xl border border-slate-300 bg-white p-5">
              <h2 className="font-display text-lg font-bold text-slate-900">Services used</h2>
              <ul className="mt-2">
                {linked.map((l) => (
                  <li key={l.slug}>
                    <Link href={`/services/${l.slug}`} className="group flex items-center gap-3 py-2 text-sm text-slate-700 hover:text-emerald-700">
                      <ServiceIcon icon={l.icon} className="text-emerald-600" />
                      <span className="flex-1">{l.title}</span>
                      <FiArrowUpRight aria-hidden className="text-slate-400 group-hover:text-emerald-600" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <ServiceEnquiryForm service={interest} />
          <a href={whatsappLink(`Hello! I read the ${s.company} success story and want similar help.`)} target="_blank" rel="noopener noreferrer" className="btn btn-outline w-full">
            <FaWhatsapp aria-hidden /> Ask on WhatsApp
          </a>
        </aside>
      </section>

      <section className="bg-mist/70 py-14">
        <div className="container-x">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">More success stories</h2>
            <Link href="/success-stories" className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-700 hover:text-emerald-700">
              <FaArrowLeft aria-hidden /> All stories
            </Link>
          </div>
          <ul className="grid gap-5 md:grid-cols-3">
            {more.map((m) => (
              <li key={m.slug}>
                <Link href={`/success-stories/${m.slug}`} className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:-translate-y-1 hover:shadow-md">
                  <StoryCover story={m} className="h-28" />
                  <span className="block p-4">
                    <span className="block font-display font-bold text-slate-900">{m.company}</span>
                    <span className="mt-1 block text-sm text-slate-600">{m.headline}</span>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-slate-900 group-hover:text-emerald-700">
                      View story <FiArrowUpRight aria-hidden />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner
        original
        title="Want results like these?"
        description="Book a free consultation and we'll map out the registrations, certifications and schemes your startup qualifies for."
        primary={{ href: "/contact", label: "Book a Free Consultation" }}
        secondary={{ href: "/services", label: "View Our Services" }}
      />
    </>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
      <h2 className="mb-4 font-display text-xl font-bold text-slate-900">{title}</h2>
      {children}
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4 py-2">
      <dt className="text-slate-500">{k}</dt>
      <dd className="text-right font-medium text-slate-900">{v}</dd>
    </div>
  );
}

const listJoin = (items: string[]) =>
  items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
