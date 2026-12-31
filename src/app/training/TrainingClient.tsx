"use client";

import Link from "next/link";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/sections/Footer";
import { motion } from "framer-motion";
import { TiltCard } from "@/components/ui/TiltCard";
import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import {
  Cpu,
  Code,
  HardDrives,
  Graph,
  ShieldCheck,
  TerminalWindow,
  Certificate,
  Student,
  ArrowUpRight,
  ArrowRight,
  Database,
  Briefcase,
  Bug,
} from "@phosphor-icons/react";

const COURSES = [
  {
    title: "Python Engineering & Scripting",
    description:
      "Master Python logic, object-oriented programming, data structures, scripting automation, and custom API integrations.",
    icon: Code,
    color: "text-accent",
    tag: "Python / OOP",
  },
  {
    title: "Cloud Architectures",
    description:
      "Build fault-tolerant infrastructure on AWS & Azure. Practice VPC networking, virtual machines, and cloud storage.",
    icon: HardDrives,
    color: "text-brand-accent",
    tag: "AWS / Azure",
  },
  {
    title: "DevOps & Infrastructure",
    description:
      "Learn infrastructure as code, containerization with Docker, CI/CD automation pipelines, Git collaboration, and deployments.",
    icon: TerminalWindow,
    color: "text-accent",
    tag: "CI/CD / Docker",
  },
  {
    title: "Database Administration",
    description:
      "Design efficient schemas, write optimized SQL queries, manage users, set backup protocols, and administer PostgreSQL & MySQL servers.",
    icon: Database,
    color: "text-emerald-400",
    tag: "SQL / DBA",
  },
  {
    title: "Data Analytics",
    description:
      "Extract actionable business insights. Perform data cleaning and visualizations using Python, SQL, and analytics packages.",
    icon: Graph,
    color: "text-amber-400",
    tag: "Pandas / SQL",
  },
  {
    title: "Linux Engineering",
    description:
      "Work with CentOS & enterprise Linux systems. Navigate the CLI, automate operations with Bash scripting, and secure Linux servers.",
    icon: Cpu,
    color: "text-brand-accent",
    tag: "CentOS / Shell",
  },
  {
    title: "Cybersecurity & SOC Operations",
    description:
      "Deploy SIEM tools (Splunk, Wazuh) on AWS, run simulated threat responses, web app penetration testing, and vulnerability assessments.",
    icon: ShieldCheck,
    color: "text-red-400",
    tag: "SIEM / Pentesting",
  },
];

const PRACTICAL_LABS = [
  {
    title: "SOC & Security Operations",
    subtitle: "Real-time Threat Detection with AWS & Splunk",
    stack: ["AWS EC2", "Splunk SIEM", "Linux", "Bash", "SPL"],
    achievements: [
      "Architect and deploy a cloud-based SOC environment on AWS EC2.",
      "Simulate SSH brute-force attacks and detect attack events using custom SPL.",
      "Implement real-time alerting rules for brute-force threshold detection.",
      "Design Splunk dashboards for visualizing attack trends and failure timelines.",
    ],
    icon: ShieldCheck,
  },
  {
    title: "End-to-End SIEM Deployment",
    subtitle: "MITRE ATT&CK Detection with Wazuh",
    stack: ["Wazuh SIEM", "AWS EC2", "Kali Linux", "Hydra", "MITRE ATT&CK"],
    achievements: [
      "Deploy a Wazuh SIEM instance on AWS and integrate monitored endpoints.",
      "Simulate adversarial techniques using Kali Linux and Hydra.",
      "Map detected attack activity to MITRE ATT&CK techniques (T1110, T1046).",
      "Build live dashboards for visualizing attack sources and event frequency.",
    ],
    icon: TerminalWindow,
  },
  {
    title: "Vulnerability Assessment",
    subtitle: "Web App Pentesting & OWASP Exploitation",
    stack: ["DVWA", "Burp Suite", "Kali Linux", "SQLi", "XSS"],
    achievements: [
      "Conduct structured web penetration tests covering OWASP Top 10 categories.",
      "Test SQL Injection and XSS vulnerabilities in controlled lab environments.",
      "Use Burp Suite to intercept and inspect HTTP request parameters.",
      "Produce structured vulnerability reports with CVSS severity and remediation notes.",
    ],
    icon: Bug,
  },
];

