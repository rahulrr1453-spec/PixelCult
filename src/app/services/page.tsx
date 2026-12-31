import type { Metadata } from "next";
import { ServicesClient } from "./ServicesClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { BUSINESS_PROFILE, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Technical Services — Websites, App Dev, AI & Maintenance",
  description:
    "PixelCult Technical Services: custom websites, booking portals, full-stack web apps, 3D web experiences, native Android apps, AI integrations, and web maintenance & Linux hosting.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Technical Services | PixelCult",
    description:
      "Custom websites, full-stack web apps, native Android development, AI integrations, and ongoing web maintenance for businesses and startups.",
    url: `${SITE_URL}/services`,
    images: [{ url: "/projects/apex1.png", alt: "PixelCult Technical Services" }],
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
      serviceType: "Website, Booking App, Android & AI Software Development",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: ["Bengaluru", "India", "Worldwide"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "PixelCult Client Services",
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
