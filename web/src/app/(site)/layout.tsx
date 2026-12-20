import JsonLd from "@/components/JsonLd";
import SiteShell from "@/components/site/SiteShell";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteShell>
      <JsonLd data={organizationJsonLd} />
      <JsonLd data={websiteJsonLd} />
      {children}
    </SiteShell>
  );
}
