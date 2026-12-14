export type RaceCategory =
  | "Todas"
  | "Asfalto"
  | "Trail / Off-Road"
  | "Noturna / Temática";

export type RaceStatusTone =
  | "open"
  | "lot1"
  | "featured"
  | "results"
  | "special"
  | "soldout";

export interface RaceEvent {
  id: string;
  title: string;
  dateLabel: string;
  dateSublabel?: string;
  location: string;
  distances: string;
  category: Exclude<RaceCategory, "Todas">;
  badgeLabel: string;
  statusTone: RaceStatusTone;
  ctaLabel: string;
  ctaHref: string;
  external?: boolean;
  featured?: boolean;
}

export const RACE_CATEGORIES: RaceCategory[] = [
  "Todas",
  "Asfalto",
  "Trail / Off-Road",
  "Noturna / Temática",
];

export const RACE_EVENTS: RaceEvent[] = [
  {
    id: "cresol-run-2027",
    title: "Cresol Run 2027",
    dateLabel: "17 JAN",
    dateSublabel: "2027",
    location: "Aterro do Lago Igapó 2",
    distances: "5K • 10K",
    category: "Asfalto",
    badgeLabel: "Inscrições Abertas",
    statusTone: "open",
    ctaLabel: "Inscrever-se",
    ctaHref: "https://www.capapromo.com.br/",
    external: true,
  },
  {
    id: "circuito-unimed-off-road-1",
    title: "Circuito Unimed Off Road - Etapa 1",
    dateLabel: "31 JAN",
    dateSublabel: "2027",
    location: "Londrina - PR",
    distances: "Trail Run",
    category: "Trail / Off-Road",
    badgeLabel: "1º Lote",
    statusTone: "lot1",
    ctaLabel: "Garantir 1º Lote",
    ctaHref: "https://www.capapromo.com.br/",
    external: true,
  },
  {
    id: "maratona-de-londrina-2027",
    title: "Maratona de Londrina 2027",
    dateLabel: "04 JUL",
    dateSublabel: "2027",
    location: "Catuaí Shopping Londrina",
    distances: "5K • 10K • 21K • 42K",
    category: "Asfalto",
    badgeLabel: "Destaque do Ano",
    statusTone: "featured",
    ctaLabel: "Garantir Inscrição",
    ctaHref: "https://www.capapromo.com.br/",
    external: true,
    featured: true,
  },
  {
    id: "22-prova-pedestre-cidade-de-londrina",
    title: "22ª Prova Pedestre Cidade de Londrina",
    dateLabel: "HISTÓRICA",
    dateSublabel: "22ª ED.",
    location: "Londrina - PR",
    distances: "5K • 10K • 21K",
    category: "Asfalto",
    badgeLabel: "Resultados Disponíveis",
    statusTone: "results",
    ctaLabel: "Consultar Resultados",
    ctaHref: "#ranking",
  },
  {
    id: "10-go-pink-outubro-rosa",
    title: "10ª GO Pink — Outubro Rosa",
    dateLabel: "OUTUBRO",
    dateSublabel: "10ª ED.",
    location: "Aterro do Lago Igapó 2",
    distances: "4K • 8K",
    category: "Noturna / Temática",
    badgeLabel: "Edição Especial",
    statusTone: "special",
    ctaLabel: "Ver Detalhes",
    ctaHref: "https://www.capapromo.com.br/",
    external: true,
  },
  {
    id: "vale-verde-run",
    title: "Vale Verde Run",
    dateLabel: "LONDRINA",
    dateSublabel: "ESGOTADO",
    location: "Londrina - PR",
    distances: "5K • 10K",
    category: "Noturna / Temática",
    badgeLabel: "Esgotado",
    statusTone: "soldout",
    ctaLabel: "Vagas Esgotadas",
    ctaHref: "#proximas-provas",
  },
];
