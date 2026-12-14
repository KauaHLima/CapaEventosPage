import React from "react";
import Link from "next/link";
import { Instagram, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { CapaLogo } from "@/components/brand/CapaLogo";

const QUICK_LINKS = [
  { label: "Próximas Provas", href: "#proximas-provas" },
  { label: "Calendário 2027", href: "#calendario-2027" },
  { label: "Ranking Oficial", href: "#ranking" },
  { label: "Para Empresas", href: "#para-empresas" },
  { label: "Mídia & Aftermovies", href: "#midia" },
];

export function Footer() {
  return (
    <footer className="border-t-2 border-[#0066B3] bg-[#0F172A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Location */}
          <div className="space-y-4 md:col-span-5">
            <Link
              href="#inicio"
              aria-label="Capa Eventos — Voltar ao topo"
              className="inline-flex min-h-[44px] items-center"
            >
              <CapaLogo variant="horizontal" showSubtitle invertedSubtitle />
            </Link>

            <p className="max-w-[44ch] text-sm leading-relaxed text-slate-300">
              Promotora oficial de corridas de rua, circuitos esportivos e live
              marketing em Londrina e norte do Paraná desde 2010. Filiada
              ABRACEO.
            </p>

            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://www.instagram.com/capaeventos"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram oficial @capaeventos"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-none border border-slate-700 bg-slate-900/60 text-white transition-colors duration-150 hover:border-[#0066B3] hover:bg-[#0066B3]"
              >
                <Instagram className="h-5 w-5" aria-hidden="true" />
              </a>

              <a
                href="https://www.youtube.com/@CAPAEVENTOS"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Canal oficial da Capa Eventos no YouTube"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-none border border-slate-700 bg-slate-900/60 text-white transition-colors duration-150 hover:border-[#D71920] hover:bg-[#D71920]"
              >
                <Youtube className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <nav
            aria-label="Links rápidos do rodapé"
            className="space-y-3 md:col-span-3"
          >
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-white">
              Navegação
            </h2>
            <ul className="space-y-1">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[44px] items-center text-sm font-medium text-slate-300 transition-colors duration-150 hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Official Contact */}
          <div className="space-y-3 md:col-span-4">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-white">
              Contato Oficial
            </h2>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-3 py-1.5 text-slate-300">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#38A7F5]"
                  aria-hidden="true"
                />
                <span>
                  Londrina — Paraná, Brasil (Atuação Regional &amp; Estadual)
                </span>
              </li>

              <li>
                <a
                  href="mailto:contato@capapromo.com.br"
                  className="inline-flex min-h-[44px] items-center gap-3 text-slate-300 transition-colors hover:text-white"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#38A7F5]"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs font-medium sm:text-sm">
                    contato@capapromo.com.br
                  </span>
                </a>
              </li>

              <li>
                <a
                  href="https://wa.me/5543991133838"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-3 text-slate-300 transition-colors hover:text-white"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#38A7F5]"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs font-medium sm:text-sm">
                    (43) 99113-3838
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © 2026 Capa Promo | Eventos | MKT Esportivo — Londrina, PR.
          </p>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-300">
            @capaeventos • Filiada ABRACEO
          </p>
        </div>
      </div>
    </footer>
  );
}
