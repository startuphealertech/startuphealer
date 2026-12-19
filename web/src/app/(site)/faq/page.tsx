import { faqs } from "@/data/content";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { Label, PageBanner } from "@/components/ui/Sections";
import FaqList from "@/components/faq/FaqList";
import ConsultationButton from "@/components/consultation/ConsultationButton";
import JsonLd from "@/components/JsonLd";
import Icon from "@/components/site/Icon";

export const metadata = pageMetadata({
  title: "FAQ — Frequently Asked Questions",
  description:
    "Answers about StartupHealer's services, pricing, timelines and support for Startup India, MSME, GST, ISO, trademark, company registration and funding.",
  path: "/faq",
});

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

// FAQ page (Resources → FAQs), built from the approved design's banner and FAQ section.
export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq" }])} />
      <PageBanner
        image="/images/hero-c2.jpg"
        imageAlt="A founder working through a plan on a laptop"
        crumb="FAQs"
        title="Frequently Asked Questions"
        text="Everything you need to know about StartupHealer's services, processes, and support. Can't find your answer? We're here to help!"
      />
      <section className="sec faq" aria-labelledby="faq-h">
        <div className="wrap faq-in">
          <div className="faq-l rv">
            <Label>FAQs</Label>
            <h2 id="faq-h">Find Your Answer</h2>
            <p className="lead">Search or pick a topic to see the questions founders ask us most.</p>
            <div className="faq-card">
              <span className="faq-ci">
                <Icon name="chat" size={22} />
              </span>
              <b>Still have a question?</b>
              <p>Book a free consultation and ask our startup expert directly.</p>
              <ConsultationButton className="btn btn-p">
                Book a Free Consultation <Icon name="arrow" size={17} />
              </ConsultationButton>
            </div>
          </div>
          <div className="faq-r">
            <FaqList faqs={faqs} />
          </div>
        </div>
      </section>
    </>
  );
}
