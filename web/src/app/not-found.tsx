import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteShell from "@/components/site/SiteShell";
import Icon from "@/components/site/Icon";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for could not be found. Explore StartupHealer services, success stories or contact us.",
  robots: { index: false, follow: true },
};

// 404 inside the site chrome of the approved design (header, footer, leaf background).
export default function NotFound() {
  return (
    <SiteShell>
      <section className="sec nf">
        <div className="wrap nf-in">
          <Image src="/images/leaf.png" alt="" width={200} height={150} aria-hidden />
          <p className="nf-code gt">404</p>
          <h1>Oops! Page Not Found</h1>
          <p className="lead">The page you&apos;re looking for seems to have taken a detour. Don&apos;t worry, we&apos;ll help you get back on track!</p>
          <div className="btns">
            <Link className="btn btn-p" href="/">
              Back to Home <Icon name="arrow" size={17} />
            </Link>
            <Link className="btn btn-s" href="/services">
              Explore Services
            </Link>
          </div>
          <p className="nf-more">Looking for something specific?</p>
          <nav className="nf-links" aria-label="Popular pages">
            <Link href="/about">About Us</Link>
            <Link href="/services">Services</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/faq">FAQ</Link>
          </nav>
        </div>
      </section>
    </SiteShell>
  );
}
