import type { Metadata } from "next";
import { share } from "@/lib/og";
import Link from "next/link";
import Lines from "@/components/Lines";
import PageHead from "@/components/PageHead";
import Reels from "@/components/Reels";
import EntryList from "@/components/EntryList";
import { ATTESTATION_FEE, FORMATIONS } from "@/lib/formations";
import { pick } from "@/lib/realisations";

export const metadata: Metadata = share("formations", "Formations · Fairy Beauty", "Formations de 3 mois, 6 mois et 1 an au salon Fairy Beauty à Hevié : maquillage, foulard, faux cils, perruquerie, soins, onglerie, chignons.");

const Arrow = () => <span className="arr" aria-hidden>→</span>;

export default function Formations() {
  return (
    <main>
      <PageHead
        kicker="Formations"
        lines={["Apprends le métier", <em key="e">au salon,</em>, "avec Germyne."]}
        lede="Trois formules qui s'emboîtent : 3 mois pour les bases, 6 mois pour ajouter l'onglerie, 1 an pour tout maîtriser. Une attestation à la fin."
      />

      <section className="fcards wrap">
        {FORMATIONS.map((f, i) => (
          <Link key={f.slug} href={`/formations/${f.slug}`} className={`fcard${f.featured ? " is-featured" : ""}`} data-up>
            <figure><img src={f.image} alt="" /></figure>
            <span className="fcard-num serif">{String(i + 1).padStart(2, "0")}</span>
            {f.featured && <span className="fcard-badge label">La plus complète</span>}
            <div className="fcard-body">
              <h2 className="serif">{f.title}</h2>
              <p className="fcard-price serif">{f.price}</p>
              <small className="fcard-fee">+ {ATTESTATION_FEE} d&apos;attestation</small>
              <ul className="fcard-mods">
                {i > 0 && <li className="prev">Tout le programme {FORMATIONS[i - 1].short}</li>}
                {(i === 0 ? f.program.map((m) => m.title) : f.added).map((m) => (
                  <li key={m} className={i > 0 ? "new" : ""}>{i > 0 ? "+ " : ""}{m}</li>
                ))}
              </ul>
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

      <EntryList />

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
