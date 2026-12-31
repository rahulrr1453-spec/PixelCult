import type { MetadataRoute } from "next";
import { PORTFOLIO_PROJECTS, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const projectImages = PORTFOLIO_PROJECTS.map((p) => `${SITE_URL}${p.screenshots[0]}`);

  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [`${SITE_URL}/bglogo.png`, ...projectImages],
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
      images: projectImages,
    },
    {
      url: `${SITE_URL}/work`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [
        ...PORTFOLIO_PROJECTS.flatMap((p) => p.screenshots.map((src) => `${SITE_URL}${src}`)),
        `${SITE_URL}/campusIQ.png`,
      ],
    },
    {
      url: `${SITE_URL}/training`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
      images: [`${SITE_URL}/nextskills.png`],
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
