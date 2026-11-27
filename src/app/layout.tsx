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
    "Maquillage, ongles, soins du visage, nouage de gele et formations certifiantes à Hevié, quartier Allansankomey. Réservez votre rendez-vous en ligne.",
  openGraph: {
    title: "Fairy Beauty · Révèle ta beauté, affirme ta confiance",
    description: "Salon d'esthétique à Hevié. Réservation en ligne, 7 jours sur 7, de 8h à 20h.",
    images: ["/images/maquillage-mariage.jpg"],
    locale: "fr_FR",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#1c0b12" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
