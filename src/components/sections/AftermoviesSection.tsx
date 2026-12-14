"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Film, Play, X, Youtube } from "lucide-react";
import { AFTERMOVIES, type AftermovieItem } from "@/data/aftermovies";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

function AftermovieCard({
  video,
  index,
}: {
  video: AftermovieItem;
  index: number;
}) {
  const [isActivated, setIsActivated] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: prefersReducedMotion ? 0.01 : 0.36,
        delay: prefersReducedMotion ? 0 : Math.min(index * 0.06, 0.3),
        ease: EASE_OUT_EXPO,
      }}
      className="group flex flex-col overflow-hidden rounded-none border border-[#E2E8F0] bg-white transition-colors duration-200 hover:border-[#0F172A]"
    >
      {/* 16:9 Aspect-Video Facade / On-Demand Player */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#0F172A]">
        {isActivated && video.youtubeId ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={`Aftermovie — ${video.title}`}
            className="h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : isActivated ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#0F172A] p-5 text-center">
            <button
              type="button"
              onClick={() => setIsActivated(false)}
              aria-label={`Fechar prévia de ${video.title}`}
              className="absolute top-3 right-3 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[2px] border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <Youtube
              className="h-8 w-8 text-[#D71920]"
              aria-hidden="true"
            />
            <p className="font-display text-xl font-extrabold uppercase tracking-[-0.01em] text-white">
              {video.title}
            </p>
            <p className="max-w-[34ch] text-xs text-slate-300">
              Assista ao aftermovie oficial completo no canal da Capa Eventos no
              YouTube.
            </p>
            <a
              href={video.watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#D71920] px-4 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#B8141A]"
            >
              <span>Assistir no YouTube</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setIsActivated(true)}
            aria-label={`Reproduzir aftermovie: ${video.title}`}
            className="relative block h-full w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0066B3]"
          >
            {/* Cinematic Background Layer */}
            <Image
              src="/images/hero-londrina-run.jpg"
              alt={`Thumbnail do aftermovie ${video.title}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover object-center opacity-75 transition-transform duration-300 group-hover:scale-105"
            />

            {/* Clean Contrast Scrim */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#0F172A]/35 transition-colors duration-200 group-hover:bg-[#0F172A]/25"
            />

            {/* Minimalist White Rectangular Play Button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="inline-flex h-14 w-16 items-center justify-center rounded-none bg-white text-[#0F172A] transition-colors duration-150 group-hover:bg-[#D71920] group-hover:text-white">
                <Play
                  className="ml-0.5 h-6 w-6 fill-current"
                  aria-hidden="true"
                />
              </span>
            </div>
          </button>
        )}
      </div>

      {/* Card Metadata Footer */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
            <span>{video.editionBadge}</span>
            <span>{video.duration}</span>
          </div>
          <h3 className="mt-2 font-display text-2xl font-extrabold uppercase leading-[1.08] tracking-[-0.02em] text-[#0F172A]">
            {video.title}
          </h3>
          <p className="mt-1 font-mono text-[11px] text-[#475569]">
            {video.category} • {video.location}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3.5">
          <button
            type="button"
            onClick={() => setIsActivated(true)}
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#0066B3] transition-colors hover:text-[#0F172A]"
          >
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>Ver Aftermovie</span>
          </button>

          <a
            href={video.watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Abrir ${video.title} no YouTube`}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[2px] text-[#475569] transition-colors hover:bg-[#F1F3F5] hover:text-[#0F172A]"
          >
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function AftermoviesSection() {
  return (
    <section
      id="midia"
      aria-labelledby="aftermovies-heading"
      className="relative scroll-mt-20 bg-[#F8F9FA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-4 border-b border-slate-200 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#D71920]">
              Mídia &amp; Aftermovies Oficiais
            </p>
            <h2
              id="aftermovies-heading"
              className="font-display-heading text-[clamp(2rem,4.5vw,3.5rem)] text-[#0F172A]"
            >
              A ENERGIA DAS PROVAS EM CENA
            </h2>
            <p className="max-w-[58ch] text-sm leading-relaxed text-[#475569] sm:text-base">
              Reviva a largada, o pelotão e a chegada das principais provas de
              Londrina. Players carregados sob demanda para máxima performance.
            </p>
          </div>

          <a
            href="https://www.youtube.com/@CAPAEVENTOS"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-none border border-[#0F172A] bg-white px-4 text-xs font-bold uppercase tracking-wide text-[#0F172A] transition-colors duration-150 hover:bg-[#0F172A] hover:text-white"
          >
            <Film className="h-4 w-4 text-[#D71920]" aria-hidden="true" />
            <span>Canal @CAPAEVENTOS</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* 3-Column Cinematic Video Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {AFTERMOVIES.map((video, index) => (
            <AftermovieCard key={video.id} video={video} index={index} />
          ))}

          {/* 6th Balanced Slot: Direct YouTube Channel Archive Card */}
          <a
            href="https://www.youtube.com/@CAPAEVENTOS"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-[260px] flex-col justify-between rounded-none border border-dashed border-slate-300 bg-white p-6 transition-colors duration-200 hover:border-[#0F172A] hover:bg-[#F1F3F5]/60"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-10 w-10 items-center justify-center border border-[#D71920]/30 bg-red-50 text-[#D71920]">
                <Youtube className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                ACERVO COMPLETO
              </span>
            </div>

            <div className="my-6 space-y-2">
              <h3 className="font-display text-3xl font-extrabold uppercase leading-[1.06] tracking-[-0.02em] text-[#0F172A]">
                +50 Coberturas &amp; Aftermovies
              </h3>
              <p className="text-sm leading-relaxed text-[#475569]">
                Explore o arquivo oficial de vídeos da Capa Eventos no YouTube e
                encontre a sua chegada.
              </p>
            </div>

            <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#0066B3] group-hover:text-[#0F172A]">
              <span>Acessar Canal Oficial</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
