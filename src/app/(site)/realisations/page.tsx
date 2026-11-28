import type { Metadata } from "next";
import Link from "next/link";
import Reels from "@/components/Reels";
import { REALISATIONS } from "@/lib/realisations";
import { waLink } from "@/lib/salon";

export const metadata: Metadata = {
  title: "Réalisations · Fairy Beauty",
  description: "Perruques, geles et maquillages réalisés par Germyne au salon Fairy Beauty, à Hevié.",
  openGraph: { images: ["/realisations/p01.jpg"] },
};

export default function Page() {
  const videos = REALISATIONS.filter((r) => r.kind === "video").length;
  return (
    <main className="rp">
      <header className="rp-head">
        <p className="kicker label">Réalisations</p>
        <h1 className="serif rp-title">
          Le <em>book</em>
          <span className="rp-count">{videos} vidéos, tournées au salon</span>
        </h1>
        <p className="rp-lede">
          Ce sont les vraies clientes de Germyne, filmées au salon à Hevié. Touchez une vidéo pour la voir en grand,
          avec le son.
        </p>
      </header>

      <section className="rp-grid">
        <Reels items={REALISATIONS} filters />
      </section>

      <section className="rp-cta">
        <h2 className="big serif">
          Un style vous plaît ? <em>Réservez-le.</em>
        </h2>
        <div className="rp-cta-btns">
          <Link href="/reserver" className="btn">Réserver en ligne <span className="arr">→</span></Link>
          <a className="btn ghost" href={waLink("Bonjour Fairy Beauty ! J'ai vu une réalisation sur le site, je voudrais la même.")} target="_blank" rel="noreferrer">
            Envoyer une photo sur WhatsApp <span className="arr">→</span>
          </a>
        </div>
      </section>

    </main>
  );
}
