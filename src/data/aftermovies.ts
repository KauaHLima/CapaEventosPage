export interface AftermovieItem {
  id: string;
  title: string;
  editionBadge: string;
  category: string;
  duration: string;
  location: string;
  /** Preencha com o ID de 11 caracteres do YouTube para embed sob demanda (facade pattern). */
  youtubeId: string | null;
  watchUrl: string;
  accentColor: "blue" | "red" | "emerald" | "amber";
}

export const AFTERMOVIES: AftermovieItem[] = [
  {
    id: "prova-pedestre-cidade-de-londrina",
    title: "Prova Pedestre Cidade de Londrina",
    editionBadge: "EDIÇÃO HISTÓRICA • 2026",
    category: "Asfalto • 5K • 10K • 21K",
    duration: "02:14",
    location: "Londrina - PR",
    youtubeId: null,
    watchUrl:
      "https://www.youtube.com/@CAPAEVENTOS/search?query=Prova+Pedestre+Cidade+de+Londrina",
    accentColor: "blue",
  },
  {
    id: "circuito-unimed-off-road",
    title: "Circuito Unimed Off Road",
    editionBadge: "ETAPA PEDREIRA",
    category: "Trail Run • Off-Road",
    duration: "01:58",
    location: "Norte do Paraná",
    youtubeId: null,
    watchUrl:
      "https://www.youtube.com/@CAPAEVENTOS/search?query=Circuito+Unimed+Off+Road",
    accentColor: "emerald",
  },
  {
    id: "boulevard-run",
    title: "Boulevard Run",
    editionBadge: "AFTERMOVIE • 2023",
    category: "Asfalto • 5K • 10K",
    duration: "01:42",
    location: "Boulevard Londrina Shopping",
    youtubeId: null,
    watchUrl: "https://www.youtube.com/@CAPAEVENTOS/search?query=Boulevard+Run",
    accentColor: "blue",
  },
  {
    id: "amadeus-beer-run",
    title: "Amadeus Beer Run",
    editionBadge: "EDIÇÃO ESPECIAL • 2023",
    category: "Corrida Temática • Cervejaria",
    duration: "02:05",
    location: "Londrina - PR",
    youtubeId: null,
    watchUrl:
      "https://www.youtube.com/@CAPAEVENTOS/search?query=Amadeus+Beer+Run",
    accentColor: "amber",
  },
  {
    id: "furioso-extrema",
    title: "Furioso Extrema",
    editionBadge: "OBSTÁCULOS & LAMA • 2022",
    category: "Corrida Extrema • Off-Road",
    duration: "02:26",
    location: "Londrina - PR",
    youtubeId: null,
    watchUrl:
      "https://www.youtube.com/@CAPAEVENTOS/search?query=Furioso+Extrema",
    accentColor: "red",
  },
];
