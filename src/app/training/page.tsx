import type { Metadata } from "next";
import { TrainingClient } from "./TrainingClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Educational Services — Training, Labs & College Internships",
  description:
    "PixelCult Educational Services (NextSkills): hands-on technical courses in Python, AWS/Azure Cloud, DevOps, SQL, Linux, and Cybersecurity, practical lab projects, and final-year college project internships.",
  alternates: {
    canonical: "/training",
  },
  openGraph: {
    title: "Educational Services — NextSkills Training & Internships | PixelCult",
    description:
      "Technical courses, SIEM/SOC practical labs, and final-year college project mentorship & internships.",
    url: `${SITE_URL}/training`,
    images: [{ url: "/nextskills.png", alt: "NextSkills powered by PixelCult" }],
  },
};

const trainingSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/training#webpage`,
      url: `${SITE_URL}/training`,
      name: "Educational Services — NextSkills Training & Internships | PixelCult",
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Educational Services", item: `${SITE_URL}/training` },
      ],
    },
  ],
};

export default function TrainingPage() {
  return (
    <>
      <JsonLd data={trainingSchema} />
      <TrainingClient />
    </>
  );
}
