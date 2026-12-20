import Link from "next/link";
import { successStories } from "@/data/content";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { CtaPanel, PageBanner, SectionHead } from "@/components/ui/Sections";
import ConsultationButton from "@/components/consultation/ConsultationButton";
import Icon from "@/components/site/Icon";
import StoryCarousel from "@/components/stories/StoryCarousel";

export const metadata = pageMetadata({
  title: "Success Stories — What Our Clients Say",
  description:
    "Real stories from founders who got Startup India, MSME, SIC, iStart Rajasthan, ISO 9001, CE and GMP approvals with StartupHealer's help.",
  path: "/success-stories",
});

// Testimonials are shown on the page but not marked up as Review structured data (self-serving reviews are
// not allowed by Google for a business's own site).
// Success Stories page of the approved design: Banner → client reviews → call to action.
export default function SuccessStoriesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Success Stories", path: "/success-stories" }])} />

      <PageBanner
        image="/images/success.jpg"
        imageAlt="Two colleagues celebrating a milestone with a high five"
        crumb="Success Stories"
        title="Founders Who Built With Us."
        text="Registrations, certifications and approvals our clients achieved with StartupHealer."
      >
        <ConsultationButton className="btn btn-p">
          Book a Free Consultation <Icon name="arrow" size={17} />
        </ConsultationButton>
      </PageBanner>

      <section className="sec stories" aria-labelledby="stories-h">
        <div className="wrap">
          <SectionHead
            id="stories-h"
            label="Success Stories"
            title="Real Outcomes, in Clients’ Words."
            text="Certifications, recognition and approvals our clients achieved with StartupHealer."
          />
          <StoryCarousel stories={successStories} />
        </div>
      </section>

      <CtaPanel title="Your Success Story Starts Here." text="Tell us about your idea or business. Our startup expert will guide you to the right next step.">
        <ConsultationButton className="btn btn-w">
          Book a Free Consultation <Icon name="arrow" size={17} />
        </ConsultationButton>
        <Link className="btn btn-o" href="/services">
          Explore Our Services <Icon name="arrow" size={17} />
        </Link>
      </CtaPanel>
    </>
  );
}
