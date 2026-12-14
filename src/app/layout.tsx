import type { Metadata, Viewport } from "next";
import {
  Barlow_Condensed,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F8F9FA",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.capapromo.com.br"),
  title: "Capa Eventos — Corridas de Rua e MKT Esportivo em Londrina",
  description:
    "Desde 2010 promovendo corridas de rua, circuitos esportivos e live marketing em Londrina e região. Confira o calendário 2027, rankings e projetos corporativos.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://www.capapromo.com.br",
    siteName: "Capa Eventos",
    title: "Capa Eventos — Corridas de Rua e MKT Esportivo em Londrina",
    description:
      "Promoção de corridas de rua, circuitos esportivos e eventos corporativos em Londrina - PR desde 2010.",
    images: [
      {
        url: "/images/hero-londrina-run.jpg",
        width: 1200,
        height: 630,
        alt: "Capa Eventos — Corridas de Rua em Londrina - PR",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Capa Eventos — Corridas de Rua e MKT Esportivo em Londrina",
    description:
      "Promoção de corridas de rua, circuitos esportivos e eventos corporativos em Londrina - PR.",
    images: ["/images/hero-londrina-run.jpg"],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "SportsOrganization",
  name: "Capa Eventos",
  alternateName: "Capa Promo • Eventos • MKT Esportivo",
  url: "https://www.capapromo.com.br",
  email: "contato@capapromo.com.br",
  telephone: "+55-43-99113-3838",
  foundingDate: "2010",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Londrina",
    addressRegion: "PR",
    addressCountry: "BR",
  },
  sameAs: [
    "https://www.instagram.com/capaeventos",
    "https://www.youtube.com/@CAPAEVENTOS",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${barlowCondensed.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-[100dvh] bg-[#F8F9FA] text-[#0F172A] antialiased selection:bg-[#0066B3]/15 selection:text-[#0F172A]">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:inline-flex focus:min-h-[44px] focus:items-center focus:rounded-sm focus:bg-[#0066B3] focus:px-4 focus:text-sm focus:font-semibold focus:text-white"
        >
          Pular para o conteúdo principal
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        {children}
      </body>
    </html>
  );
}
