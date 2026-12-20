import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";
import { services } from "@/data/services";
import { serviceSections } from "@/data/servicesPage";
import { stories } from "@/data/stories";
import { schemes } from "@/data/schemes";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/success-stories", priority: 0.8, changeFrequency: "weekly" },
    { path: "/resources", priority: 0.7, changeFrequency: "weekly" },
    { path: "/faq", priority: 0.6, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.7, changeFrequency: "monthly" },
  ];
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p.path}`, changeFrequency: p.changeFrequency, priority: p.priority })),
    ...serviceSections.map((c) => ({ url: `${SITE_URL}/services/${c.id}`, changeFrequency: "monthly" as const, priority: 0.85 })),
    ...services.map((s) => ({ url: `${SITE_URL}/services/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.85 })),
    ...schemes.map((s) => ({ url: `${SITE_URL}/services/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...stories.map((s) => ({ url: `${SITE_URL}/success-stories/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
