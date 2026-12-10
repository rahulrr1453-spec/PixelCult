"use client";

import Link from "next/link";
import { Navbar } from "@/components/ui/Navbar";
import { ProjectArchive } from "@/components/sections/ProjectArchive";
import { Engineering } from "@/components/sections/Engineering";
import { UpcomingProject } from "@/components/sections/UpcomingProject";
import { Training } from "@/components/sections/Training";
import { Footer } from "@/components/sections/Footer";
import { motion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";

const WORK_SECTIONS = [
  { id: "archive", label: "01. Screenshots" },
  { id: "engineering", label: "02. What We Do" },
  { id: "campusiq", label: "03. Upcoming: CampusIQ" },
  { id: "nextskills", label: "04. NextSkills Training" },
];

export function WorkClient() {
  return (
    <>
      <Navbar />

      {/* Subtle dark layer — keeps particles visible but readable over them */}
      <div
        className="pointer-events-none fixed inset-0 z-[2]"
        style={{
          background:
            "radial-gradient(ellipse 120% 80% at 50% 20%, rgba(2,6,23,0.30) 0%, rgba(2,6,23,0.55) 60%, rgba(2,6,23,0.65) 100%)",
        }}
      />

      <main className="relative z-10 w-full">
        {/* ── Compact Page Hero so Screenshots appear immediately on top ── */}
        <section className="relative flex flex-col items-start justify-end px-4 sm:px-6 md:px-12 pb-10 pt-24 sm:pt-28 md:pb-12 md:pt-32 overflow-hidden">
          {/* Scanline grid texture */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(16,185,129,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.03) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />

          {/* Ambient glow */}
          <div
            className="pointer-events-none absolute left-0 top-1/3 h-[260px] w-[260px] sm:h-[400px] sm:w-[400px] -translate-y-1/2 rounded-full blur-[100px]"
            style={{ background: "rgba(16,185,129,0.06)" }}
          />

          <div className="relative z-10 mx-auto w-full max-w-[1400px]">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-400">
              <Link href="/" className="hover:text-accent transition-colors">
                Home
              </Link>
              <span className="mx-2 text-zinc-600">/</span>
              <span className="text-accent">Our Work</span>
            </nav>

            {/* Eyebrow badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-4 flex items-center gap-3"
            >
              <div
                className="flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.2em] sm:tracking-[0.4em] text-accent max-w-full flex-wrap"
                style={{ border: "1px solid rgba(16,185,129,0.3)", background: "rgba(16,185,129,0.06)" }}
              >
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent shadow-[0_0_8px_rgba(16,185,129,0.9)]" />
                PixelCult OS — Shipped Portfolio &amp; Screenshots
              </div>
            </motion.div>

            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div>
                <motion.h1
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                  className="font-sans text-[clamp(2.4rem,8vw,5.25rem)] font-black leading-[0.88] tracking-tighter text-foreground"
                >
                  Our{" "}
                  <span
                    className="text-accent"
                    style={{ textShadow: "0 0 60px rgba(16,185,129,0.25)" }}
                  >
                    Work.
                  </span>
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="mt-3 max-w-[56ch] text-sm leading-relaxed text-zinc-400 md:text-base"
                >
                  Inspect real screenshots of what we have built and deployed first—followed below by what we do, our upcoming CampusIQ platform, and NextSkills training.
                </motion.p>
              </div>

              {/* Quick in-page navigation pills */}
              <div className="flex flex-wrap items-center gap-2">
                {WORK_SECTIONS.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="rounded-full border border-white/10 bg-white/5 px-3.5 py-2 font-mono text-[10px] uppercase tracking-wider text-zinc-300 transition-all hover:border-accent/40 hover:bg-accent/10 hover:text-accent"
                  >
                    {sec.label}
                  </a>
                ))}
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-2 font-mono text-[10px] uppercase tracking-wider text-accent transition-all hover:bg-accent hover:text-black"
                >
                  Services
                  <ArrowRight size={12} weight="bold" />
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom scan line */}
          <motion.div
            className="absolute inset-x-0 bottom-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(16,185,129,0.25) 35%, rgba(16,185,129,0.5) 50%, rgba(16,185,129,0.25) 65%, transparent 100%)",
            }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.15 }}
          />
        </section>

        {/* 1. FIRST ON TOP: Project Screenshots & Live Deployments */}
        <div className="relative overflow-hidden w-full">
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "rgba(2,6,23,0.3)" }}
          />
          <div className="relative z-10">
            <ProjectArchive />
          </div>
        </div>

        {/* 2. BELOW SCREENSHOTS: What We Do (Core Engineering Capabilities) */}
        <div className="relative overflow-hidden w-full">
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "rgba(2,6,23,0.2)" }}
          />
          <div className="relative z-10">
            <Engineering />
          </div>
        </div>

        {/* 3. BELOW SCREENSHOTS: Upcoming Flagship Project (CampusIQ) */}
        <div className="relative overflow-hidden w-full">
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "rgba(2,6,23,0.2)" }}
          />
          <div className="relative z-10">
            <UpcomingProject />
          </div>
        </div>

        {/* 4. BELOW SCREENSHOTS: NextSkills Academy & Training */}
        <div className="relative overflow-hidden w-full">
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "rgba(2,6,23,0.2)" }}
          />
          <div className="relative z-10">
            <Training />
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
