"use client";

import Link from "next/link";
import { Quotes, ArrowRight } from "@phosphor-icons/react";
import { TiltCard } from "@/components/ui/TiltCard";
import { PORTFOLIO_PROJECTS } from "@/lib/site";

export function ClientReviews() {
  const reviewedProjects = PORTFOLIO_PROJECTS.filter((p) => p.review);

  if (reviewedProjects.length === 0) return null;

  return (
    <section id="reviews" className="relative z-10 scroll-mt-24 py-16 sm:py-20 px-4 sm:px-6 md:px-12 border-b border-white/5 overflow-hidden">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 sm:mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent mb-2">
              Client Feedback
            </p>
            <h2 className="font-sans text-3xl sm:text-5xl font-black text-foreground tracking-tight">
              What Clients <span className="text-accent">Say.</span>
            </h2>
          </div>
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-accent hover:underline"
          >
            View Case Studies
            <ArrowRight size={14} weight="bold" className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {reviewedProjects.map((project, i) => (
            <TiltCard key={project.id} delay={i * 0.1} className="p-6 sm:p-8">
              <div className="flex h-full flex-col justify-between pointer-events-none" style={{ transform: "translateZ(20px)" }}>
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="rounded-full border border-accent/25 bg-accent/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-accent">
                      {project.title}
                    </span>
                    <Quotes size={26} weight="duotone" className="text-accent/60" />
                  </div>

                  <blockquote className="text-base sm:text-lg leading-relaxed text-zinc-200">
                    &ldquo;{project.review!.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 pointer-events-auto">
                  <div>
                    <p className="font-sans text-sm font-bold text-foreground">{project.review!.author}</p>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      {project.review!.role}
                    </p>
                  </div>
                  <Link
                    href={`/work#${project.id}`}
                    className="font-mono text-[10px] uppercase tracking-wider text-accent hover:underline"
                  >
                    See Project &rarr;
                  </Link>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
