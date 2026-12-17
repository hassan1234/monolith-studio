import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { projects } from "@/lib/projects";

const BASE = "https://www.monolithstudio.co";

/**
 * Priorities are relative, not absolute: they only tell Google which of our
 * own pages matter most. Service pages rank above the discipline hubs because
 * they are what people actually search for ("microcement", "kitchen remodel"),
 * and the legal pages sit at the bottom.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const core = [
    { path: "", priority: 1.0, changeFrequency: "monthly" as const },
    { path: "/design", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/build", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/surfaces", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/work", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/areas/washington-dc", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/studio", priority: 0.6, changeFrequency: "yearly" as const },
    { path: "/contact", priority: 0.7, changeFrequency: "yearly" as const },
    { path: "/contact/start-a-project", priority: 0.7, changeFrequency: "yearly" as const },
    { path: "/faq", priority: 0.5, changeFrequency: "yearly" as const },
    { path: "/privacy", priority: 0.2, changeFrequency: "yearly" as const },
    { path: "/terms", priority: 0.2, changeFrequency: "yearly" as const },
    { path: "/sms-terms", priority: 0.2, changeFrequency: "yearly" as const },
  ];

  const servicePages = services.map((s) => ({
    url: `${BASE}${s.parentHref}/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const projectPages = projects.map((p) => ({
    url: `${BASE}/work/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [
    ...core.map((c) => ({
      url: `${BASE}${c.path}`,
      lastModified: now,
      changeFrequency: c.changeFrequency,
      priority: c.priority,
    })),
    ...servicePages,
    ...projectPages,
  ];
}
