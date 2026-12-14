import React from "react";

export type CapaLogoVariant = "horizontal" | "mark" | "stacked";
export type CapaLogoTone = "brand" | "mono-light" | "mono-dark";
export type CapaBadgeShape = "square" | "circle" | "none";

export interface CapaMarkProps {
  className?: string;
  size?: number;
  tone?: CapaLogoTone;
  badge?: CapaBadgeShape;
  title?: string;
}

/**
 * Monograma geométrico circular CP da Capa Eventos (Londrina - PR).
 * Construído em grid simétrico 100x100 com traço uniforme (10.5u) para
 * máxima legibilidade de 16x16px (favicon) até grandes formatos.
 */
export function CapaMark({
  className = "",
  size = 38,
  tone = "brand",
  badge = "square",
  title = "Monograma CP — Capa Eventos",
}: CapaMarkProps) {
  const badgeFill =
    tone === "brand"
      ? "#0066B3"
      : tone === "mono-light"
        ? "#FFFFFF"
        : "#0F172A";

  const strokeColor =
    badge === "none"
      ? tone === "mono-dark"
        ? "#0F172A"
        : tone === "mono-light"
          ? "#FFFFFF"
          : "#0066B3"
      : tone === "mono-light"
        ? "#0F172A"
        : "#FFFFFF";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width={size}
      height={size}
      fill="none"
      role="img"
      aria-label={title}
      className={className}
    >
      {badge === "square" && (
        <rect x="0" y="0" width="100" height="100" rx="4" fill={badgeFill} />
      )}
      {badge === "circle" && (
        <circle cx="50" cy="50" r="50" fill={badgeFill} />
      )}

      {/* Anel geométrico C+P com abertura superior centralizada (12h) */}
      <path
        d="M44 21.2 A25.5 25.5 0 1 0 56 21.2"
        stroke={strokeColor}
        strokeWidth="10.5"
        strokeLinecap="butt"
      />

      {/* Haste vertical central do P */}
      <rect x="44.75" y="42" width="10.5" height="44" fill={strokeColor} />
    </svg>
  );
}

export interface CapaLogoProps {
  variant?: CapaLogoVariant;
  tone?: CapaLogoTone;
  badge?: CapaBadgeShape;
  showSubtitle?: boolean;
  invertedSubtitle?: boolean;
  className?: string;
}

export function CapaLogo({
  variant = "horizontal",
  tone = "brand",
  badge = "square",
  showSubtitle = true,
  invertedSubtitle = false,
  className = "",
}: CapaLogoProps) {
  if (variant === "mark") {
    return <CapaMark tone={tone} badge={badge} className={className} />;
  }

  const subtitleColor =
    tone === "mono-light" || invertedSubtitle
      ? "text-slate-300"
      : "text-[#475569]";

  if (variant === "stacked") {
    return (
      <div
        className={`inline-flex flex-col items-center gap-2 select-none ${className}`}
      >
        <div className="inline-flex items-stretch gap-1">
          <CapaMark
            size={44}
            tone={tone}
            badge={badge}
            title="Capa Eventos — Símbolo CP"
          />
          <span
            className={`inline-flex items-center rounded-[2px] px-3 font-display text-3xl font-extrabold uppercase leading-none tracking-[0.06em] ${
              tone === "brand"
                ? "bg-[#D71920] text-white"
                : tone === "mono-light"
                  ? "border border-white text-white"
                  : "bg-[#0F172A] text-white"
            }`}
          >
            CAPA
          </span>
        </div>
        {showSubtitle && (
          <span
            className={`font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${subtitleColor}`}
          >
            PROMO • EVENTOS • MKT ESPORTIVO
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`inline-flex flex-col select-none ${className}`}>
      <div className="inline-flex items-stretch gap-1">
        <CapaMark
          size={36}
          tone={tone}
          badge={badge}
          className="shrink-0"
          title="Capa Eventos — Símbolo CP"
        />
        <span
          className={`inline-flex items-center rounded-[2px] px-2.5 font-display text-[1.55rem] font-extrabold uppercase leading-none tracking-[0.06em] ${
            tone === "brand"
              ? "bg-[#D71920] text-white"
              : tone === "mono-light"
                ? "border border-white text-white"
                : "bg-[#0F172A] text-white"
          }`}
        >
          CAPA
        </span>
      </div>
      {showSubtitle && (
        <span
          className={`mt-1 font-mono text-[9px] font-semibold uppercase tracking-[0.11em] ${subtitleColor}`}
        >
          PROMO • EVENTOS • MKT ESPORTIVO
        </span>
      )}
    </div>
  );
}
