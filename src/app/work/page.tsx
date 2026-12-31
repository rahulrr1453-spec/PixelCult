import type { Metadata } from "next";
import { WorkClient } from "./WorkClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { PORTFOLIO_PROJECTS, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Work, Screenshots & Client Reviews",
  description:
    "Explore PixelCult's websites, screenshots, case studies, and client reviews—including Apex Sports Academy, TYzEN Edits, Padmini Homeo Clinic, YSC Throwball Club, and upcoming CampusIQ.",
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title: "Our Work, Screenshots & Client Reviews | PixelCult",
    description:
      "Browse screenshots, case studies, and client reviews of PixelCult's live websites and web applications.",
    url: `${SITE_URL}/work`,
    images: PORTFOLIO_PROJECTS.map((p) => ({
      url: p.screenshots[0],
      alt: `${p.title} screenshot`,
    })),
  },
};

const workSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/work#webpage`,
      url: `${SITE_URL}/work`,
      name: "Our Work, Screenshots & Client Reviews — PixelCult",
      description:
        "Portfolio showcase of shipped websites, case studies, and client reviews by PixelCult.",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/work#projects` },
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/work#projects`,
      name: "PixelCult Shipped Projects",
      itemListElement: PORTFOLIO_PROJECTS.map((project, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "CreativeWork",
          name: project.title,
          description: project.description,
          image: `${SITE_URL}${project.screenshots[0]}`,
          ...(project.local ? {} : { url: project.link }),
          creator: { "@id": `${SITE_URL}/#organization` },
          ...(project.review
            ? {
                review: {
                  "@type": "Review",
                  reviewBody: project.review.quote,
                  author: {
                    "@type": "Person",
                    name: project.review.author,
                  },
                },
              }
            : {}),
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Our Work",
          item: `${SITE_URL}/work`,
        },
      ],
    },
  ],
};

export default function WorkPage() {
  return (
    <>
      <JsonLd data={workSchema} />
      <WorkClient />
    </>
  );
}
