"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Megaphone,
  Trophy,
} from "lucide-react";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

type RankingTab = "Masculino" | "Feminino" | "Equipes";

interface LeaderboardEntry {
  pos: string;
  name: string;
  club: string;
  metric: string;
  points: string;
}

const LEADERBOARD_DATA: Record<RankingTab, LeaderboardEntry[]> = {
  Masculino: [
    {
      pos: "01",
      name: "Rafael M. Oliveira",
      club: "Londrina Runners",
      metric: "32:18 (10K)",
      points: "485 pts",
    },
    {
      pos: "02",
      name: "Lucas H. Ferreira",
      club: "Pé Vermelho Track",
      metric: "33:04 (10K)",
      points: "460 pts",
    },
    {
      pos: "03",
      name: "Thiago S. Andrade",
      club: "Igapó Pace Club",
      metric: "33:41 (10K)",
      points: "442 pts",
    },
  ],
  Feminino: [
    {
      pos: "01",
      name: "Camila R. Nogueira",
      club: "Norte PR Assessoria",
      metric: "37:52 (10K)",
      points: "490 pts",
    },
    {
      pos: "02",
      name: "Juliana P. Costa",
      club: "Londrina Runners",
      metric: "38:29 (10K)",
      points: "468 pts",
    },
    {
      pos: "03",
      name: "Beatriz K. Lima",
      club: "Igapó Pace Club",
      metric: "39:11 (10K)",
      points: "445 pts",
    },
  ],
  Equipes: [
    {
      pos: "01",
      name: "Londrina Runners",
      club: "42 atletas pontuando",
      metric: "14 etapas",
      points: "2.840 pts",
    },
    {
      pos: "02",
      name: "Igapó Pace Club",
      club: "36 atletas pontuando",
      metric: "14 etapas",
      points: "2.615 pts",
    },
    {
      pos: "03",
      name: "Norte PR Assessoria",
      club: "29 atletas pontuando",
      metric: "13 etapas",
      points: "2.390 pts",
    },
  ],
};

const RANKING_TABS: RankingTab[] = ["Masculino", "Feminino", "Equipes"];

