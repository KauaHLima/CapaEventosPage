"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  Flag,
  MapPin,
  Route,
  Trophy,
} from "lucide-react";
import {
  RACE_CATEGORIES,
  RACE_EVENTS,
  type RaceCategory,
  type RaceEvent,
  type RaceStatusTone,
} from "@/data/races";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const STATUS_BADGE_STYLES: Record<RaceStatusTone, string> = {
  open: "border-emerald-700/30 bg-emerald-50 text-emerald-800",
  lot1: "border-amber-700/30 bg-amber-50 text-amber-800",
  featured: "border-[#0066B3] bg-[#0066B3] text-white",
  results: "border-slate-300 bg-slate-100 text-[#0F172A]",
  special: "border-[#D71920]/35 bg-red-50 text-[#D71920]",
  soldout: "border-[#D71920] bg-[#D71920] text-white",
};

const TOP_BAR_BY_STATUS: Record<RaceStatusTone, string> = {
  open: "border-t-[#059669]",
  lot1: "border-t-[#D97706]",
  featured: "border-t-[#0066B3]",
  results: "border-t-[#0F172A]",
  special: "border-t-[#D71920]",
  soldout: "border-t-[#D71920]",
};

function RaceCard({ race }: { race: RaceEvent }) {
  const prefersReducedMotion = useReducedMotion();
  const isSoldOut = race.statusTone === "soldout";
  const isResults = race.statusTone === "results";

  return (
    <motion.article
      layout={!prefersReducedMotion}
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
      transition={{
        duration: prefersReducedMotion ? 0.01 : 0.32,
        ease: EASE_OUT_EXPO,
      }}
      className={`group relative flex h-full flex-col justify-between rounded-none border border-[#E2E8F0] border-t-[3px] bg-white p-5 transition-colors duration-200 hover:border-[#0F172A] sm:p-6 ${TOP_BAR_BY_STATUS[race.statusTone]}`}
    >
      <div>
        {/* Card Header: Date Block + Rectangular Status Tag */}
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="inline-flex items-baseline gap-1.5 border border-slate-200 bg-[#F8F9FA] px-2.5 py-1 font-mono">
            <Calendar
              className="h-3.5 w-3.5 shrink-0 self-center text-[#0066B3]"
              aria-hidden="true"
            />
            <span className="text-xs font-bold tracking-wider text-[#0F172A]">
              {race.dateLabel}
            </span>
            {race.dateSublabel && (
              <span className="text-[11px] text-[#64748B]">
                {race.dateSublabel}
              </span>
            )}
          </div>

          <span
            className={`inline-block border px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider ${STATUS_BADGE_STYLES[race.statusTone]}`}
          >
            {race.badgeLabel}
          </span>
        </div>

        {/* Category Overline + Event Title */}
        <div className="mt-5 space-y-1.5">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
            {race.category}
          </p>
          <h3 className="font-display text-2xl font-extrabold uppercase leading-[1.08] tracking-[-0.02em] text-[#0F172A] sm:text-[1.65rem]">
            {race.title}
          </h3>
        </div>

        {/* Structured Metadata (Location & Distances) */}
        <dl className="mt-5 space-y-2.5 border-t border-slate-200 pt-4 text-sm">
          <div className="flex items-center gap-2.5 text-[#475569]">
            <MapPin
              className="h-4 w-4 shrink-0 text-[#64748B]"
              aria-hidden="true"
            />
            <dt className="sr-only">Local</dt>
            <dd className="truncate">{race.location}</dd>
          </div>

          <div className="flex items-center gap-2.5">
            <Route
              className="h-4 w-4 shrink-0 text-[#0066B3]"
              aria-hidden="true"
            />
            <dt className="sr-only">Distâncias</dt>
            <dd className="font-mono text-xs font-bold tracking-wide text-[#0F172A]">
              {race.distances}
            </dd>
          </div>
        </dl>
      </div>

      {/* Direct Action CTA (>= 44px touch target, sharp edges) */}
      <div className="mt-6 pt-2">
        {isSoldOut ? (
          <button
            type="button"
            disabled
            className="flex min-h-[44px] w-full cursor-not-allowed items-center justify-center gap-2 rounded-none border border-slate-300 bg-[#F1F3F5] px-4 text-xs font-bold uppercase tracking-wide text-[#64748B]"
          >
            <Flag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{race.ctaLabel}</span>
          </button>
        ) : race.external ? (
          <a
            href={race.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex min-h-[44px] w-full items-center justify-center gap-2 rounded-none border px-4 text-xs font-bold uppercase tracking-wide transition-colors duration-150 ${
              race.featured
                ? "border-[#0066B3] bg-[#0066B3] text-white hover:border-[#005291] hover:bg-[#005291]"
                : "border-[#0F172A] bg-white text-[#0F172A] group-hover:bg-[#0F172A] group-hover:text-white hover:border-[#0066B3] hover:bg-[#0066B3] hover:text-white"
            }`}
          >
            <span>{race.ctaLabel}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        ) : (
          <Link
            href={race.ctaHref}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-none border border-[#0F172A] bg-white px-4 text-xs font-bold uppercase tracking-wide text-[#0F172A] transition-colors duration-150 group-hover:bg-[#0F172A] group-hover:text-white"
          >
            {isResults && (
              <Trophy className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>{race.ctaLabel}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        )}
      </div>
    </motion.article>
  );
}

export function RaceCalendarSection() {
  const [activeCategory, setActiveCategory] = useState<RaceCategory>("Todas");
  const prefersReducedMotion = useReducedMotion();

  const filteredRaces = useMemo(() => {
    if (activeCategory === "Todas") return RACE_EVENTS;
    return RACE_EVENTS.filter((race) => race.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="proximas-provas"
      aria-labelledby="calendario-heading"
      className="relative scroll-mt-20 bg-[#F8F9FA] py-16 sm:py-24"
    >
      {/* Secondary anchor for Navbar CTA (#calendario-2027) */}
      <div
        id="calendario-2027"
        aria-hidden="true"
        className="pointer-events-none absolute -top-20"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header + Filter Bar */}
        <div className="flex flex-col gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#D71920]">
              Temporada 2027 • Calendário Oficial
            </p>
            <h2
              id="calendario-heading"
              className="font-display-heading text-[clamp(2rem,4.5vw,3.5rem)] text-[#0F172A]"
            >
              PRÓXIMAS PROVAS EM LONDRINA
            </h2>
            <p className="max-w-[58ch] text-sm leading-relaxed text-[#475569] sm:text-base">
              Percursos aferidos, cronometragem oficial e estrutura completa de
              largada a chegada. Escolha sua distância e garanta sua vaga.
            </p>
          </div>

          {/* Inline Editorial Category Tabs with Active Bottom Border */}
          <div
            role="group"
            aria-label="Filtrar provas por categoria"
            className="flex flex-wrap items-center gap-1 border-b border-slate-300"
          >
            {RACE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative -mb-[1px] inline-flex min-h-[44px] items-center justify-center rounded-none px-3.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors duration-150 ${
                    isActive
                      ? "border-b-2 border-[#0066B3] text-[#0066B3]"
                      : "border-b-2 border-transparent text-[#475569] hover:text-[#0F172A]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="race-category-underline"
                      transition={{
                        duration: prefersReducedMotion ? 0.01 : 0.22,
                        ease: EASE_OUT_EXPO,
                      }}
                      className="pointer-events-none absolute inset-x-0 -bottom-[2px] h-[2px] bg-[#0066B3]"
                      aria-hidden="true"
                    />
                  )}
                  <span>{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Race Cards Grid */}
        {filteredRaces.length === 0 ? (
          <div className="mt-10 flex flex-col items-center justify-center gap-3 border border-slate-200 bg-white p-10 text-center">
            <p className="text-base font-medium text-[#0F172A]">
              Nenhuma prova encontrada nesta categoria no momento.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory("Todas")}
              className="inline-flex min-h-[44px] items-center rounded-sm bg-[#0066B3] px-4 text-xs font-bold uppercase tracking-wide text-white hover:bg-[#005291]"
            >
              Ver todas as provas
            </button>
          </div>
        ) : (
          <motion.div
            layout={!prefersReducedMotion}
            className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filteredRaces.map((race) => (
                <RaceCard key={race.id} race={race} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
