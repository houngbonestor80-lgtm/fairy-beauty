import type { Metadata } from "next";
import Link from "next/link";
import Lines from "@/components/Lines";
import PageHead from "@/components/PageHead";
import Reels from "@/components/Reels";
import ServicesRail from "@/components/ServicesRail";
import { getServices } from "@/lib/data";
import { pick } from "@/lib/realisations";

export const metadata: Metadata = {
  title: "Prestations · Fairy Beauty",
  description: "Coiffure, maquillage, ongles, soins du visage et du corps, nouage de gele : toutes les prestations du salon Fairy Beauty à Hevié.",
};
export const revalidate = 300;

const Arrow = () => <span className="arr" aria-hidden>→</span>;

export default async function Prestations() {
  const services = await getServices();
  return (
    <main>
      <PageHead
        kicker="Prestations"
        lines={["Choisissez,", <em key="e">réservez en ligne.</em>]}
        lede="Chaque prestation affiche sa durée. Vous choisissez un créneau libre, Germyne confirme sur WhatsApp, et vous réglez au salon."
      />
      <section className="services">
        <ServicesRail services={services} />
      </section>

      <section className="steps wrap">
        <p className="kicker label">Comment ça marche</p>
        <ol>
          <li data-up><b className="serif">1</b><span>Choisissez la prestation et un créneau libre.</span></li>
          <li data-up><b className="serif">2</b><span>Germyne confirme votre rendez-vous sur WhatsApp.</span></li>
          <li data-up><b className="serif">3</b><span>Vous venez au salon et vous réglez sur place.</span></li>
        </ol>
        <Link href="/reserver" className="btn">Réserver maintenant <Arrow /></Link>
      </section>

      <section className="gallery">
        <div className="gallery-head wrap">
          <div>
            <p className="kicker label">En vrai</p>
            <h2 className="big serif" data-reveal>
              <Lines lines={["Ce que ça donne,", <em key="e">au salon.</em>]} />
            </h2>
          </div>
          <Link className="btn ghost" href="/realisations">Voir le book <Arrow /></Link>
        </div>
        <Reels items={pick("v08", "v05", "v17", "v24", "v26", "v01")} variant="strip" />
      </section>
    </main>
  );
}
