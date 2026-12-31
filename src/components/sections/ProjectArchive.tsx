"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowSquareOut, X, ArrowLeft, ArrowRight, GlobeSimple, Quotes } from "@phosphor-icons/react";
import { PORTFOLIO_PROJECTS, type PortfolioProject } from "@/lib/site";

/* ── Lightbox ─────────────────────────────────────────────────── */
function Lightbox({
  project,
  startIndex,
  onClose,
}: {
  project: PortfolioProject;
  startIndex: number;
  onClose: () => void;
}) {
  const [idx, setIdx] = useState(startIndex);
  const total = project.screenshots.length;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") setIdx((i) => (i - 1 + total) % total);
      if (e.key === "ArrowRight") setIdx((i) => (i + 1) % total);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, total]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} screenshots`}
      className="fixed inset-0 z-[9998] flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      style={{ background: "rgba(2,6,23,0.97)", backdropFilter: "blur(24px)" }}
    >
      <button
        onClick={onClose}
        aria-label="Close lightbox"
        className="absolute top-5 right-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-accent/30 bg-accent/8 text-accent transition hover:bg-accent hover:text-black cursor-pointer"
      >
        <X size={18} />
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          setIdx((i) => (i - 1 + total) % total);
        }}
        aria-label="Previous screenshot"
        className="absolute left-2 md:left-8 z-10 flex h-9 w-9 md:h-12 md:w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-accent/50 hover:text-accent cursor-pointer"
      >
        <ArrowLeft size={18} />
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          setIdx((i) => (i + 1) % total);
        }}
        aria-label="Next screenshot"
        className="absolute right-2 md:right-8 z-10 flex h-9 w-9 md:h-12 md:w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-accent/50 hover:text-accent cursor-pointer"
      >
        <ArrowRight size={18} />
      </button>

      <div className="w-full max-w-5xl px-12 md:px-20" onClick={(e) => e.stopPropagation()}>
        <AnimatePresence mode="wait">
          <motion.img
            key={idx}
            src={project.screenshots[idx]}
            alt={`${project.title} screenshot ${idx + 1} of ${total}`}
            initial={{ opacity: 0, scale: 0.93 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.93 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="w-full rounded-2xl object-contain"
            style={{
              maxHeight: "80vh",
              border: "1px solid rgba(16,185,129,0.35)",
              boxShadow:
                "0 0 0 1px rgba(16,185,129,0.08), 0 0 60px rgba(16,185,129,0.08), 0 40px 80px rgba(0,0,0,0.9)",
            }}
          />
        </AnimatePresence>
        <div className="mt-5 flex items-center justify-center gap-2">
          {project.screenshots.map((_, i) => (
            <button
              key={i}
              aria-label={`View screenshot ${i + 1}`}
              onClick={(e) => {
                e.stopPropagation();
                setIdx(i);
              }}
              className="rounded-full transition-all duration-300 cursor-pointer"
              style={{
                height: "6px",
                width: i === idx ? "28px" : "6px",
                background: i === idx ? "var(--accent)" : "rgba(255,255,255,0.15)",
              }}
            />
          ))}
        </div>
      </div>

      <div className="absolute top-5 left-6">
        <span className="block font-mono text-[9px] uppercase tracking-[0.4em] text-accent">
          {project.category}
        </span>
        <span className="block text-sm font-bold text-white">{project.title}</span>
      </div>
      <div className="absolute bottom-6 right-6 font-mono text-[10px] tabular-nums text-zinc-500">
        {String(idx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </div>
    </motion.div>
  );
}

/* ── Project Entry ────────────────────────────────────────────── */
function ProjectEntry({ project, index }: { project: PortfolioProject; index: number }) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [activeShot, setActiveShot] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const isEven = index % 2 === 0;

  /* Auto-rotate every 2.5s; pauses on hover or when lightbox is open */
  useEffect(() => {
    if (isPaused || lightboxIdx !== null) return;
    const timer = setInterval(() => {
      setActiveShot((prev) => (prev + 1) % project.screenshots.length);
    }, 2500);
    return () => clearInterval(timer);
  }, [isPaused, lightboxIdx, project.screenshots.length]);

  return (
    <>
      <AnimatePresence>
        {lightboxIdx !== null && (
          <Lightbox
            project={project}
            startIndex={lightboxIdx}
            onClose={() => setLightboxIdx(null)}
          />
        )}
      </AnimatePresence>

      <motion.article
        id={project.id}
        initial={index === 0 ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
        className={`relative scroll-mt-24 overflow-hidden w-full ${
          index === 0 ? "pt-8 pb-16 md:pt-12 md:pb-24" : "py-16 md:py-24"
        }`}
      >
        {/* Top divider */}
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(16,185,129,0.18) 30%, rgba(16,185,129,0.18) 70%, transparent)",
          }}
        />

        {/* Watermark index */}
        <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 select-none font-sans text-[5rem] sm:text-[8rem] md:text-[14rem] font-black leading-none tracking-tighter text-white opacity-[0.025]">
          {project.index}
        </div>

        <div className="relative grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* ─── IMAGE COLUMN (Screenshots first in DOM & mobile order) ─── */}
          <div className={`md:col-span-7 ${!isEven ? "md:order-2" : ""}`}>
            <div
              className="group relative cursor-zoom-in overflow-hidden rounded-2xl"
              onClick={() => setLightboxIdx(activeShot)}
              onMouseEnter={(e) => {
                setIsPaused(true);
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(16,185,129,0.65)";
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  "0 0 30px rgba(16,185,129,0.12), 0 32px 64px -24px rgba(0,0,0,0.9)";
              }}
              onMouseLeave={(e) => {
                setIsPaused(false);
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(16,185,129,0.3)";
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  "0 32px 64px -24px rgba(0,0,0,0.8)";
              }}
              style={{
                border: "1px solid rgba(16,185,129,0.3)",
                background: "rgba(4,8,28,0.95)",
                boxShadow: "0 32px 64px -24px rgba(0,0,0,0.8)",
                transition: "box-shadow 0.4s ease, border-color 0.4s ease",
              }}
            >
              {/* Live / Local Preview & Screenshot Counter Badges */}
              <div
                className={`absolute top-3 left-3 z-10 flex items-center gap-1.5 rounded-full border bg-black/70 px-2.5 py-1 backdrop-blur-md ${
                  project.local ? "border-white/15" : "border-accent/40"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    project.local ? "bg-zinc-400" : "bg-accent"
                  }`}
                />
                <span
                  className={`font-mono text-[9px] uppercase tracking-[0.2em] ${
                    project.local ? "text-zinc-300" : "text-accent"
                  }`}
                >
                  {project.local ? "Local Preview" : "Live Site"}
                </span>
              </div>
              <div className="absolute top-3 right-3 z-10 rounded-full border border-white/10 bg-black/70 px-2.5 py-1 backdrop-blur-md">
                <span className="font-mono text-[9px] tabular-nums uppercase tracking-[0.15em] text-zinc-300">
                  {String(activeShot + 1).padStart(2, "0")} / {String(project.screenshots.length).padStart(2, "0")}
                </span>
              </div>

              {/* Fixed-height image — object-contain so full screenshot is always visible */}
              <div className="relative flex h-[280px] w-full items-center justify-center sm:h-[360px] md:h-[420px]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeShot}
                    src={project.screenshots[activeShot]}
                    alt={`${project.title} screenshot ${activeShot + 1}`}
                    loading={index === 0 && activeShot === 0 ? "eager" : "lazy"}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                    className="max-h-full max-w-full object-contain"
                    style={{ padding: "12px" }}
                  />
                </AnimatePresence>
              </div>

              {/* Auto-progress bar */}
              <div className="relative h-[2px] w-full overflow-hidden bg-white/5">
                <motion.div
                  key={`bar-${activeShot}-${isPaused}`}
                  className="absolute left-0 top-0 h-full bg-accent"
                  initial={{ width: "0%" }}
                  animate={{ width: isPaused ? "0%" : "100%" }}
                  transition={{ duration: 2.5, ease: "linear" }}
                />
              </div>

              {/* Hover: expand hint */}
              <div
                className="absolute inset-x-0 bottom-[2px] flex items-center justify-between px-4 py-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background: "linear-gradient(to top, rgba(2,6,23,0.92) 0%, transparent 100%)",
                }}
              >
                <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-accent">
                  Click to expand
                </span>
              </div>
            </div>

            {/* Thumbnail strip */}
            <div className="mt-3 flex gap-2">
              {project.screenshots.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setActiveShot(i)}
                  aria-label={`Select ${project.title} screenshot ${i + 1}`}
                  className="relative flex-1 overflow-hidden rounded-lg transition-all duration-200 cursor-pointer"
                  style={{
                    border:
                      i === activeShot
                        ? "1px solid rgba(16,185,129,0.7)"
                        : "1px solid rgba(255,255,255,0.07)",
                    opacity: i === activeShot ? 1 : 0.45,
                    boxShadow:
                      i === activeShot ? "0 0 12px rgba(16,185,129,0.2)" : "none",
                    transition: "all 0.2s ease",
                    background: "rgba(4,8,28,0.9)",
                  }}
                  onMouseEnter={(e) => {
                    if (i !== activeShot) {
                      (e.currentTarget as HTMLButtonElement).style.opacity = "0.72";
                      (e.currentTarget as HTMLButtonElement).style.borderColor =
                        "rgba(16,185,129,0.35)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (i !== activeShot) {
                      (e.currentTarget as HTMLButtonElement).style.opacity = "0.45";
                      (e.currentTarget as HTMLButtonElement).style.borderColor =
                        "rgba(255,255,255,0.07)";
                    }
                  }}
                >
                  <div className="flex h-10 sm:h-12 md:h-16 w-full items-center justify-center p-1">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={src}
                      alt={`${project.title} preview thumbnail ${i + 1}`}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  {i === activeShot && (
                    <div className="absolute inset-x-0 bottom-0 h-0.5 bg-accent shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* ─── INFO & CASE STUDY COLUMN ─── */}
          <div
            className={`flex flex-col justify-center md:col-span-5 ${
              !isEven ? "md:order-1 md:pr-8" : "md:pl-8"
            }`}
          >
            {/* Eyebrow */}
            <div className="mb-3 flex items-center gap-2.5 sm:gap-3 flex-wrap">
              <div className="h-px w-6 sm:w-8 bg-accent/50 shrink-0" />
              <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-accent break-words">
                {project.category} · {project.index}
              </span>
            </div>

            {/* Title */}
            <h3 className="mb-4 font-sans text-3xl sm:text-4xl lg:text-5xl font-black leading-[0.95] tracking-tighter text-foreground break-words">
              {project.title}
            </h3>

            {/* Case Study Breakdown: Problem / What We Built / Outcome */}
            <div className="mb-6 space-y-3 rounded-xl border border-white/10 bg-slate-950/50 p-4 text-xs sm:text-sm">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                  Client Need:{" "}
                </span>
                <span className="text-zinc-300">{project.problem}</span>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                  What We Built:{" "}
                </span>
                <span className="text-zinc-300">{project.solution}</span>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                  Result:{" "}
                </span>
                <span className="text-zinc-300">{project.outcome}</span>
              </div>
            </div>

            {/* Client Review Quote (when provided) */}
            {project.review && (
              <blockquote className="mb-6 rounded-xl border border-accent/25 bg-accent/5 p-4">
                <div className="mb-2 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-accent">
                  <Quotes size={14} weight="fill" />
                  Client Review
                </div>
                <p className="text-xs sm:text-sm italic leading-relaxed text-zinc-200">
                  &ldquo;{project.review.quote}&rdquo;
                </p>
                <footer className="mt-2 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                  — {project.review.author}, {project.review.role}
                </footer>
              </blockquote>
            )}

            {/* CTA or Local Status */}
            {project.local ? (
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                Locally Hosted · Private Build
              </div>
            ) : (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-fit items-center gap-2.5 rounded-full border border-accent/30 bg-accent/8 px-4 sm:px-5 py-2 sm:py-2.5 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.3em] text-accent transition-all duration-200 hover:border-accent hover:bg-accent hover:text-black"
              >
                <GlobeSimple size={13} weight="bold" />
                Visit Live Site
                <ArrowSquareOut
                  size={13}
                  weight="bold"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </>
  );
}

/* ── Section export ───────────────────────────────────────────── */
export function ProjectArchive() {
  return (
    <section id="archive" className="relative z-10 px-4 sm:px-6 md:px-12 overflow-hidden w-full">
      <div className="mx-auto max-w-[1400px]">
        {/* Section header + Quick project jump bar */}
        <div className="pb-4 pt-8 sm:pt-10">
          <div className="mb-4">
            <div
              className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.2em] sm:tracking-[0.35em] text-accent max-w-full flex-wrap"
              style={{
                border: "1px solid rgba(16,185,129,0.3)",
                background: "rgba(16,185,129,0.06)",
              }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Client Work · Live Screenshots
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <h2 className="font-sans text-3xl sm:text-5xl md:text-6xl font-black leading-[0.95] tracking-tighter text-foreground">
                Project <span className="text-accent">Screenshots.</span>
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 md:text-base">
                Browse live screenshots, project case studies, and client reviews for our shipped websites. Click any image to expand.
              </p>
            </div>

            {/* Quick project jump links */}
            <nav aria-label="Jump to project screenshots" className="flex flex-wrap gap-2">
              {PORTFOLIO_PROJECTS.map((p) => (
                <a
                  key={p.id}
                  href={`#${p.id}`}
                  className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-300 transition-all hover:border-accent/50 hover:bg-accent/10 hover:text-accent"
                >
                  {p.index} · {p.title}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Entries */}
        <div>
          {PORTFOLIO_PROJECTS.map((project, i) => (
            <ProjectEntry key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Footer line */}
        <motion.div
          className="mb-8 h-px w-full"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(16,185,129,0.25) 50%, transparent)",
          }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      </div>
    </section>
  );
}
