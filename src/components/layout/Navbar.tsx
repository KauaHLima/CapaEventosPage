"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Calendar, Menu, X } from "lucide-react";
import { CapaLogo } from "@/components/brand/CapaLogo";

interface NavItem {
  label: string;
  href: string;
  tag?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Próximas Provas", href: "#proximas-provas", tag: "2027" },
  { label: "Ranking", href: "#ranking" },
  { label: "Para Empresas", href: "#para-empresas" },
  { label: "Mídia", href: "#midia" },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
          {/* Brand Logo */}
          <Link
            href="#inicio"
            aria-label="Capa Eventos — Página inicial"
            className="inline-flex min-h-[44px] items-center pr-2 transition-opacity duration-150 hover:opacity-90"
          >
            <CapaLogo variant="horizontal" showSubtitle />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] px-3.5 text-sm font-semibold text-[#0F172A] transition-colors duration-150 hover:text-[#0066B3]"
              >
                <span>{item.label}</span>
                {item.tag && (
                  <span className="border border-[#D71920]/30 bg-red-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#D71920]">
                    {item.tag}
                  </span>
                )}
              </Link>
            ))}
          </nav>

          {/* Desktop Primary CTA + Mobile Trigger */}
          <div className="flex items-center gap-2">
            <Link
              href="#calendario-2027"
              className="hidden min-h-[44px] items-center gap-2 rounded-sm bg-[#D71920] px-5 text-xs font-bold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-[#B8141A] active:bg-[#9E1116] sm:inline-flex"
            >
              <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Calendário 2027</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-sheet"
              aria-label={mobileOpen ? "Fechar menu" : "Abrir menu de navegação"}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[2px] border border-slate-300 bg-white text-[#0F172A] transition-colors duration-150 hover:border-[#0F172A] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Sheet Navigation (Thumb-Zone Ergonomics) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.2,
              ease: EASE_OUT_EXPO,
            }}
            className="fixed inset-0 z-50 flex min-h-[100dvh] flex-col justify-end bg-[#0F172A]/55 backdrop-blur-[2px] lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.nav
              id="mobile-navigation-sheet"
              aria-label="Menu mobile"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.25,
                ease: EASE_OUT_EXPO,
              }}
              onClick={(e) => e.stopPropagation()}
              className="w-full border-t-2 border-t-[#0066B3] bg-white p-4"
            >
              {/* Sheet Header */}
              <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-3">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#475569]">
                  Londrina • PR
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Fechar menu"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[2px] border border-slate-300 bg-[#F8F9FA] text-[#0F172A] transition-colors hover:border-[#0F172A]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Navigation Links (>= 48px touch target, >= 8px gap) */}
              <ul className="flex flex-col gap-2">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[52px] items-center justify-between rounded-[2px] border border-slate-200 bg-[#F8F9FA] px-4 text-base font-semibold text-[#0F172A] transition-colors duration-150 hover:border-[#0066B3] hover:text-[#0066B3]"
                    >
                      <span className="flex items-center gap-2.5">
                        <span>{item.label}</span>
                        {item.tag && (
                          <span className="border border-[#D71920]/30 bg-red-50 px-1.5 py-0.5 font-mono text-[11px] font-semibold uppercase text-[#D71920]">
                            {item.tag}
                          </span>
                        )}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#475569]"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Primary Thumb-Zone CTA */}
              <div className="mt-4 border-t border-slate-200 pt-4">
                <Link
                  href="#calendario-2027"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-sm bg-[#D71920] px-5 text-sm font-bold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-[#B8141A]"
                >
                  <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Calendário 2027</span>
                </Link>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
