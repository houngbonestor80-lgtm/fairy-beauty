import type { Metadata } from "next";
import { share } from "@/lib/og";
import Link from "next/link";
import Lines from "@/components/Lines";
import PageHead from "@/components/PageHead";
import Reels from "@/components/Reels";
import { getServices } from "@/lib/data";
import { pick } from "@/lib/realisations";
import { CATEGORIES, formatPrice } from "@/lib/salon";

export const metadata: Metadata = share("prestations", "Prestations · Fairy Beauty", "Maquillage, gele, perruques, soins du visage et du corps, ongles, cils : toutes les prestations du salon Fairy Beauty à Hevié.");
export const revalidate = 300;

const Arrow = () => <span className="arr" aria-hidden>→</span>;

export default async function Prestations() {
  const services = await getServices();
  const cats = Object.entries(CATEGORIES)
    .filter(([k]) => k !== "formation")
    .map(([key, c]) => {
      const items = services.filter((s) => s.category === key);
      const min = Math.min(...items.map((s) => s.price_fcfa ?? Infinity));
      return { key, c, n: items.length, from: Number.isFinite(min) ? formatPrice({ price_fcfa: min, price_from: true }) : null };
    })
    .filter((x) => x.n > 0);

  return (
    <main>
      <PageHead
        kicker="Prestations"
        lines={["Huit univers,", <em key="e">une seule adresse.</em>]}
        lede="Choisissez un univers pour voir le détail des prestations, les durées et les tarifs, puis réservez votre créneau en ligne."
      />

      <section className="cats wrap">
        {cats.map(({ key, c, n, from }, i) => (
          <Link key={key} href={`/prestations/${key}`} className={`cat ${i === 0 ? "cat-big" : i === 1 ? "cat-tall" : ""}`} data-holo data-up>
            <figure><img src={c.image} alt="" loading={i < 3 ? "eager" : "lazy"} /></figure>
            <div className="cat-body">
              <span className="cat-num serif">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="serif">{c.label}</h2>
              <p>{c.line}</p>
              <span className="cat-meta">{n} prestation{n > 1 ? "s" : ""}{from ? ` · ${from}` : ""} <Arrow /></span>
            </div>
          </Link>
        ))}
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