export function TrainingClient() {
  return (
    <>
      <Navbar />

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
                "linear-gradient(rgba(168,85,247,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.03) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />

          <div className="relative z-10 mx-auto w-full max-w-[1400px]">
            <nav aria-label="Breadcrumb" className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-400">
              <Link href="/" className="hover:text-accent transition-colors">
                Home
              </Link>
              <span className="mx-2 text-zinc-600">/</span>
              <span className="text-zinc-400">Services</span>
              <span className="mx-2 text-zinc-600">/</span>
              <span className="text-purple-400">Educational Services</span>
            </nav>

            <div className="mb-5 flex items-center gap-3">
              <EyebrowBadge>NextSkills · Educational Services</EyebrowBadge>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div>
                <motion.h1
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.07 }}
                  className="font-sans text-[clamp(2.4rem,8vw,5.25rem)] font-black leading-[0.88] tracking-tighter text-foreground"
                >
                  Educational{" "}
                  <span className="text-purple-400">Services.</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.14 }}
                  className="mt-4 max-w-[54ch] text-sm leading-relaxed text-zinc-400 md:text-base"
                >
                  NextSkills technical courses, hands-on security &amp; cloud labs, guided internships, and final-year college project mentorship powered by PixelCult.
                </motion.p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="#training-certification"
                  className="rounded-full border border-white/10 bg-white/5 px-3.5 py-2 font-mono text-[10px] uppercase tracking-wider text-zinc-300 transition-all hover:border-purple-400/50 hover:text-purple-300"
                >
                  01. Technical Courses
                </a>
                <a
                  href="#practical-labs"
                  className="rounded-full border border-white/10 bg-white/5 px-3.5 py-2 font-mono text-[10px] uppercase tracking-wider text-zinc-300 transition-all hover:border-purple-400/50 hover:text-purple-300"
                >
                  02. Practical Labs
                </a>
                <a
                  href="#college-internships"
                  className="rounded-full border border-white/10 bg-white/5 px-3.5 py-2 font-mono text-[10px] uppercase tracking-wider text-zinc-300 transition-all hover:border-accent/40 hover:text-accent"
                >
                  03. Internships
                </a>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-2 font-mono text-[10px] uppercase tracking-wider text-accent transition-all hover:bg-accent hover:text-black"
                >
                  Technical Services
                  <ArrowRight size={12} weight="bold" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION 1: TECHNICAL TRAINING & COURSES ── */}
        <section
          id="training-certification"
          className="relative z-10 scroll-mt-24 py-16 sm:py-24 px-4 sm:px-6 md:px-12 bg-slate-900/20 border-y border-white/5 overflow-hidden w-full"
        >
          <div className="mx-auto max-w-[1400px]">
            <div className="mb-12 sm:mb-16 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-purple-400 mb-3">
                NextSkills Powered by PixelCult · Courses
              </p>
              <h2 className="font-sans text-3xl sm:text-5xl font-black text-foreground">
                Technical Training <span className="text-purple-400">&amp; Courses.</span>
              </h2>
              <p className="mt-4 mx-auto max-w-3xl text-sm sm:text-base text-zinc-300 md:text-lg">
                <span className="font-semibold text-white">NextSkills</span>, powered by PixelCult. Practical programs focused on real deployment skills, hands-on labs, and portfolio projects.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full">
              {COURSES.map((course, i) => (
                <TiltCard key={i} className="p-6 sm:p-8">
                  <div className="pointer-events-none" style={{ transform: "translateZ(30px)" }}>
                    <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-white/5 border border-white/10 ${course.color}`}>
                      <course.icon size={32} weight="duotone" />
                    </div>

                    <div className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
                      Track 0{i + 1}
                    </div>
                    <h3 className="mb-4 text-xl font-bold text-foreground">{course.title}</h3>
                    <p className="mb-8 text-sm leading-relaxed text-zinc-400 md:text-base">{course.description}</p>

                    <div className="flex flex-wrap gap-2 mt-auto">
                      <span className="rounded bg-black/40 px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-zinc-400 border border-white/5">
                        {course.tag}
                      </span>
                    </div>
                  </div>
                </TiltCard>
              ))}

              {/* Featured NextSkills Completion Certificate spotlight */}
              <TiltCard className="p-6 sm:p-8 border border-purple-500/30 bg-gradient-to-br from-slate-950 via-[#0d051a] to-emerald-950/20 md:col-span-2 lg:col-span-2">
                <div className="pointer-events-none h-full flex flex-col justify-between" style={{ transform: "translateZ(30px)" }}>
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-400">
                        <Certificate size={32} weight="duotone" />
                      </div>
                      <div className="w-fit rounded-xl border border-purple-500/30 bg-black/50 p-2 sm:p-3 backdrop-blur-md">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src="/nextskills.png"
                          alt="NextSkills Logo"
                          className="h-10 sm:h-12 w-auto object-contain filter drop-shadow-[0_0_20px_rgba(168,85,247,0.4)]"
                        />
                      </div>
                    </div>

                    <div className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-purple-400">
                      Course Completion
                    </div>
                    <h3 className="mb-2 text-2xl font-black text-foreground">NextSkills Completion Certificate</h3>
                    <p className="mb-4 font-mono text-xs uppercase tracking-widest text-brand-accent">
                      Issued by NextSkills, Powered by PixelCult
                    </p>
                    <p className="mb-8 text-sm leading-relaxed text-zinc-300 md:text-base">
                      Upon completing a course track, lab modules, and practical assignments, students receive a completion certificate from{" "}
                      <span className="font-semibold text-white">NextSkills, powered by PixelCult</span>, along with GitHub-ready practical project work to show employers.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5 sm:gap-3">
                    {["NextSkills Powered by PixelCult", "Hands-on Lab Modules", "Portfolio Project Code", "1-on-1 Mentor Feedback"].map((feat) => (
                      <span
                        key={feat}
                        className="rounded-full bg-purple-500/10 border border-purple-500/30 px-3 py-1.5 font-mono text-[10px] sm:text-xs text-purple-300"
                      >
                        ✓ {feat}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>
        </section>

        {/* ── SECTION 2: PROJECT-BASED PRACTICAL LABS ── */}
        <section
          id="practical-labs"
          className="relative z-10 scroll-mt-24 py-16 sm:py-24 px-4 sm:px-6 md:px-12 border-b border-white/5 overflow-hidden w-full"
        >
          <div className="mx-auto max-w-[1400px]">
            <div className="mb-12">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-purple-400 mb-3">
                Hands-On Security &amp; Cloud Labs
              </p>
              <h2 className="font-sans text-3xl sm:text-4xl font-black text-foreground">
                Project-Based <span className="text-accent">Practical Training.</span>
              </h2>
              <p className="mt-2 text-zinc-400">
                Guided lab projects where students configure real tools, test threats, and document findings.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              {PRACTICAL_LABS.map((project, i) => (
                <div
                  key={i}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950/50 p-8 transition-all hover:border-purple-500/30"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 group-hover:bg-purple-500 group-hover:text-black transition-all duration-300">
                    <project.icon size={24} weight="duotone" />
                  </div>

                  <h3 className="text-xl font-bold text-foreground">{project.title}</h3>
                  <p className="mb-4 text-xs font-medium text-purple-400/80">{project.subtitle}</p>

                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-white/5 px-2 py-1 font-mono text-[9px] text-zinc-400 border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <ul className="space-y-3">
                    {project.achievements.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-xs leading-relaxed text-zinc-400">
                        <div className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-purple-400/60" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SECTION 3: COLLEGE PROJECTS & INTERNSHIP ── */}
        <section
          id="college-internships"
          className="relative z-10 scroll-mt-24 py-16 sm:py-24 px-4 sm:px-6 md:px-12 border-b border-white/5 overflow-hidden w-full"
        >
          <div className="mx-auto max-w-[1400px]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-8">
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
                  For Engineering &amp; CS Students
                </p>
                <h2 className="font-sans text-4xl font-black text-foreground md:text-5xl">
                  College Projects &amp; <span className="text-accent">Internships.</span>
                </h2>

                <p className="text-zinc-300 text-base leading-relaxed md:text-lg">
                  Designed for final-year engineering and computer science students who need hands-on project guidance and practical software internship experience.
                </p>

                <div className="space-y-6">
                  <div className="flex gap-4 items-start p-5 rounded-xl bg-slate-950/40 border border-white/5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
                      <Student size={28} weight="duotone" />
                    </div>
                    <div>
                      <h3 className="font-sans font-bold text-foreground text-base md:text-lg">
                        Final Year Academic Project Mentorship
                      </h3>
                      <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                        Step-by-step guidance to design, build, test, and document your final-year project from scratch.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start p-5 rounded-xl bg-slate-950/40 border border-white/5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand-accent/15 text-brand-accent">
                      <Briefcase size={28} weight="duotone" />
                    </div>
                    <div>
                      <h3 className="font-sans font-bold text-foreground text-base md:text-lg">
                        Guided Internship Experience
                      </h3>
                      <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                        Work inside active Git repositories alongside PixelCult developers, build real features, and experience team workflows.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Completion Certificates Grid */}
              <div className="lg:col-span-6 space-y-6">
                <div className="border border-white/10 rounded-2xl bg-[#020617]/60 p-4 sm:p-6 md:p-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 h-48 w-48 bg-accent/5 rounded-full blur-[80px] pointer-events-none" />

                  <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-300 mb-6 flex items-center gap-2">
                    <Certificate className="text-accent" size={20} />
                    Certificates Issued by PixelCult
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="border border-white/5 rounded-xl bg-slate-950 p-4 sm:p-6 space-y-4">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/10 text-accent font-mono text-sm font-bold">
                        01
                      </div>
                      <h4 className="font-sans font-bold text-foreground text-sm uppercase tracking-wider">
                        Project Completion Certificate
                      </h4>
                      <p className="text-xs md:text-sm text-zinc-400 leading-relaxed">
                        Documents the architecture, database schema, tech stack, and completed software project you built with us.
                      </p>
                      <span className="inline-block font-mono text-[10px] bg-accent/5 border border-accent/20 text-accent px-2.5 py-1 rounded">
                        Issued by PixelCult
                      </span>
                    </div>

                    <div className="border border-white/5 rounded-xl bg-slate-950 p-4 sm:p-6 space-y-4">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-accent/10 text-brand-accent font-mono text-sm font-bold">
                        02
                      </div>
                      <h4 className="font-sans font-bold text-foreground text-sm uppercase tracking-wider">
                        Internship Experience Certificate
                      </h4>
                      <p className="text-xs md:text-sm text-zinc-400 leading-relaxed">
                        Documents your internship duration, engineering contributions, Git collaboration, and completed tasks.
                      </p>
                      <span className="inline-block font-mono text-[10px] bg-brand-accent/5 border border-brand-accent/20 text-brand-accent px-2.5 py-1 rounded">
                        Issued by PixelCult
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest text-center sm:text-left">
                      Bengaluru &amp; Remote Batches
                    </div>
                    <a
                      href="#contact"
                      className="group inline-flex items-center justify-center gap-2.5 rounded-lg bg-accent px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.15em] text-background transition-all hover:shadow-[0_0_25px_rgba(16,185,129,0.3)] shrink-0 w-full sm:w-auto"
                    >
                      Inquire About Program
                      <ArrowUpRight size={14} weight="bold" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
