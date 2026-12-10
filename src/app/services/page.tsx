import type { Metadata } from "next";
import { ServicesClient } from "./ServicesClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { BUSINESS_PROFILE, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Services — Web, Mobile, AI & NextSkills Training",
  description:
    "Explore PixelCult's services: Custom website & full-stack web app development, immersive 3D WebGL interfaces, native Android apps, AI integrations, NextSkills technical courses, and final-year college project internships.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Our Services | PixelCult",
    description:
      "Web & full-stack apps, 3D WebGL sites, native Android development, AI integrations, NextSkills training courses, and college project mentorship.",
    url: `${SITE_URL}/services`,
    images: [{ url: "/nextskills.png", alt: "NextSkills powered by PixelCult" }],
  },
};

const servicesSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/services#webpage`,
      url: `${SITE_URL}/services`,
      name: "Our Services — PixelCult",
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "Service",
      serviceType: "Software Development, AI Integration & Technical Training",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: ["Bengaluru", "India", "Worldwide"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "PixelCult Services & NextSkills Programs",
        itemListElement: BUSINESS_PROFILE.servicesSummary.map((serviceName) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: serviceName,
          },
        })),
      },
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
          name: "Our Services",
          item: `${SITE_URL}/services`,
        },
      ],
    },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesSchema} />
      <ServicesClient />
    </>
  );
}
