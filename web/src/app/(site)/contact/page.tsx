import { mapsEmbed, mapsLink, site, whatsappLink } from "@/data/site";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { Label, PageBanner, SectionHead } from "@/components/ui/Sections";
import ContactForm from "@/components/contact/ContactForm";
import JsonLd from "@/components/JsonLd";
import Icon from "@/components/site/Icon";

export const metadata = pageMetadata({
  title: "Contact Us — Get In Touch",
  description: `Call ${site.phone}, email ${site.email} or visit us at Tonk Phatak, Jaipur. Free consultation for Startup India, MSME, GST, ISO and funding.`,
  path: "/contact",
});

// Contact page of the approved design: Banner → contact details + "Send us a message" form.
// The office address comes from site.address (src/data/site.ts).

export default function ContactPage() {
  const details = [
    { icon: "phone" as const, label: "Phone", body: <a href={site.phoneHref}>{site.phone}</a> },
    {
      icon: "whatsapp" as const,
      label: "WhatsApp",
      body: (
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
          {site.phone}
        </a>
      ),
    },
    { icon: "mail" as const, label: "Email", body: <a href={`mailto:${site.email}`}>{site.email}</a> },
    {
      icon: "pin" as const,
      label: "Office",
      body: (
        <address>
          <a href={mapsLink()} target="_blank" rel="noopener noreferrer" aria-label={`${site.address.full} (open in Google Maps, new tab)`}>
            {site.address.full}
          </a>
        </address>
      ),
    },
  ];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <PageBanner
        image="/images/contact.jpg"
        imageAlt="A StartupHealer advisor in conversation with a founder"
        crumb="Contact"
        title="Let’s Talk About Your Business."
        text="Tell us where you are in your journey. Our startup expert will listen, guide you and suggest the right next step."
      />
      <section className="sec contact" aria-labelledby="ct-h">
        <div className="wrap ct-grid">
          <div className="ct-info rv">
            <Label num="01">Get in touch</Label>
            <h2 id="ct-h">We’d love to hear from you.</h2>
            <p className="lead">Call, message or send the form — our startup expert will get back to you.</p>
            <ul className="ct-list">
              {details.map((d) => (
                <li key={d.label}>
                  <span className="ct-ic">
                    <Icon name={d.icon} size={20} />
                  </span>
                  <span>
                    <small>{d.label}</small>
                    {d.body}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <ContactForm />
        </div>
      </section>

      {/* Office location map (Google Maps embed, no API key needed). */}
      <section className="sec ct-map-sec" aria-labelledby="map-h">
        <div className="wrap">
          <SectionHead id="map-h" num="02" label="Visit Us" title="Find Us on the Map" />
          <figure className="cs-img ct-map rv">
            <iframe
              src={mapsEmbed()}
              title="StartupHealer office location on Google Maps"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </figure>
        </div>
      </section>
    </>
  );
}
