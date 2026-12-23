import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaStar } from "react-icons/fa";
import Icon from "@/components/site/Icon";

/* ------------------------------------------------------------------------------------------------
 * Building blocks of the approved "Concept 01 · Elegant Gradient" design (styles: components/site/site.css)
 * ---------------------------------------------------------------------------------------------- */

// Words the design shows in the green gradient. Headings can be edited in the admin panel, so the gradient
// is applied only when the heading still ends with one of these phrases.
const GRADIENT_ENDINGS = ["Business Journey?", "Under One Roof.", "the Right People.", "Clear Support.", "We Care."];

/** Heading text with the design's gradient on its closing words (explicit `highlight`, or a known ending). */
export function GradientText({ text, highlight }: { text: string; highlight?: string }) {
  const end = highlight ?? GRADIENT_ENDINGS.find((e) => text.endsWith(e) && text.length > e.length);
  if (!end || !text.endsWith(end)) return <>{text}</>;
  return (
    <>
      {text.slice(0, text.length - end.length)}
      <span className="gt">{end}</span>
    </>
  );
}

/** Small uppercase label with an optional numbered gradient badge ("01 Your Business Journey"). */
export function Label({ num, children, light = false }: { num?: string; children: React.ReactNode; light?: boolean }) {
  return (
    <span className={`lbl${light ? " lt" : ""}`}>
      {num && <b>{num}</b>}
      {children}
    </span>
  );
}

/** Section heading: label + h2 on the left and a short text on the right (`center` = stacked, centred). */
export function SectionHead({
  id,
  num,
  label,
  title,
  highlight,
  text,
  center = false,
}: {
  id?: string;
  num?: string;
  label: string;
  title: string;
  highlight?: string;
  text?: string;
  center?: boolean;
}) {
  return (
    <div className={`sh${center ? " c" : ""}`}>
      <div className="sh-l">
        <Label num={num}>{label}</Label>
        <h2 id={id}>
          <GradientText text={title} highlight={highlight} />
        </h2>
      </div>
      {text && <p className="sh-t">{text}</p>}
    </div>
  );
}

/** Inner-page banner: rounded navy panel, photo on the right, breadcrumb, h1, texts and buttons. */
export function PageBanner({
  image,
  imageAlt,
  crumb,
  trail = [],
  title,
  sub,
  text,
  children,
}: {
  image: string;
  imageAlt: string;
  crumb: string;
  /** Breadcrumb links between Home and the current page, e.g. [{ name: "Services", href: "/services" }]. */
  trail?: { name: string; href: string }[];
  title: string;
  sub?: string;
  text?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="pb" aria-label="Page banner">
      <div className="pb-frame">
        <Image className="pb-img" src={image} alt={imageAlt} width={1600} height={1067} sizes="(max-width: 980px) 50vw, 62vw" priority />
        <div className="wrap pb-in">
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">
              <Icon name="chevron" size={14} />
            </span>
            {trail.map((t) => (
              <Fragment key={t.href}>
                <Link href={t.href}>{t.name}</Link>
                <span aria-hidden="true">
                  <Icon name="chevron" size={14} />
                </span>
              </Fragment>
            ))}
            <span aria-current="page">{crumb}</span>
          </nav>
          <h1>{title}</h1>
          {sub && <p className="pb-sub">{sub}</p>}
          {text && <p className="pb-text">{text}</p>}
          {children && <div className="btns">{children}</div>}
        </div>
      </div>
    </section>
  );
}

/** Placeholder with PageBanner's frame, for Suspense fallbacks on slug pages (keeps the layout from jumping). */
export function PageBannerSkeleton() {
  return (
    <section className="pb" aria-hidden>
      <div className="pb-frame" style={{ minHeight: 420 }} />
    </section>
  );
}

/** Closing call-to-action: green gradient panel; optional label and white checklist card. */
export function CtaPanel({
  id,
  num,
  label,
  title,
  text,
  list,
  children,
}: {
  id?: string;
  num?: string;
  label?: string;
  title: string;
  text: string;
  /** White "In your free consultation" card on the right. */
  list?: { title: string; items: string[] };
  children: React.ReactNode;
}) {
  return (
    <section className="sec fcta" id={id}>
      <div className="wrap">
        <div className={`fc-panel rv${list ? "" : " slim"}`}>
          <div className="fc-txt">
            {label && (
              <Label num={num} light>
                {label}
              </Label>
            )}
            <h2>{title}</h2>
            <p>{text}</p>
            <div className="btns">{children}</div>
          </div>
          {list && (
            <div className="fc-list">
              <p>{list.title}</p>
              <ul>
                {list.items.map((it) => (
                  <li key={it}>
                    <Icon name="checkCircle" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** "View services" category cards (Services → Choose the Support You Need; About → What We Do). */
export function CategoryCards({ cards }: { cards: { href: string; image?: string; icon: React.ComponentProps<typeof Icon>["name"]; title: string; text: string }[] }) {
  return (
    <div className="ch-grid">
      {cards.map((c, i) => (
        <Link key={c.href} className={c.image ? "ch rv" : "ch no-img rv"} href={c.href} style={{ "--d": `${i * 70}ms` } as React.CSSProperties}>
          {c.image && (
            <span className="ch-img">
              <Image src={c.image} alt="" width={600} height={375} sizes="(max-width: 680px) 100vw, (max-width: 1120px) 50vw, 300px" />
            </span>
          )}
          <span className="ch-b">
            <span className="ch-ic">
              <Icon name={c.icon} size={24} />
            </span>
            <span className="ch-n" aria-hidden="true">0{i + 1}</span>
            <b>{c.title}</b>
            <span className="ch-t">{c.text}</span>
            <span className="ch-go">
              View services <Icon name="arrow" size={15} />
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}

/* ---------- used by pages outside the design set (service / story detail, profile) ---------- */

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

export const initialsOf = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");

export function Initials({ name, className = "" }: { name: string; className?: string }) {
  return (
    <div className={`flex items-center justify-center rounded-full bg-brand-gradient font-bold text-white ${className}`} aria-hidden>
      {initialsOf(name)}
    </div>
  );
}

// 3D certificate cube — restored from origin/main (6f84a61, components/ui/Sections.tsx). Styles: .cube / .cube-scene--full
// in components/site/site.css. Six faces: the four sides (Startup India, MSME, GST, ISO 9001) plus Trademark (top) and Funding (bottom).
// Each face is a link to the page of the service it names.
const CUBE_FACES = [
  ["front", "Startup India", "startup-india-certificate"],
  ["back", "MSME", "msme-certificate"],
  ["right", "GST", "gst-registration"],
  ["left", "ISO 9001", "iso-9001-certification"],
  ["top", "Trademark", "trademark-registration"],
  ["bottom", "Funding", "funding-investment-support"],
] as const;

export function CertificateCube({ className = "px-4 py-16 sm:py-20" }: { className?: string }) {
  return (
    <div
      className={`cube-scene cube-scene--full flex justify-center ${className}`}
      role="group"
      aria-label="Certifications we help with"
    >
      <div className="cube">
        {CUBE_FACES.map(([face, label, slug]) => (
          <Link key={face} className={`face ${face}`} href={`/services/${slug}`} draggable={false}>
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}
