import type { Metadata } from "next";
import { Navbar } from "@/components/ui/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Works } from "@/components/sections/Works";
import { ClientReviews } from "@/components/sections/ClientReviews";
import { Engineering } from "@/components/sections/Engineering";
import { UpcomingProject } from "@/components/sections/UpcomingProject";
import { Training } from "@/components/sections/Training";
import { Team } from "@/components/sections/Team";
import { Footer } from "@/components/sections/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { BUSINESS_PROFILE, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const homeSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/#webpage`,
  url: SITE_URL,
  name: BUSINESS_PROFILE.headline,
  description: BUSINESS_PROFILE.description,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
};

export default function Home() {
  return (
    <>
      <JsonLd data={homeSchema} />
      <Navbar />

      <main className="relative z-10 w-full">
        <Hero />

        <div className="relative bg-transparent overflow-hidden w-full">
          <Works showViewMore={true} />
        </div>

        <div className="relative bg-transparent overflow-hidden w-full">
          <ClientReviews />
        </div>

        <div className="relative bg-transparent overflow-hidden w-full">
          <Engineering />
        </div>

        <div id="upcoming" className="relative scroll-mt-24 bg-transparent overflow-hidden w-full">
          <UpcomingProject />
        </div>

        <div className="relative bg-transparent overflow-hidden w-full">
          <Training />
        </div>

        <div className="relative bg-transparent overflow-hidden w-full">
          <Team />
        </div>
      </main>

      <Footer />
    </>
  );
}
