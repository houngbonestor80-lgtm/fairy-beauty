import type { Metadata } from "next";
import { share } from "@/lib/og";
import Link from "next/link";
import { getHours, getServices } from "@/lib/data";
import { CATEGORIES } from "@/lib/salon";
import Reels from "@/components/Reels";
import { pick } from "@/lib/realisations";
import Booking from "./Booking";
import "./reserver.css";

export const metadata: Metadata = share("reserver", "Réserver · Fairy Beauty", "Choisissez la prestation, le jour et l'heure : réservez votre rendez-vous au salon Fairy Beauty à Hevié. Vous payez au salon.");
export const dynamic = "force-dynamic";

export default async function Page({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const [{ service }, services, hours] = await Promise.all([searchParams, getServices(), getHours()]);
  const bookable = services.filter((s) => s.bookable);
  const cats = Object.entries(CATEGORIES)
    .filter(([k]) => bookable.some((s) => s.category === k))
    .map(([key, v]) => ({ key, label: v.label }));

  return (
    <main className="rz">
      <header className="rz-top">
        <Link href="/" className="serif rz-brand">
          Fairy <em>Beauty</em>
        </Link>
        <Link href="/" className="rz-back">← Retour au site</Link>
      </header>
      <Booking
        services={bookable}
        categories={cats}
        closedDays={hours.filter((h) => !h.is_open).map((h) => h.weekday)}
        initialSlug={service}
        side={
          <div className="rz-reels">
            <p className="label">Vu au salon</p>
            <Reels items={pick("v15", "v21", "v14")} variant="mini" />
            <Link href="/realisations" className="rz-more">Toutes les réalisations →</Link>
          </div>
        }
      />
    </main>
  );
}
