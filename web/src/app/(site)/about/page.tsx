import Image from "next/image";
import Link from "next/link";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { serviceSections } from "@/data/servicesPage";
import { categoryHref } from "@/data/home";
import { site } from "@/data/site";
import { CategoryCards, CtaPanel, Label, PageBanner, SectionHead } from "@/components/ui/Sections";
import ConsultationButton from "@/components/consultation/ConsultationButton";
import JsonLd from "@/components/JsonLd";
import Icon, { type IconName } from "@/components/site/Icon";

export const metadata = pageMetadata({
  // Content: StartupHealer_About_Page_Content.docx ("Page Title and Description (for Google)"); " | StartupHealer" is appended by pageMetadata.
  title: "About Us – Our Story, Mission and Approach",
  description:
    "About StartupHealer: we help founders with registration, compliance, funding and digital growth through simple guidance and ongoing support.",
  path: "/about",
});

const CATEGORY_IMAGES = ["/images/start.jpg", "/images/protect.jpg", "/images/funding.jpg", "/images/digital.jpg"];
const CATEGORY_ICONS: IconName[] = ["rocket", "shield", "coins", "monitor"];
/** Section 4 box texts, word for word from the About page document (same order as serviceSections). */
const ABOUT_BOX_TEXT = [
  "Startup India, MSME, GST and Company Registration.",
  "Trademark Registration and ISO 9001:2015 Certification.",
  "Funding and investment support.",
  "Website Design & Development and Digital Marketing.",
];

// About page of the approved design: Banner → Our Story → Mission & Vision → What We Do → call to action.
export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <PageBanner
        image="/images/office-team.jpg"
        imageAlt="Team members working together with a founder in an office"
        crumb="About Us"
        title="Starting Up Shouldn’t Feel This Hard."
        sub="We turn forms, rules and doubts into a clear plan you can act on."
        text="StartupHealer is a team of startup advisors who work with first-time founders and growing businesses on registration, compliance, funding and digital growth. We explain every step in plain language and stay with you long after the paperwork is done."
      >
        <a className="btn btn-p" href="#story">
          Read Our Story <Icon name="arrow" size={17} />
        </a>
        <ConsultationButton className="btn btn-o">
          Book a Free Consultation <Icon name="arrow" size={17} />
        </ConsultationButton>
      </PageBanner>

      {/* ---------- 01 OUR STORY ---------- */}
      <section className="sec story" id="story" aria-labelledby="story-h">
        <div className="wrap story-in">
          <figure className="story-img rv">
            <Image src="/images/story.jpg" alt="A StartupHealer advisor talking a founder through her plan" width={1000} height={1100} sizes="(max-width: 980px) 100vw, 540px" />
            <figcaption>Jaipur, Rajasthan</figcaption>
          </figure>
          <div className="story-txt rv">
            <Label num="01">Our Story</Label>
            <h2 id="story-h">
              Why We Started <span className="gt">StartupHealer</span>
            </h2>
            <div className="prose">
              <p>
                Starting a business is exciting, but it can also feel overwhelming. There are forms to file, rules to follow, and so many decisions to make. Many first-time
                founders do not know where to begin, and good ideas get stuck.
              </p>
              <p>
                We started StartupHealer to change that. We wanted to be the team that listens first, explains things in plain language, and stays with you after the first step.
              </p>
              <p>
                Today, we support founders and growing businesses with registration, compliance, funding and digital growth, all in one place. Whether you are a first-time
                founder or ready to scale, we are here to help you move forward with confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 02 MISSION & VISION ---------- */}
      <section className="sec mv" id="mission" aria-labelledby="mv-h">
        <div className="wrap">
          <SectionHead id="mv-h" center num="02" label="What Drives Us" title="Our Mission & Vision" />
          <div className="mv-grid">
            <div className="mv-c rv">
              <span className="mv-ic">
                <Icon name="target" size={24} />
              </span>
              <h3>Our Mission</h3>
              <p>
                To make starting and growing a business simple, by giving every founder clear guidance, honest advice and dedicated support at each step.
              </p>
            </div>
            <div className="mv-c dark rv">
              <span className="mv-ic">
                <Icon name="eye" size={24} />
              </span>
              <h3>Our Vision</h3>
              <p>To be the most trusted growth partner for startups and small businesses, helping great ideas turn into strong, lasting businesses.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 03 WHAT WE DO ---------- */}
      <section className="sec help" id="help" aria-labelledby="help-h">
        <div className="wrap">
          <SectionHead
            id="help-h"
            num="03"
            label="What We Do"
            title="Support for Every Stage of Your Journey"
            text="From your first idea to your next big milestone, we are with you."
          />
          <CategoryCards
            cards={serviceSections.map((s, i) => ({ href: categoryHref(s.id), image: CATEGORY_IMAGES[i], icon: CATEGORY_ICONS[i], title: s.title, text: ABOUT_BOX_TEXT[i] ?? s.boxText }))}
          />
          <div className="center">
            <Link className="btn btn-s" href="/services">
              View All Services <Icon name="arrow" size={17} />
            </Link>
          </div>
        </div>
      </section>

      <CtaPanel
        title="Let’s Build Your Business Together."
        text="Tell us about your idea or your business. Our startup expert will listen, guide you and suggest the right next step."
      >
        <ConsultationButton className="btn btn-w">
          Book a Free Consultation <Icon name="arrow" size={17} />
        </ConsultationButton>
        <a className="btn btn-o" href={site.phoneHref} aria-label={`Call Us Now: ${site.phone}`}>
          <Icon name="phone" size={17} /> Call Us Now
        </a>
      </CtaPanel>
    </>
  );
}
