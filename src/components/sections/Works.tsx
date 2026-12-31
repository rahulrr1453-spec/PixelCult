"use client";

import { Volleyball, Heartbeat, ArrowSquareOut, PaintBrush, ArrowRight, Trophy, Images, Quotes } from "@phosphor-icons/react";
import { TiltCard } from "@/components/ui/TiltCard";
import Link from "next/link";
import { PORTFOLIO_PROJECTS } from "@/lib/site";

const PROJECT_ICONS = {
  apex: Trophy,
  ysc: Volleyball,
  tyedits: PaintBrush,
  phc: Heartbeat,
} as const;

interface WorksProps {
  showViewMore?: boolean;
}

export function Works({ showViewMore = false }: WorksProps) {
  return (
    <section id="works" className="relative z-10 scroll-mt-24 py-16 sm:py-24 px-4 sm:px-6 md:px-12 bg-slate-900/20 border-y border-white/5 overflow-hidden">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-12 sm:mb-16">
          <h2 className="font-sans text-3xl sm:text-5xl lg:text-6xl font-black text-foreground text-left sm:text-right tracking-tight">
            Featured <span className="text-accent">Projects.</span>
          </h2>
          <p className="mt-3 sm:mt-4 max-w-2xl text-base sm:text-lg text-muted sm:ml-auto text-left sm:text-right">
            Websites and booking platforms built for sports academies, clinics, clubs, and creators.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-4 xl:gap-6 w-full">
          {PORTFOLIO_PROJECTS.map((project, i) => {
            const Icon = PROJECT_ICONS[project.id];
            return (
              <TiltCard key={project.id} delay={i * 0.1} className="p-4 sm:p-5">
                <div className="flex h-full flex-col pointer-events-none" style={{ transform: "translateZ(25px)" }}>
                  {/* Screenshot preview */}
                  <Link
                    href={`/work#${project.id}`}
                    aria-label={`View ${project.title} screenshots`}
                    className="group/shot relative mb-5 block aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#04081c] pointer-events-auto"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.screenshots[0]}
                      alt={`${project.title} preview screenshot`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover/shot:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full border border-accent/40 bg-black/75 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-accent backdrop-blur-md">
                      <Images size={11} />
                      {project.screenshots.length} Shots
                    </span>
                  </Link>

                  <div className="mb-4 flex items-center justify-between">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 ${project.color}`}>
                      <Icon size={22} weight="duotone" />
                    </div>
                    {!project.local && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${project.title} live website`}
                        className="text-zinc-400 transition-colors hover:text-accent pointer-events-auto"
                      >
                        <ArrowSquareOut size={20} />
                      </a>
                    )}
                  </div>

                  <h3 className="mb-1 text-lg xl:text-xl font-bold text-foreground break-words">{project.title}</h3>
                  <p className="mb-2.5 font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-brand-accent">{project.category}</p>
                  <p className="mb-4 flex-grow text-xs sm:text-sm leading-relaxed text-zinc-400">{project.shortDescription}</p>

                  {project.review && (
                    <div className="mb-4 rounded-lg border border-accent/20 bg-accent/5 px-3 py-2 text-[11px] text-zinc-300">
                      <span className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-accent mr-1.5">
                        <Quotes size={11} weight="fill" />
                        {project.review.author}:
                      </span>
                      <span className="italic">&ldquo;{project.review.quote.slice(0, 72)}...&rdquo;</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2 border-t border-white/5 pt-3 pointer-events-auto">
                    <Link
                      href={`/work#${project.id}`}
                      className="font-mono text-[10px] uppercase tracking-wider text-zinc-300 hover:text-accent transition-colors"
                    >
                      Screenshots &rarr;
                    </Link>
                    {project.local ? (
                      <span className="font-mono text-[10px] italic text-zinc-400">Local Preview</span>
                    ) : (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[10px] uppercase tracking-wider text-accent hover:underline"
                      >
                        Live Site
                      </a>
                    )}
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>

        {showViewMore && (
          <div className="mt-12 flex justify-center">
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 rounded-xl border border-accent/20 bg-accent/5 px-8 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-accent backdrop-blur-md transition-all duration-300 hover:bg-accent hover:text-black pointer-events-auto"
            >
              View All Work &amp; Screenshots
              <ArrowRight size={16} weight="bold" className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
