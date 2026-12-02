import Link from "next/link";
import FairyHero from "@/components/FairyHero";
import FounderVideo from "@/components/FounderVideo";
import Lines from "@/components/Lines";
import Manifesto from "@/components/Manifesto";
import Enchantement from "@/components/Enchantement";
import Metamorphose from "@/components/Metamorphose";
import Reels from "@/components/Reels";
import { getServices } from "@/lib/data";
import { ATTESTATION_FEE, FORMATIONS } from "@/lib/formations";
import { pick } from "@/lib/realisations";
import { CATEGORIES } from "@/lib/salon";

export const revalidate = 300;

const Arrow = () => <span className="arr" aria-hidden>→</span>;

export default async function Home() {
  const services = await getServices();
  const cats = Object.entries(CATEGORIES)
    .map(([key, meta]) => ({ key, meta, n: services.filter((s) => s.category === key).length }))
    .filter((c) => c.n > 0 && c.key !== "formation");

  return (
    <main>
      <FairyHero />

      <div className="day">
      <Manifesto />

      <Metamorphose />

      {/* ---------- LA FONDATRICE (présentation) ---------- */}
      <section className="founder wrap">
        <div className="founder-text">
          <p className="kicker label">La fondatrice</p>
          <h2 className="big serif" data-reveal>
            <Lines lines={["Germyne,", "une seule paire de mains,", <em key="e">toute son attention.</em>]} />
          </h2>
          <p data-up>
            Chez Fairy Beauty, c&apos;est Germyne qui vous reçoit, du premier coup de pinceau à la dernière épingle du
            gele. Maquillage, nouage, perruques : elle fait tout elle-même, et elle le fait avec passion.
          </p>
          <div className="founder-cta" data-up>
            <Link href="/a-propos" className="btn">Découvrir son histoire <Arrow /></Link>
          </div>
        </div>
        <div className="founder-collage">
          <FounderVideo className="fc-video" />
          <figure className="fc-a" data-speed="-6"><img src="/fondatrice/portrait.jpg" alt="Portrait de Germyne" loading="lazy" /></figure>
          <figure className="fc-b" data-speed="8"><img src="/fondatrice/pied-jardin.jpg" alt="Germyne en tenue wax et gele" loading="lazy" /></figure>
          <span className="fc-tag serif" aria-hidden>Germyne</span>
        </div>
      </section>

      {/* ---------- RÉALISATIONS ---------- */}
      <section className="gallery">
        <div className="gallery-head wrap">
          <div>
            <p className="kicker label">Réalisations</p>
            <h2 className="big serif" data-reveal>
              <Lines lines={["Sorties du salon,", <em key="e">filmées sur place.</em>]} />
            </h2>
          </div>
          <Link className="btn ghost" href="/realisations">Voir tout le book <Arrow /></Link>
        </div>
        <Reels items={pick("v16", "v03", "v20", "v07", "p01", "v12", "v17", "v09")} variant="strip" />
      </section>

      {/* ---------- PRESTATIONS : cartes holographiques ---------- */}
      <section className="spells wrap">
        <p className="kicker label">Les univers</p>
        <h2 className="big serif" data-reveal>
          <Lines lines={["Choisissez votre", <em key="e">sortilège.</em>]} />
        </h2>
        <div className="spells-grid">
          {cats.map((c, i) => (
            <Link key={c.key} href={`/prestations/${c.key}`} className="spell" data-holo data-up>
              <img src={c.meta.image} alt="" loading="lazy" />
              <span className="spell-txt">
                <small>{String(i + 1).padStart(2, "0")}</small>
                <b className="serif">{c.meta.label}</b>
                <span>{c.n} prestation{c.n > 1 ? "s" : ""} →</span>
              </span>
            </Link>
          ))}
        </div>
        <div className="index-cta">
          <Link href="/reserver" className="btn">Réserver un créneau <Arrow /></Link>
          <Link href="/prestations" className="btn ghost">Toutes les prestations <Arrow /></Link>
        </div>
      </section>

      {/* ---------- FORMATIONS (aperçu) ---------- */}
      <Enchantement />

      <section className="formation">
        <div>
          <p className="kicker label" style={{ color: "var(--gold-2)" }}>Formations</p>
          <h2 className="big serif" data-reveal>
            <Lines lines={["Apprends le métier,", <em key="e">repars experte.</em>]} />
          </h2>
          <p data-up>Trois formules au salon, avec Germyne : 3 mois pour les bases, 6 mois pour ajouter l&apos;onglerie, 1 an pour tout maîtriser. Une attestation de formation à la fin ({ATTESTATION_FEE} de frais d&apos;attestation).</p>
          <Link className="btn" href="/formations">Voir les formations <Arrow /></Link>
        </div>
        <ol className="serif">
          {FORMATIONS.map((f) => (
            <li key={f.slug}>
              <Link href={`/formations/${f.slug}`} className="hf">
                <span className="hf-top">
                  <b>{f.title}</b>
                  <span className="hf-price">{f.price}</span>
                </span>
                <small>{f.program.length} modules{f.featured ? " · la plus complète" : ""}</small>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- CONTACT (aperçu) ---------- */}
      <section className="visit">
        <p className="kicker label">Venir au salon</p>
        <h2 className="big serif" data-reveal>
          <Lines lines={["On vous attend à Hevié,", <em key="e">tous les jours de 8h à 20h.</em>]} />
        </h2>
        <div className="index-cta" data-up>
          <Link href="/contact" className="btn">Adresse & contact <Arrow /></Link>
        </div>
      </section>
      </div>
    </main>
  );
}
