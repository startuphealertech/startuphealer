import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { mainNav, mapsLink } from "@/data/site";
import { defaultCompany, telHref } from "@/data/company";
import { getCompany, type Company } from "@/lib/company";
import Icon from "@/components/site/Icon";
import CurrentYear from "./CurrentYear";

const services = mainNav.find((n) => n.name === "Services")?.children ?? [];
const resources = mainNav.find((n) => n.name === "Resources")?.children ?? [];
const company = [
  { name: "About Us", href: "/about" },
  { name: "Success Stories", href: "/success-stories" },
  { name: "Contact", href: "/contact" },
  { name: "Become a Partner", href: "/contact?topic=partnership#contact-form" },
];
// Five-column navy footer of the approved design. Company name, logo, tagline, contact details and social links
// come from Admin → Company Details (src/lib/company.ts, defaults in src/data/company.ts).
// The details are loaded inside <Suspense>: when the API is unreachable, getCompany() caches its fallback only
// briefly, which makes it request-time data. The footer with the default details is the prerendered fallback,
// so every page still builds (and shows a full footer) even if the API is down.
export default function Footer() {
  return (
    <Suspense fallback={<FooterView c={{ ...defaultCompany, logoUrl: null }} />}>
      <CompanyFooter />
    </Suspense>
  );
}

async function CompanyFooter() {
  return <FooterView c={await getCompany()} />;
}

function FooterView({ c }: { c: Company }) {
  const socials = [
    { key: "fb", name: "Facebook", href: c.socials.facebook, Icon: FaFacebookF },
    { key: "ig", name: "Instagram", href: c.socials.instagram, Icon: FaInstagram },
    { key: "li", name: "LinkedIn", href: c.socials.linkedin, Icon: FaLinkedinIn },
  ].filter((s) => s.href); // an empty link hides that icon
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft-grid">
          <div className="ft-brand">
            <Link className="logo" href="/">
              {c.logoUrl ? (
                // Uploaded logo served by the API (same origin); plain <img> keeps its own aspect ratio.
                // eslint-disable-next-line @next/next/no-img-element
                <img className="ft-logo-up" src={c.logoUrl} alt={`${c.name} logo`} height={38} loading="lazy" decoding="async" />
              ) : (
                <Image src="/images/logo-transparent.png" alt={`${c.name} logo`} width={284} height={160} />
              )}
              <span className="word">{c.name}</span>
            </Link>
            {c.tagline && <p>{c.tagline}</p>}
            {socials.length > 0 && (
              <ul className="ft-soc" aria-label={`${c.name} on social media`}>
                {/* Instagram's official gradient, used as the Instagram icon's fill (see .ft-soc a.ig in site.css). */}
                <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
                  <linearGradient id="ft-ig-grad" x1="0" y1="1" x2="1" y2="0">
                    <stop offset="0" stopColor="#FEDA75" />
                    <stop offset=".25" stopColor="#FA7E1E" />
                    <stop offset=".5" stopColor="#D62976" />
                    <stop offset=".75" stopColor="#962FBF" />
                    <stop offset="1" stopColor="#4F5BD5" />
                  </linearGradient>
                </svg>
                {socials.map((s) => (
                  <li key={s.key}>
                    <a className={s.key} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${c.name} on ${s.name} (opens in a new tab)`} title={s.name}>
                      <s.Icon aria-hidden="true" focusable="false" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div>
            <h2>Services</h2>
            <ul>
              {services.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Company</h2>
            <ul>
              {company.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Resources</h2>
            <ul>
              {resources.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Contact</h2>
            <ul className="ft-ci">
              <li>
                <Icon name="phone" size={17} />
                <a href={telHref(c.phone)}>{c.phone}</a>
              </li>
              <li>
                <Icon name="mail" size={17} />
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </li>
              {c.address && (
                <li>
                  <Icon name="pin" size={17} />
                  <address style={{ fontStyle: "normal" }}>
                    <a href={mapsLink(c.address)} target="_blank" rel="noopener noreferrer" aria-label={`${c.address} (open in Google Maps, new tab)`}>
                      {c.address}
                    </a>
                  </address>
                </li>
              )}
              {c.hours && (
                <li>
                  <Icon name="clock" size={17} />
                  <span>{c.hours}</span>
                </li>
              )}
            </ul>
          </div>
        </div>
        <div className="ft-bar">
          <span>
            © <CurrentYear /> {c.name}. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
