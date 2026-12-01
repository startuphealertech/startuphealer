import Image from "next/image";
import Link from "next/link";
import { FaStar } from "react-icons/fa";

export function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  highlight: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-cyan-50/60 via-white/40 to-emerald-50/60">
      <Image
        src="/images/leaf.png"
        alt=""
        width={520}
        height={390}
        className="pointer-events-none absolute -right-24 -top-10 w-72 opacity-25 sm:w-[420px]"
        aria-hidden
      />
      <div className="container-x relative py-14 text-center sm:py-20">
        {eyebrow && <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">{eyebrow}</p>}
        <h1 className="text-3xl font-bold text-slate-900 sm:text-5xl">
          {title} <span className="text-gradient">{highlight}</span>
        </h1>
        <div className="mx-auto mt-4 h-1.5 w-28 rounded-full bg-brand-gradient" />
        <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">{description}</p>
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({ title, highlight, description }: { title: string; highlight: string; description?: string }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
      <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
        {title} <span className="text-gradient">{highlight}</span>
      </h2>
      <div className="mx-auto mt-4 h-1.5 w-24 rounded-full bg-brand-gradient" />
      {description && <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">{description}</p>}
    </div>
  );
}

// Rotating 3D certificate cube (Home page, after "Why Choose" — as on startuphealer.com; also used on About).
// Styles: .cube / .cube-scene--full in globals.css. Defaults render the Home page cube exactly as before.
// `splitFade` (About page) splits each label into characters that fade in/out in a staggered loop.
const CUBE_FACES = [
  ["front", "Startup India"],
  ["back", "MSME"],
  ["right", "GST"],
  ["left", "ISO 9001"],
  ["top", "Trademark"],
  ["bottom", "Funding"],
] as const;

function SplitFadeText({ text }: { text: string }) {
  let i = 0;
  return (
    <span className="split-fade">
      {text.split(" ").map((word, w) => (
        <span key={w}>
          {w > 0 && " "}
          {/* keep each word together so labels only wrap between words */}
          <span className="whitespace-nowrap">
            {[...word].map((ch) => (
              <span key={i} className="split-fade-char" style={{ "--i": i++ } as React.CSSProperties}>
                {ch}
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

export function CertificateCube({ className = "px-4 py-16 sm:py-20", splitFade = false }: { className?: string; splitFade?: boolean }) {
  return (
    <div
      className={`cube-scene cube-scene--full flex justify-center ${className}`}
      role="img"
      aria-label="Certifications we help with: Startup India, MSME, GST, ISO 9001, Trademark, Funding"
    >
      <div className="cube" aria-hidden>
        {CUBE_FACES.map(([face, label]) => (
          <div key={face} className={`face ${face}`}>
            {splitFade ? <SplitFadeText text={label} /> : label}
          </div>
        ))}
      </div>
    </div>
  );
}

// Always renders 5 stars: filled (amber) up to the rating, grey for the rest.
export function Stars({ n = 5, className = "" }: { n?: number; className?: string }) {
  const filled = Math.max(0, Math.min(5, Math.round(n)));
  return (
    <div className={`flex gap-0.5 ${className}`} role="img" aria-label={`${filled} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <FaStar key={i} className={i < filled ? "text-amber-400" : "text-slate-300"} aria-hidden />
      ))}
    </div>
  );
}

export function CtaBanner({
  title,
  description,
  primary,
  secondary,
  original = false,
}: {
  title: string;
  description: string;
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
  /** Starting-project design (darker gradient + leaf artwork). Used by the restored About / Success Stories pages. */
  original?: boolean;
}) {
  if (original) {
    return (
      <section className="container-x py-14 sm:py-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-cyan-600 via-emerald-600 to-green-600 px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <Image src="/images/leaf.png" alt="" width={400} height={300} className="pointer-events-none absolute -bottom-16 -left-16 w-64 opacity-20" aria-hidden />
          <Image src="/images/leaf.png" alt="" width={400} height={300} className="pointer-events-none absolute -right-16 -top-16 w-64 rotate-180 opacity-20" aria-hidden />
          <h2 className="relative text-2xl font-bold sm:text-4xl">{title}</h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-white/90 sm:text-lg">{description}</p>
          <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href={primary.href} className="btn bg-white text-emerald-700 shadow-sm hover:bg-emerald-50">
              {primary.label}
            </Link>
            {secondary && (
              <Link href={secondary.href} className="btn border border-white/80 text-white hover:bg-white/10">
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="container-x py-14 sm:py-20">
      <div className="rounded-3xl bg-gradient-to-r from-cyan-500 via-emerald-500 to-green-500 p-8 text-center text-white shadow-2xl sm:p-12">
        <h2 className="mb-4 text-3xl font-bold md:text-4xl">{title}</h2>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-cyan-50">{description}</p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Link href={primary.href} className="btn bg-white text-cyan-700 shadow-sm hover:bg-cyan-50">
            {primary.label}
          </Link>
          {secondary && (
            <Link href={secondary.href} className="btn border border-white text-white hover:bg-white hover:text-cyan-700">
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export function Initials({ name, className = "" }: { name: string; className?: string }) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
  return (
    <div className={`flex items-center justify-center rounded-full bg-brand-gradient font-bold text-white ${className}`} aria-hidden>
      {initials}
    </div>
  );
}
