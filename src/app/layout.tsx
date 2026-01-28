import type { Metadata } from "next";
import { Playfair_Display, Inter, Caveat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-handwritten",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Oso con Humita | Neo-Sartorial Upcycling",
  description:
    "Upcycling de lujo para la era digital. Humitas, corbatines y gorras hechas a mano desde corbatas vintage italianas. Hecho en Chile.",
  keywords: [
    "humitas",
    "corbatines",
    "bow ties",
    "upcycling",
    "moda sustentable",
    "Chile",
    "sastrería",
  ],
  openGraph: {
    title: "Oso con Humita | Neo-Sartorial Upcycling",
    description: "Rescatamos el pasado para vestir tu futuro.",
    locale: "es_CL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${playfair.variable} ${inter.variable} ${caveat.variable}`}>
      <body>{children}</body>
    </html>
  );
}
