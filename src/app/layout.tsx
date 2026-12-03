import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--f-display",
  axes: ["SOFT", "opsz"],
  style: ["normal", "italic"],
});
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--f-sans" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Fairy Beauty · Salon d'esthétique à Hevié",
  description:
    "Maquillage, gele, perruques, soins du visage, ongles et formations à Hevié, quartier Allansankomey. Réservez votre rendez-vous en ligne.",
  openGraph: {
    title: "Fairy Beauty · Révèle ta beauté, affirme ta confiance",
    description: "Salon d'esthétique à Hevié : maquillage, gele, perruques, soins et formations. Réservation en ligne, 7 jours sur 7.",
    images: [{ url: "/og/accueil.jpg", width: 1200, height: 630, alt: "Fairy Beauty, salon d'esthétique à Hevié" }],
    locale: "fr_FR",
    type: "website",
    siteName: "Fairy Beauty",
  },
  twitter: { card: "summary_large_image", images: ["/og/accueil.jpg"] },
};

export const viewport: Viewport = { themeColor: "#1c0b12" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