export function EcosystemBentoSection() {
  const [activeTab, setActiveTab] = useState<RankingTab>("Masculino");
  const prefersReducedMotion = useReducedMotion();

  const cardMotion = {
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: {
      duration: prefersReducedMotion ? 0.01 : 0.38,
      ease: EASE_OUT_EXPO,
    },
  };

  return (
    <section
      id="ranking"
      aria-labelledby="ecossistema-heading"
      className="relative scroll-mt-20 border-t border-slate-200 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10 max-w-2xl space-y-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0066B3]">
            Ecossistema Capa • Esporte &amp; Negócios
          </p>
          <h2
            id="ecossistema-heading"
            className="font-display-heading text-[clamp(2rem,4.5vw,3.5rem)] text-[#0F172A]"
          >
            DO RANKING OFICIAL À ATIVAÇÃO DE GRANDES MARCAS
          </h2>
          <p className="max-w-[60ch] text-sm leading-relaxed text-[#475569] sm:text-base">
            Infraestrutura proprietária de ponta a ponta para atletas que buscam
            performance e empresas que querem presença real na rotina esportiva
            do Paraná.
          </p>
        </div>

        {/* Asymmetric 12-Col Bento Grid */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Card 1 (7 cols): Circuito de Corridas Capa & Ranking Oficial */}
          <motion.article
            {...cardMotion}
            className="flex flex-col justify-between rounded-none border border-[#CBD5E1] bg-white p-6 transition-colors duration-200 hover:border-[#0F172A] sm:p-7 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 border border-[#0066B3]/30 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0066B3]">
                  <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                  Circuito de Corridas Capa
                </span>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  TEMPORADA 2026/2027
                </span>
              </div>

              <h3 className="mt-4 font-display text-3xl font-extrabold uppercase leading-[1.06] tracking-[-0.02em] text-[#0F172A] sm:text-4xl">
                Ranking Oficial da Temporada
              </h3>

              <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-[#475569] sm:text-base">
                Todas as provas oficiais da Capa somam pontos automaticamente no{" "}
                <strong className="font-semibold text-[#0F172A]">
                  Ranking Masculino, Feminino e Melhores Equipes
                </strong>
                . Regularidade em cada etapa garante troféus e reconhecimento na
                premiação anual.
              </p>

              {/* Mini-Widget Leaderboard */}
              <div className="mt-6 rounded-none border-t border-b border-[#E2E8F0] bg-[#F8F9FA]/60 py-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] px-3 pb-3">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                    Top 3 Ilustrativo • Pontuação Acumulada
                  </span>

                  <div
                    role="group"
                    aria-label="Categoria do ranking"
                    className="flex items-center gap-1"
                  >
                    {RANKING_TABS.map((tab) => {
                      const active = activeTab === tab;
                      return (
                        <button
                          key={tab}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setActiveTab(tab)}
                          className={`min-h-[36px] rounded-none border px-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors duration-150 ${
                            active
                              ? "border-[#0F172A] bg-[#0F172A] text-white"
                              : "border-slate-300 bg-white text-[#475569] hover:border-[#0F172A] hover:text-[#0F172A]"
                          }`}
                        >
                          {tab}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <ol className="divide-y divide-[#E2E8F0]">
                  {LEADERBOARD_DATA[activeTab].map((row, idx) => (
                    <li
                      key={`${activeTab}-${row.pos}`}
                      className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-none font-mono text-xs font-bold ${
                            idx === 0
                              ? "bg-[#0066B3] text-white"
                              : "border border-slate-300 bg-white text-[#475569]"
                          }`}
                        >
                          {row.pos}
                        </span>
                        <div>
                          <p className="text-sm font-bold text-[#0F172A]">
                            {row.name}
                          </p>
                          <p className="text-xs text-[#64748B]">{row.club}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 font-mono text-xs">
                        <span className="text-[#475569]">{row.metric}</span>
                        <span className="border border-slate-300 bg-white px-2 py-1 font-bold text-[#0F172A]">
                          {row.points}
                        </span>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-6">
              <a
                href="https://www.capapromo.com.br/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-none border border-[#0F172A] bg-white px-5 text-xs font-bold uppercase tracking-wide text-[#0F172A] transition-colors duration-150 hover:border-[#0066B3] hover:bg-[#0066B3] hover:text-white"
              >
                <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Consultar Ranking Completo</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </motion.article>

          {/* Card 2 (5 cols, Azul Capa #0066B3 highlight): Para Marcas & Patrocinadores */}
          <motion.article
            id="para-empresas"
            {...cardMotion}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.38,
              delay: prefersReducedMotion ? 0 : 0.07,
              ease: EASE_OUT_EXPO,
            }}
            className="flex scroll-mt-20 flex-col justify-between rounded-none border border-[#005291] bg-[#0066B3] p-6 text-white sm:p-7 lg:col-span-5"
          >
            <div>
              <span className="inline-flex items-center gap-2 border border-white/35 bg-white/10 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
                <Megaphone className="h-3.5 w-3.5" aria-hidden="true" />
                Para Marcas &amp; Patrocinadores
              </span>

              <h3 className="mt-5 font-display text-3xl font-extrabold uppercase leading-[1.06] tracking-[-0.02em] text-white sm:text-4xl">
                Coloque sua marca no peito de milhares de atletas.
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-white/90 sm:text-base">
                Planejamento, licenciamento, produção e ativação de ponta a
                ponta para eventos proprietários e patrocínios esportivos — como
                os projetos assinados com Unimed, Sicoob e Boulevard Shopping.
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-white/25 pt-5 text-sm text-white/95">
                <li className="flex items-center gap-2.5">
                  <span
                    className="h-1.5 w-1.5 shrink-0 bg-white"
                    aria-hidden="true"
                  />
                  <span>Naming rights e arenas proprietárias em Londrina</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span
                    className="h-1.5 w-1.5 shrink-0 bg-white"
                    aria-hidden="true"
                  />
                  <span>Live marketing, sampling e mão de obra especializada</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span
                    className="h-1.5 w-1.5 shrink-0 bg-white"
                    aria-hidden="true"
                  />
                  <span>Cobertura audiovisual e entrega de mídia espontânea</span>
                </li>
              </ul>
            </div>

            <div className="mt-8">
              <a
                href="#contato"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-none bg-white px-5 text-xs font-bold uppercase tracking-wide text-[#0F172A] transition-colors duration-150 hover:bg-[#F1F3F5]"
              >
                <span>Falar com o Time Comercial</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </motion.article>

          {/* Card 3 (4 cols): Cronometragem & Estrutura */}
          <motion.article
            {...cardMotion}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.38,
              delay: prefersReducedMotion ? 0 : 0.12,
              ease: EASE_OUT_EXPO,
            }}
            className="group flex flex-col justify-between rounded-none border border-[#E2E8F0] border-t-2 border-t-[#0F172A] bg-white p-6 transition-colors duration-200 hover:border-[#0F172A] lg:col-span-4"
          >
            <div>
              <span
                aria-hidden="true"
                className="block font-mono text-4xl font-bold leading-none tracking-tight text-slate-300 transition-colors duration-200 group-hover:text-[#D71920]"
              >
                01
              </span>
              <h3 className="mt-4 font-display text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#0F172A]">
                Cronometragem &amp; Estrutura
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                Chip eletrônico de alta precisão, percursos oficialmente
                aferidos, pontos estratégicos de hidratação e arena completa de
                largada, chegada e recuperação.
              </p>
            </div>
            <p className="mt-5 border-t border-[#E2E8F0] pt-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
              CHIP ELETRÔNICO • AFERIÇÃO OFICIAL
            </p>
          </motion.article>

          {/* Card 4 (4 cols): Trail & Experiências Temáticas */}
          <motion.article
            {...cardMotion}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.38,
              delay: prefersReducedMotion ? 0 : 0.18,
              ease: EASE_OUT_EXPO,
            }}
            className="group flex flex-col justify-between rounded-none border border-[#E2E8F0] border-t-2 border-t-[#0F172A] bg-white p-6 transition-colors duration-200 hover:border-[#0F172A] lg:col-span-4"
          >
            <div>
              <span
                aria-hidden="true"
                className="block font-mono text-4xl font-bold leading-none tracking-tight text-slate-300 transition-colors duration-200 group-hover:text-[#D71920]"
              >
                02
              </span>
              <h3 className="mt-4 font-display text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#0F172A]">
                Trail &amp; Experiências Temáticas
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                Da lama e altimetria da Etapa Pedreira no Off-Road às corridas
                noturnas, causas beneficentes e formatos cervejeiros como a
                Amadeus Beer Run.
              </p>
            </div>
            <p className="mt-5 border-t border-[#E2E8F0] pt-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
              OFF-ROAD • NOTURNA • BEER RUN
            </p>
          </motion.article>

          {/* Card 5 (4 cols): Assessorias & Equipes */}
          <motion.article
            {...cardMotion}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.38,
              delay: prefersReducedMotion ? 0 : 0.24,
              ease: EASE_OUT_EXPO,
            }}
            className="group flex flex-col justify-between rounded-none border border-[#E2E8F0] border-t-2 border-t-[#0F172A] bg-white p-6 transition-colors duration-200 hover:border-[#0F172A] lg:col-span-4"
          >
            <div>
              <span
                aria-hidden="true"
                className="block font-mono text-4xl font-bold leading-none tracking-tight text-slate-300 transition-colors duration-200 group-hover:text-[#D71920]"
              >
                03
              </span>
              <h3 className="mt-4 font-display text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#0F172A]">
                Assessorias &amp; Equipes
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                Condições diferenciadas de inscrição em grupo, retirada
                agilizada de kits e área reservada para tenda VIP das
                assessorias de corrida de Londrina e região.
              </p>
            </div>
            <p className="mt-5 border-t border-[#E2E8F0] pt-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
              TENDA VIP • LOTES PARA EQUIPES
            </p>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
