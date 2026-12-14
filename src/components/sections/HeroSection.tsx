"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Building2, ChevronRight } from "lucide-react";
import { NumberTicker } from "@/components/ui/NumberTicker";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.07,
        delayChildren: prefersReducedMotion ? 0 : 0.04,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0.01 : 0.4,
        ease: EASE_OUT_EXPO,
      },
    },
  };

  return (
    <section
      aria-labelledby="hero-headline"
      className="relative flex min-h-[calc(100dvh-64px)] w-full flex-col justify-between overflow-hidden bg-[#F8F9FA]"
    >
      {/* Editorial Running Photography Backdrop + High-Contrast Daytime Overlay */}
      <div className="relative flex flex-1 items-center">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          <Image
            src="/images/hero-londrina-run.jpg"
            alt=""
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-center contrast-[1.08] brightness-[1.15]"
          />

          {/* Crisp Editorial Directional Overlay (Left High-Contrast Reading Zone, Right Open Photo) */}
          <div
            className="absolute inset-0 md:hidden"
            style={{
              background:
                "linear-gradient(to bottom, rgba(248,249,250,0.92) 0%, rgba(248,249,250,0.84) 55%, rgba(248,249,250,0.96) 100%)",
            }}
          />
          <div
            className="absolute inset-0 hidden md:block"
            style={{
              background:
                "linear-gradient(90deg, rgba(248,249,250,0.97) 0%, rgba(248,249,250,0.9) 46%, rgba(248,249,250,0.34) 100%)",
            }}
          />
        </div>

        {/* Main Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            {/* Dry Editorial Rectangular Tag */}
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-block border border-slate-300 border-l-[3px] border-l-[#D71920] bg-white px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0F172A]">
                LONDRINA • PR — FILIADA ABRACEO
              </span>
            </motion.div>

            {/* Fluid Display Headline */}
            <motion.h1
              id="hero-headline"
              variants={itemVariants}
              className="font-display-heading text-[clamp(2.5rem,6vw,5.25rem)] leading-[1.01] text-[#0F172A]"
            >
              ONDE LONDRINA CRUZA{" "}
              <span className="text-[#0066B3]">A LINHA DE CHEGADA.</span>
            </motion.h1>

            {/* Objective Subheadline */}
            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-[60ch] text-base leading-[1.6] text-[#475569] sm:text-lg"
            >
              Há mais de uma década transformando as ruas e trilhas do norte do
              Paraná nas maiores experiências esportivas do estado.
            </motion.p>

            {/* Dual CTAs (>= 48px height, sharp edges, zero glow) */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Link
                href="#proximas-provas"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm bg-[#0066B3] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-[#005291] active:bg-[#004275]"
              >
                <span>Inscrever-se nas Provas</span>
                <ChevronRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="#para-empresas"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm border border-[#0F172A] bg-white px-6 py-3 text-sm font-bold uppercase tracking-wide text-[#0F172A] transition-colors duration-150 hover:bg-[#0F172A] hover:text-white"
              >
                <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Realizar Evento Corporativo</span>
                <ArrowDownRight
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Full-Width Edge-to-Edge Authority Metrics Strip */}
      <motion.div
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{
          duration: prefersReducedMotion ? 0.01 : 0.35,
          ease: EASE_OUT_EXPO,
        }}
        className="relative z-10 w-full border-y border-slate-200 bg-white"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-slate-200 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6">
          <div className="flex flex-col gap-0.5 py-4 sm:py-5 sm:pr-6">
            <p className="font-mono text-2xl font-bold tracking-tight text-[#0F172A] sm:text-[1.75rem]">
              <NumberTicker value={37.2} decimals={1} prefix="+" suffix=" mil" />
            </p>
            <p className="text-xs font-medium uppercase tracking-wider text-[#475569]">
              Atletas conectados
            </p>
          </div>

          <div className="flex flex-col gap-0.5 py-4 sm:px-6 sm:py-5">
            <p className="font-mono text-2xl font-bold tracking-tight text-[#0F172A] sm:text-[1.75rem]">
              <NumberTicker value={15} prefix="+" />
            </p>
            <p className="text-xs font-medium uppercase tracking-wider text-[#475569]">
              Provas anuais em Londrina e região
            </p>
          </div>

          <div className="flex flex-col gap-0.5 py-4 sm:py-5 sm:pl-6">
            <p className="font-mono text-lg font-bold tracking-tight text-[#0066B3] sm:text-xl lg:text-2xl">
              5K • 10K • 21K • 42K
            </p>
            <p className="text-xs font-medium uppercase tracking-wider text-[#475569]">
              Distâncias oficiais aferidas
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
