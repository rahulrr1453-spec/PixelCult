"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, CaretDown, Desktop, GraduationCap } from "@phosphor-icons/react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isServicesActive = pathname === "/services" || pathname === "/training";
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const sectionHref = (section: string) =>
    isHome ? `#${section}` : `/#${section}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Close desktop dropdown when clicking outside or pressing Escape
  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServicesOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const handleLogoClick = (e: React.MouseEvent) => {
    if (isHome) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[300] w-full max-w-[100vw] transition-[background-color,backdrop-filter,border-color] duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-black/80 backdrop-blur-2xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 sm:px-6 md:px-12 py-3.5 sm:py-4">
          {/* Logo — scrolls to top on home, navigates to / on other pages */}
          <Link
            href="/"
            onClick={handleLogoClick}
            className="group flex items-center gap-2.5 sm:gap-4 transition-transform hover:scale-[1.01] shrink-0"
            aria-label="PixelCult Home"
          >
            <img
              src="/bglogo.png"
              alt="PixelCult Icon"
              className="h-7 w-auto sm:h-8 object-contain drop-shadow-[0_0_8px_rgba(52,211,153,0.4)]"
            />
            <img
              src="/bgtext.png"
              alt="PixelCult"
              className="h-3.5 w-16 sm:h-4 sm:w-20 object-contain brightness-125"
            />
          </Link>

          <div className="flex items-center gap-2.5 sm:gap-3 lg:gap-6 shrink-0">
            <nav aria-label="Main Navigation" className="hidden items-center gap-6 xl:gap-8 lg:flex">
              <Link
                href="/"
                className={`font-sans text-[11px] font-black uppercase tracking-[0.2em] transition-all hover:text-accent hover:tracking-[0.25em] ${
                  pathname === "/" ? "text-accent" : "text-zinc-300"
                }`}
              >
                Home
              </Link>
              <a
                href={sectionHref("engineering")}
                className="font-sans text-[11px] font-black uppercase tracking-[0.2em] text-zinc-300 transition-all hover:text-accent hover:tracking-[0.25em]"
              >
                Engineering
              </a>
              <Link
                href="/work"
                className={`font-sans text-[11px] font-black uppercase tracking-[0.2em] transition-all hover:text-accent hover:tracking-[0.25em] ${
                  pathname === "/work" ? "text-accent" : "text-zinc-300"
                }`}
              >
                Our Work
              </Link>

              {/* Services Dropdown: Technical Services & Educational Services */}
              <div
                ref={dropdownRef}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setServicesOpen((prev) => !prev)}
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  className={`inline-flex items-center gap-1.5 font-sans text-[11px] font-black uppercase tracking-[0.2em] transition-all hover:text-accent cursor-pointer py-1 ${
                    isServicesActive ? "text-accent" : "text-zinc-300"
                  }`}
                >
                  Services
                  <CaretDown
                    size={12}
                    weight="bold"
                    className={`transition-transform duration-200 ${servicesOpen ? "rotate-180 text-accent" : ""}`}
                  />
                </button>

                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.16 }}
                      className="absolute right-0 top-full pt-2 w-72 z-[320]"
                    >
                      <div className="rounded-2xl border border-white/10 bg-[#050b1d]/95 p-2 shadow-2xl backdrop-blur-2xl">
                        <Link
                          href="/services"
                          onClick={() => setServicesOpen(false)}
                          className={`flex items-start gap-3 rounded-xl p-3 transition-colors ${
                            pathname === "/services"
                              ? "bg-accent/15 text-accent"
                              : "hover:bg-white/5 text-foreground"
                          }`}
                        >
                          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent">
                            <Desktop size={18} weight="duotone" />
                          </div>
                          <div>
                            <div className="font-sans text-xs font-bold uppercase tracking-wider">
                              Technical Services
                            </div>
                            <p className="mt-0.5 text-[11px] leading-snug text-zinc-400">
                              Websites, app dev, AI &amp; web maintenance
                            </p>
                          </div>
                        </Link>

                        <Link
                          href="/training"
                          onClick={() => setServicesOpen(false)}
                          className={`mt-1 flex items-start gap-3 rounded-xl p-3 transition-colors ${
                            pathname === "/training"
                              ? "bg-purple-500/15 text-purple-300"
                              : "hover:bg-white/5 text-foreground"
                          }`}
                        >
                          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-purple-500/25 bg-purple-500/10 text-purple-400">
                            <GraduationCap size={18} weight="duotone" />
                          </div>
                          <div>
                            <div className="font-sans text-xs font-bold uppercase tracking-wider">
                              Educational Services
                            </div>
                            <p className="mt-0.5 text-[11px] leading-snug text-zinc-400">
                              Training courses, labs &amp; college internships
                            </p>
                          </div>
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>

            <a
              href="#contact"
              className="group hidden items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 sm:px-5 py-2 sm:py-2.5 font-sans text-[10px] font-black uppercase tracking-[0.2em] text-accent backdrop-blur-md transition-all duration-300 hover:bg-accent hover:text-black sm:inline-flex shrink-0"
            >
              Contact Us
              <ArrowUpRight size={14} weight="bold" />
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="relative z-[310] flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/10 text-foreground transition-all duration-200 hover:bg-white/15 active:scale-95 lg:hidden"
              aria-label="Toggle Menu"
              aria-expanded={isOpen}
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </motion.div>
                ) : (
                  <motion.div
                    key="open"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="3" y1="12" x2="21" y2="12" />
                      <line x1="3" y1="6" x2="21" y2="6" />
                      <line x1="3" y1="18" x2="21" y2="18" />
                    </svg>
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[290] flex flex-col bg-[#020617] lg:hidden overflow-y-auto"
            style={{ isolation: "isolate" }}
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col items-center justify-center flex-grow gap-5 px-6 pt-24 pb-8">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 }}
              >
                <Link
                  href="/"
                  onClick={() => setIsOpen(false)}
                  className={`font-sans text-3xl font-black uppercase tracking-tighter ${
                    pathname === "/" ? "text-accent" : "text-foreground"
                  } active:text-accent`}
                >
                  Home<span className="text-accent">.</span>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 }}
              >
                <a
                  href={sectionHref("engineering")}
                  onClick={() => setIsOpen(false)}
                  className="font-sans text-3xl font-black uppercase tracking-tighter text-foreground active:text-accent"
                >
                  Engineering<span className="text-accent">.</span>
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 }}
              >
                <Link
                  href="/work"
                  onClick={() => setIsOpen(false)}
                  className={`font-sans text-3xl font-black uppercase tracking-tighter ${
                    pathname === "/work" ? "text-accent" : "text-foreground"
                  } active:text-accent`}
                >
                  Our Work<span className="text-accent">.</span>
                </Link>
              </motion.div>

              {/* Services grouped sub-options on Mobile */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16 }}
                className="mt-2 flex flex-col items-center gap-3 w-full max-w-xs"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-400">
                  Services
                </span>
                <Link
                  href="/services"
                  onClick={() => setIsOpen(false)}
                  className={`w-full rounded-xl border px-4 py-3 text-center font-sans text-sm font-bold uppercase tracking-wider transition-colors ${
                    pathname === "/services"
                      ? "border-accent bg-accent/15 text-accent"
                      : "border-white/10 bg-white/5 text-foreground hover:border-accent/40"
                  }`}
                >
                  Technical Services
                  <span className="mt-0.5 block font-mono text-[10px] font-normal normal-case text-zinc-400">
                    Websites, App Dev &amp; Maintenance
                  </span>
                </Link>
                <Link
                  href="/training"
                  onClick={() => setIsOpen(false)}
                  className={`w-full rounded-xl border px-4 py-3 text-center font-sans text-sm font-bold uppercase tracking-wider transition-colors ${
                    pathname === "/training"
                      ? "border-purple-400 bg-purple-500/15 text-purple-300"
                      : "border-white/10 bg-white/5 text-foreground hover:border-purple-400/40"
                  }`}
                >
                  Educational Services
                  <span className="mt-0.5 block font-mono text-[10px] font-normal normal-case text-zinc-400">
                    Training Courses &amp; Internships
                  </span>
                </Link>
              </motion.div>

              <motion.a
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="mt-4 flex items-center gap-3 rounded-full bg-accent px-8 py-3.5 font-sans text-xs font-black uppercase tracking-[0.2em] text-black"
              >
                Start a Project
                <ArrowUpRight size={16} weight="bold" />
              </motion.a>
            </nav>

            <div className="p-8 sm:p-12 border-t border-white/5 flex justify-between items-center">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">PixelCult &copy; 2026</p>
              <div className="flex gap-3 items-center">
                <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">Bengaluru, India</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
