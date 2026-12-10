import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/sections/Footer";
import { BUSINESS_PROFILE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for PixelCult — how we handle contact form inquiries, project communications, and personal information.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="relative z-10 mx-auto max-w-[960px] px-4 sm:px-6 md:px-12 pt-32 pb-20">
        <nav aria-label="Breadcrumb" className="mb-6 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-400">
          <Link href="/" className="hover:text-accent transition-colors">
            Home
          </Link>
          <span className="mx-2 text-zinc-600">/</span>
          <span className="text-accent">Privacy Policy</span>
        </nav>

        <h1 className="font-sans text-4xl sm:text-5xl font-black tracking-tight text-foreground mb-4">
          Privacy <span className="text-accent">Policy.</span>
        </h1>
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-10">
          Effective Year: 2026 &middot; {BUSINESS_PROFILE.name}
        </p>

        <div className="space-y-8 rounded-2xl border border-white/10 bg-slate-950/60 p-6 sm:p-10 text-sm sm:text-base leading-relaxed text-zinc-300 backdrop-blur-md">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-foreground">1. Information We Collect</h2>
            <p>
              When you submit an inquiry through our contact form, we collect the details you voluntarily provide—specifically your name, organization name (optional), email address, and project or training message.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-foreground">2. How We Use Your Information</h2>
            <p>
              We use the information strictly to respond to your service, software development, internship, or NextSkills training inquiries, and to communicate regarding active projects. We do not sell, rent, or trade your personal information to third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-foreground">3. External Links &amp; Third-Party Services</h2>
            <p>
              Our portfolio showcases links to live client deployments and external communication channels such as WhatsApp, Instagram, and X. Once you navigate to an external platform, their respective privacy policies apply.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-foreground">4. Contact &amp; Data Requests</h2>
            <p>
              To request updates or deletion of any inquiry details you have shared with {BUSINESS_PROFILE.name}, contact us at{" "}
              <a href={`mailto:${BUSINESS_PROFILE.email}`} className="text-accent underline">
                {BUSINESS_PROFILE.email}
              </a>{" "}
              or call{" "}
              <a href={BUSINESS_PROFILE.phoneHref} className="text-accent underline">
                {BUSINESS_PROFILE.phoneDisplay}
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
