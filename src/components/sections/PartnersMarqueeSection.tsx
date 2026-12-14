import React from "react";

const PARTNERS = [
  "UNIMED LONDRINA",
  "LONDRINA ESPORTE CLUBE",
  "BOULEVARD SHOPPING",
  "SUPER MUFFATO",
  "SICOOB",
  "DECATHLON",
  "HOSPITAL DO CÂNCER DE LONDRINA",
  "RPC",
  "MRV",
  "VANGUARD",
  "3 CORAÇÕES",
  "FURIOSO",
  "AMADEUS",
] as const;

export function PartnersMarqueeSection() {
  return (
    <section
      aria-labelledby="parceiros-heading"
      className="relative border-y border-slate-200 bg-[#F1F3F5] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0066B3]">
              Clientes &amp; Parceiros
            </p>
            <h2
              id="parceiros-heading"
              className="mt-1 font-display-heading text-2xl text-[#0F172A] sm:text-3xl"
            >
              MARCAS QUE CORREM COM A CAPA DESDE 2010
            </h2>
          </div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
            LONDRINA &amp; NORTE DO PARANÁ
          </p>
        </div>
      </div>

      {/* Marquee Track with Smooth Edge Fade & Pause on Hover */}
      <div
        className="group relative overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div className="capa-marquee-track flex w-max items-center gap-10 py-3 group-hover:[animation-play-state:paused]">
          {/* Accessible Primary Track */}
          <ul className="flex shrink-0 items-center gap-10">
            {PARTNERS.map((partner) => (
              <li
                key={partner}
                className="flex items-center gap-10 whitespace-nowrap"
              >
                <span className="font-display text-xl font-extrabold uppercase tracking-[0.06em] text-[#0F172A] opacity-50 transition-opacity duration-200 hover:opacity-100 sm:text-2xl">
                  {partner}
                </span>
                <span
                  className="h-1.5 w-1.5 bg-[#D71920]"
                  aria-hidden="true"
                />
              </li>
            ))}
          </ul>

          {/* Seamless Duplicate Track (Hidden from Screen Readers) */}
          <ul
            aria-hidden="true"
            className="flex shrink-0 items-center gap-10"
          >
            {PARTNERS.map((partner) => (
              <li
                key={`dup-${partner}`}
                className="flex items-center gap-10 whitespace-nowrap"
              >
                <span className="font-display text-xl font-extrabold uppercase tracking-[0.06em] text-[#0F172A] opacity-50 transition-opacity duration-200 hover:opacity-100 sm:text-2xl">
                  {partner}
                </span>
                <span
                  className="h-1.5 w-1.5 bg-[#D71920]"
                  aria-hidden="true"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
