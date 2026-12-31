"use client";

import Link from "next/link";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/sections/Footer";
import { motion } from "framer-motion";
import { TiltCard } from "@/components/ui/TiltCard";
import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import {
  Desktop,
  DeviceMobile,
  Cube,
  Cpu,
  ArrowRight,
  Brain,
  Wrench,
  CheckCircle,
  Student,
} from "@phosphor-icons/react";

const CLIENT_SERVICES = [
  {
    number: "01",
    label: "Marketing & Clinic Websites",
    title: "Static Website Architecture",
    icon: Desktop,
    color: "text-accent",
    description:
      "Fast-loading, mobile-responsive custom websites for businesses, startups, and local organizations. Structured with clean semantic HTML and SEO metadata so customers can find and contact you easily.",
    included: [
      "Custom responsive design (mobile & desktop)",
      "SEO metadata, sitemap & Google Business alignment",
      "WhatsApp, call & enquiry form integration",
    ],
    support: "Post-launch deployment support & content updates available.",
  },
  {
    number: "02",
    label: "Booking & Club Portals",
    title: "Dynamic Web Applications",
    icon: Cpu,
    color: "text-brand-accent",
    description:
      "Full-stack web applications with user accounts, online registrations, court or appointment bookings, admin dashboards, real-time database updates, and automated email alerts.",
    included: [
      "Custom frontend + backend API & database",
      "Admin panel for managing bookings & members",
      "Email notification & form workflows",
    ],
    support: "Ongoing maintenance, backups & feature updates.",
  },
  {
    number: "03",
    label: "Interactive Showcases",
    title: "Immersive 3D Web Experiences",
    icon: Cube,
    color: "text-accent",
    description:
      "Interactive websites with scroll-driven motion and WebGL 3D visuals for creative studios, portfolios, and product launches that want a memorable visual presentation.",
    included: [
      "Custom scroll choreography & visual transitions",
      "Optimized asset loading across desktop & mobile",
      "Interactive media & portfolio galleries",
    ],
    support: "Performance tuning and post-launch visual updates.",
  },
  {
    number: "04",
    label: "Mobile Products",
    title: "Native Android Development",
    icon: DeviceMobile,
    color: "text-brand-accent",
    description:
      "Native Android applications built in Java and Android Studio with reliable offline storage, push notifications, and smooth touch interfaces tailored to your workflow.",
    included: [
      "Native Android UI & hardware/sensor integration",
      "Local storage & backend API sync",
      "APK / Play Store release preparation",
    ],
    support: "OS compatibility updates and bug-fix support.",
  },
  {
    number: "05",
    label: "Automation & AI",
    title: "AI Integrations & Offline LLMs",
    icon: Brain,
    color: "text-accent",
    description:
      "Practical AI integrations including private/offline LLM deployments, document and data pipelines, and automated evaluation workflows tailored to your business data.",
    included: [
      "Private or cloud LLM workflow setup",
      "Python data pipelines & API integration",
      "Custom prompt & evaluation tooling",
    ],
    support: "Model tuning and workflow maintenance.",
  },
  {
    number: "06",
    label: "Hosting & Upkeep",
    title: "Maintenance, Linux & Hosting",
    icon: Wrench,
    color: "text-brand-accent",
    description:
      "Keep existing websites and applications fast and reliable. We maintain existing codebases, manage CentOS/Linux servers, and handle cloud deployments.",
    included: [
      "Linux / CentOS server setup & monitoring",
      "Codebase updates, bug fixes & security patches",
      "Cloud hosting & domain/SSL configuration",
    ],
    support: "Flexible monthly or per-request support.",
  },
];

