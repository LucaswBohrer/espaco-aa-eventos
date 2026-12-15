import type { Metadata } from "next";
import {
  Marcellus,
  Cormorant_Garamond,
  Inter_Tight,
  IBM_Plex_Mono,
} from "next/font/google";
import SurfaceFinish from "@/components/SurfaceFinish";
import "./globals.css";

const marcellus = Marcellus({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-marcellus",
});
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});
const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
});
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  title: "Espaço A&A Eventos — Campo Bom/RS | Especialistas em realizar sonhos",
  description:
    "Dois espaços de festa no Centro de Campo Bom: Andradas, 641 (até 200 convidados) e Cairú, 197. Festa completa com decoração, cerimonialista, DJ e 4 cardápios. Agenda 2027 e 2028 aberta.",
  authors: [{ name: "Lucas Bohrer" }],
  creator: "Lucas Bohrer",
  publisher: "Lucas Bohrer",
  other: {
    copyright:
      "© 2026 Lucas Bohrer — esboço conceito de prospecção; uso comercial somente mediante contrato.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${marcellus.variable} ${cormorant.variable} ${interTight.variable} ${plexMono.variable}`}
      >
        {children}
        <SurfaceFinish />
      </body>
    </html>
  );
}
