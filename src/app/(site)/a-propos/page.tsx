import type { Metadata } from "next";
import Link from "next/link";
import FounderVideo from "@/components/FounderVideo";
import Lines from "@/components/Lines";
import PageHead from "@/components/PageHead";
import Reels from "@/components/Reels";
import { CERTIFICATIONS } from "@/lib/formations";
import { pick } from "@/lib/realisations";

export const metadata: Metadata = {
  title: "À propos · Fairy Beauty",
  description: "Germyne, esthéticienne passionnée, fondatrice du salon Fairy Beauty à Hevié.",
};

const Arrow = () => <span className="arr" aria-hidden>→</span>;

export default function About() {
  return (
    <main>
      <PageHead
        kicker="À propos"
        lines={["Germyne,", <em key="e">la main derrière</em>, "Fairy Beauty."]}
        lede="Esthéticienne, coiffeuse et maquilleuse : une passion devenue un salon, à Hevié."
        image="/fondatrice/pied-nuit.jpg"
        imageAlt="Germyne, fondatrice de Fairy Beauty"
      />

      <section className="story wrap">
        <p className="story-quote serif" data-up>
          Que chaque cliente reparte avec <em>plus de confiance</em> qu&apos;en arrivant : c&apos;est tout le projet.
        </p>
        <div className="story-cols">
          <p data-up>
            Germyne Reinarde Akoua Houngbo a toujours eu le goût du beau : un teint bien fait, une coiffure qui tient
            toute la fête, un gele noué avec caractère. Cette passion, elle l&apos;a travaillée jusqu&apos;à en faire son
            métier.
          </p>
          <p data-up>
            Elle a ouvert Fairy Beauty à Hevié, dans le quartier Allansankomey, pour offrir aux femmes un endroit où
            l&apos;on prend son temps. Ici, pas de travail à la chaîne : chaque rendez-vous est pensé pour une personne,
            ses goûts et son événement.
          </p>
          <p data-up>
            Aujourd&apos;hui, elle transmet aussi son savoir-faire : ses formations pratiques permettent à d&apos;autres
            femmes de se lancer dans le métier.
          </p>
        </div>
      </section>

      <section className="fgal wrap">
        <div className="fgal-head">
          <p className="kicker label">Germyne en images</p>
          <h2 className="big serif" data-reveal>
            <Lines lines={["Celle qui vous", <em key="e">reçoit au salon.</em>]} />
          </h2>
        </div>
        <div className="fgal-grid">
          <FounderVideo className="fg-video" />
          <figure className="fg-1" data-parallax><img src="/fondatrice/portrait.jpg" alt="Portrait de Germyne" loading="lazy" /></figure>
          <figure className="fg-2" data-parallax><img src="/fondatrice/pied-jardin.jpg" alt="Germyne en tenue wax et gele orange" loading="lazy" /></figure>
          <figure className="fg-3" data-parallax><img src="/fondatrice/noir-blanc.jpg" alt="Germyne en noir et blanc" loading="lazy" /></figure>
          <figure className="fg-4" data-parallax><img src="/fondatrice/pied-nuit.jpg" alt="Germyne avec un éventail rouge" loading="lazy" /></figure>
        </div>
      </section>

      <section className="values wrap">
        <ol>
          <li data-up>
            <span className="serif">01</span>
            <h3 className="serif">Le temps qu&apos;il faut</h3>
            <p>On ne bâcle pas un chignon de mariée. Chaque prestation a sa durée, et elle est respectée.</p>
          </li>
          <li data-up>
            <span className="serif">02</span>
            <h3 className="serif">Du conseil, pas du forcing</h3>
            <p>On regarde votre visage, votre tenue, votre événement, puis on vous propose ce qui vous va.</p>
          </li>
          <li data-up>
            <span className="serif">03</span>
            <h3 className="serif">Des produits sérieux</h3>
            <p>Peau, cheveux, ongles : on travaille avec des produits de qualité et du matériel propre.</p>
          </li>
        </ol>
      </section>

      {CERTIFICATIONS.length > 0 && (
        <section className="certs wrap">
          <p className="kicker label">Attestations & certifications</p>
          <h2 className="big serif" data-reveal>
            <Lines lines={["Formée,", <em key="e">certifiée.</em>]} />
          </h2>
          <ul className="certs-list">
            {CERTIFICATIONS.map((c) => (
              <li key={c.title} data-up>
                {c.image && <img src={c.image} alt={c.title} loading="lazy" />}
                <b className="serif">{c.title}</b>
                {(c.org || c.year) && <span>{[c.org, c.year].filter(Boolean).join(" · ")}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="gallery">
        <div className="gallery-head wrap">
          <div>
            <p className="kicker label">Son travail</p>
            <h2 className="big serif" data-reveal>
              <Lines lines={["Ses clientes", <em key="e">en parlent mieux.</em>]} />
            </h2>
          </div>
          <Link className="btn ghost" href="/realisations">Toutes les réalisations <Arrow /></Link>
        </div>
        <Reels items={pick("v15", "v04", "v10", "v21", "v14", "v22")} variant="strip" />
      </section>
    </main>
  );
}