export function ServicesClient() {
  return (
    <>
      <Navbar />

      {/* Background radial gradient overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-[2]"
        style={{
          background:
            "radial-gradient(ellipse 120% 80% at 50% 20%, rgba(2,6,23,0.30) 0%, rgba(2,6,23,0.55) 60%, rgba(2,6,23,0.65) 100%)",
        }}
      />

      <main className="relative z-10 w-full">
        {/* ── Page Hero ── */}
        <section className="relative flex flex-col items-start justify-end px-4 sm:px-6 md:px-12 pb-12 pt-24 sm:pt-28 md:pb-16 md:pt-36 overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(16,185,129,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.03) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />

          <div
            className="pointer-events-none absolute left-0 top-1/3 h-[300px] w-[300px] sm:h-[500px] sm:w-[500px] -translate-y-1/2 rounded-full blur-[100px] sm:blur-[120px]"
            style={{ background: "rgba(16,185,129,0.06)" }}
          />

          <div className="relative z-10 mx-auto w-full max-w-[1400px]">
            <nav aria-label="Breadcrumb" className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-400">
              <Link href="/" className="hover:text-accent transition-colors">
                Home
              </Link>
              <span className="mx-2 text-zinc-600">/</span>
              <span className="text-zinc-400">Services</span>
              <span className="mx-2 text-zinc-600">/</span>
              <span className="text-accent">Technical Services</span>
            </nav>

            <div className="mb-5 flex items-center gap-3">
              <EyebrowBadge>PixelCult · Technical Services</EyebrowBadge>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div>
                <motion.h1
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.07 }}
                  className="font-sans text-[clamp(2.5rem,8vw,5.25rem)] font-black leading-[0.87] tracking-tighter text-foreground"
                >
                  Technical{" "}
                  <span
                    className="text-accent"
                    style={{ textShadow: "0 0 60px rgba(16,185,129,0.25)" }}
                  >
                    Services.
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.14 }}
                  className="mt-4 max-w-[54ch] text-sm leading-relaxed text-zinc-400 md:text-base"
                >
                  Websites, full-stack booking systems, native Android applications, AI integrations, and ongoing web maintenance and Linux server hosting.
                </motion.p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href="/work"
                  className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-accent transition-all hover:bg-accent hover:text-black"
                >
                  See Our Work &amp; Screenshots
                  <ArrowRight size={12} weight="bold" />
                </Link>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-zinc-200 transition-all hover:border-accent/40 hover:text-accent"
                >
                  Request a Quote
                </a>
              </div>
            </div>
          </div>

          <motion.div
            className="absolute inset-x-0 bottom-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(16,185,129,0.25) 35%, rgba(16,185,129,0.5) 50%, rgba(16,185,129,0.25) 65%, transparent 100%)",
            }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, delay: 0.2 }}
          />
        </section>

        {/* ── SECTION 1: CLIENT SOFTWARE & WEB SERVICES ── */}
        <section
          id="engineering-capabilities"
          className="relative z-10 scroll-mt-24 py-16 sm:py-24 px-4 sm:px-6 md:px-12 border-b border-white/5 overflow-hidden w-full"
        >
          <div className="mx-auto max-w-[1400px]">
            <div className="mb-12 sm:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent mb-3">
                  Client Development
                </p>
                <h2 className="font-sans text-3xl sm:text-5xl font-black text-foreground">
                  Web, Mobile &amp; <span className="text-accent">AI Services.</span>
                </h2>
                <p className="mt-4 max-w-2xl text-base text-zinc-400 md:text-lg">
                  Every build includes responsive design, clean code, deployment setup, and clear handover. Contact us for a tailored scope and timeline.
                </p>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs text-zinc-300 uppercase tracking-widest bg-white/5 border border-white/10 px-4 sm:px-5 py-2.5 rounded self-start md:self-end">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Bengaluru &amp; Remote Clients
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 w-full">
              {CLIENT_SERVICES.map((service) => (
                <TiltCard key={service.number} className="p-6 sm:p-8 md:p-10">
                  <div className="flex h-full flex-col pointer-events-none" style={{ transform: "translateZ(30px)" }}>
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-accent">
                      <service.icon size={32} weight="duotone" className={service.color} />
                    </div>

                    <div className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-accent/80">
                      {service.number} · {service.label}
                    </div>
                    <h3 className="mb-3 text-2xl font-bold text-foreground">{service.title}</h3>
                    <p className="mb-6 text-sm leading-relaxed text-zinc-400 md:text-base">
                      {service.description}
                    </p>

                    <div className="mb-5 space-y-2 border-t border-white/5 pt-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-300">
                        What&apos;s Included
                      </p>
                      <ul className="space-y-1.5">
                        {service.included.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300">
                            <CheckCircle size={15} className="text-accent shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-white/5 pt-4 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      <span>{service.support}</span>
                    </div>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* ── SEPARATE LINK FOR TRAINING & STUDENT INTERNSHIPS ── */}
        <section className="relative z-10 py-14 px-4 sm:px-6 md:px-12 border-b border-white/5 bg-slate-900/20">
          <div className="mx-auto max-w-[1400px]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-2xl border border-purple-500/25 bg-slate-950/60 p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-400">
                  <Student size={26} weight="duotone" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-purple-400">
                    Educational Services · NextSkills
                  </p>
                  <h2 className="mt-1 font-sans text-xl sm:text-2xl font-bold text-foreground">
                    Looking for Technical Courses or Final-Year College Internships?
                  </h2>
                  <p className="mt-1 text-sm text-zinc-400">
                    Explore our Educational Services—hands-on courses, lab projects, and final-year college mentorship on the NextSkills page.
                  </p>
                </div>
              </div>
              <Link
                href="/training"
                className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-purple-500/40 bg-purple-500/15 px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-purple-200 transition-all hover:bg-purple-500 hover:text-black"
              >
                Educational Services
                <ArrowRight size={15} weight="bold" className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
