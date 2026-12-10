import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/sections/Footer";
import { BUSINESS_PROFILE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for PixelCult software engineering, web & mobile application development, NextSkills courses, and project mentorship.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsOfServicePage() {
  return (
    <>
      <Navbar />
      <main className="relative z-10 mx-auto max-w-[960px] px-4 sm:px-6 md:px-12 pt-32 pb-20">
        <nav aria-label="Breadcrumb" className="mb-6 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-400">
          <Link href="/" className="hover:text-accent transition-colors">
            Home
          </Link>
          <span className="mx-2 text-zinc-600">/</span>
          <span className="text-accent">Terms of Service</span>
        </nav>

        <h1 className="font-sans text-4xl sm:text-5xl font-black tracking-tight text-foreground mb-4">
          Terms of <span className="text-accent">Service.</span>
        </h1>
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-10">
          Effective Year: 2026 &middot; {BUSINESS_PROFILE.name}
        </p>

        <div className="space-y-8 rounded-2xl border border-white/10 bg-slate-950/60 p-6 sm:p-10 text-sm sm:text-base leading-relaxed text-zinc-300 backdrop-blur-md">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-foreground">1. Scope of Services</h2>
            <p>
              {BUSINESS_PROFILE.name} provides custom web and mobile application engineering, AI integrations, infrastructure maintenance, NextSkills technical training courses, and academic project mentorship. Specific deliverables, timelines, and pricing for client work are agreed upon in writing prior to project kickoff.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-foreground">2. Intellectual Property &amp; Portfolio Showcase</h2>
            <p>
              All website brand assets, graphics, and proprietary materials on pixelcult.net belong to {BUSINESS_PROFILE.name}. Client deployments shown in our portfolio remain the property of their respective owners and are showcased as examples of completed engineering work.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-foreground">3. Training &amp; Certifications</h2>
            <p>
              NextSkills course certificates and internship credentials are issued upon verified completion of required lab modules, practical assessments, and mentorship milestones.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-foreground">4. Contact</h2>
            <p>
              For questions regarding these terms or active engagements, reach out to{" "}
              <a href={`mailto:${BUSINESS_PROFILE.email}`} className="text-accent underline">
                {BUSINESS_PROFILE.email}
              </a>
              .
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
