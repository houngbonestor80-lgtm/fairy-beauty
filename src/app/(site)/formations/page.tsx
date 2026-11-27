import type { Metadata } from "next";
import Link from "next/link";
import Lines from "@/components/Lines";
import PageHead from "@/components/PageHead";
import Reels from "@/components/Reels";
import { FORMATIONS } from "@/lib/formations";
import { pick } from "@/lib/realisations";

export const metadata: Metadata = {
  title: "Formations · Fairy Beauty",
  description: "Formations pratiques en maquillage, ongles et nouage de gele au salon Fairy Beauty à Hevié.",
};

const Arrow = () => <span className="arr" aria-hidden>→</span>;

export default function Formations() {
  return (
    <main>
      <PageHead
        kicker="Formations"
        lines={["Apprends le métier", <em key="e">au salon,</em>, "avec Germyne."]}
        lede="Des formations pratiques, en petit groupe, sur de vraies clientes. Pour te lancer à ton compte ou rejoindre un salon."
      />

      <section className="fcards wrap">
        {FORMATIONS.map((f, i) => (
          <Link key={f.slug} href={`/formations/${f.slug}`} className="fcard" data-up>
            <figure><img src={f.image} alt="" /></figure>
            <span className="fcard-num serif">{String(i + 1).padStart(2, "0")}</span>
            <div className="fcard-body">
              <h2 className="serif">{f.title}</h2>
              <p>{f.line}</p>
              <dl>
                <div><dt className="label">Durée</dt><dd>{f.duration}</dd></div>
                <div><dt className="label">Tarif</dt><dd>{f.price}</dd></div>
              </dl>
              <span className="fcard-go">Voir le programme <Arrow /></span>
            </div>
          </Link>
        ))}
      </section>

      <section className="why wrap">
        <p className="kicker label">Pourquoi ici</p>
        <ol>
          <li data-up><b className="serif">Petits groupes</b><span>Peu d&apos;élèves à la fois : Germyne corrige chaque geste.</span></li>
          <li data-up><b className="serif">Vraies clientes</b><span>Tu pratiques au salon, pas seulement sur des têtes d&apos;étude.</span></li>
          <li data-up><b className="serif">Attestation</b><span>Une attestation à la fin pour montrer ton niveau.</span></li>
        </ol>
      </section>

      <section className="gallery">
        <div className="gallery-head wrap">
          <div>
            <p className="kicker label">Le niveau visé</p>
            <h2 className="big serif" data-reveal>
              <Lines lines={["Voilà ce que", <em key="e">tu apprendras à faire.</em>]} />
            </h2>
          </div>
        </div>
        <Reels items={pick("v20", "v12", "v16", "v17", "v03", "v07")} variant="strip" />
      </section>
    </main>
  );
}
