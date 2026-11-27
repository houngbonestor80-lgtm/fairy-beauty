import Link from "next/link";
import Lines from "@/components/Lines";
import Metamorphose from "@/components/Metamorphose";
import Reels from "@/components/Reels";
import WaxMark from "@/components/WaxMark";
import { getServices } from "@/lib/data";
import { FORMATIONS } from "@/lib/formations";
import { pick } from "@/lib/realisations";
import { CATEGORIES, SALON } from "@/lib/salon";

export const revalidate = 300;

const Arrow = () => <span className="arr" aria-hidden>→</span>;

export default async function Home() {
  const services = await getServices();
  const cats = Object.entries(CATEGORIES)
    .map(([key, meta]) => ({ key, meta, n: services.filter((s) => s.category === key).length }))
    .filter((c) => c.n > 0 && c.key !== "formation");
  const waxWords = ["Révèle ta beauté", "affirme ta confiance", "Hevié · Allansankomey", "8h – 20h, 7 jours sur 7"];

  return (
    <main>
      {/* ---------- HERO ---------- */}
      <header className="hero">
        <div className="hero-stage">
          <h1 className="hero-word serif" aria-label="Fairy Beauty">
            <span className="l">Fairy</span>
            <span className="r">Beauty</span>
          </h1>
          <div className="hero-frame">
            <img src="/photos/hero-gele.jpg" alt="Femme portant un foulard noué aux couleurs vives" />
          </div>
          <div className="hero-veil" />
          <p className="hero-claim serif">
            <Lines lines={[<>Ton grand jour,</>, <>ta coiffure, ton teint :</>, <em key="e">on s&apos;en occupe.</em>]} />
          </p>
          <div className="hero-meta">
            <p>
              Salon d&apos;esthétique à {SALON.city}, quartier {SALON.district}. Coiffure, maquillage, ongles, soins,
              nouage de gele et formations.
            </p>
            <span className="scroll-hint label"><i /> Défiler</span>
            <p className="tag serif">
              Révèle ta beauté,
              <br />
              <em>affirme ta confiance.</em>
            </p>
          </div>
        </div>
      </header>

      {/* ---------- BANDE WAX ---------- */}
      <div className="wax" aria-hidden>
        <div className="wax-track">
          {[0, 1].map((k) => (
            <div className="wax-item serif it" key={k}>
              {waxWords.concat(waxWords).map((w, i) => (
                <span key={i} style={{ display: "contents" }}>
                  <span>{w}</span>
                  <WaxMark />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <Metamorphose />

      {/* ---------- LE SALON (aperçu) ---------- */}
      <section className="about wrap">
        <figure className="about-photo" data-parallax>
          <img src="/images/germyne.jpg" alt="Germyne, fondatrice de Fairy Beauty" />
          <figcaption>Germyne, fondatrice</figcaption>
        </figure>
        <div className="about-text">
          <p className="kicker label">Le salon</p>
          <h2 className="big serif" data-reveal>
            <Lines lines={["Une seule paire", "de mains, et", <em key="e">toute son attention.</em>]} />
          </h2>
          <p data-up>
            Chez Fairy Beauty, c&apos;est Germyne qui vous reçoit, du premier coup de pinceau à la dernière épingle du
            gele. Un rendez-vous, c&apos;est votre créneau, rien que pour vous.
          </p>
          <div data-up>
            <Link href="/a-propos" className="btn ghost">Découvrir Germyne <Arrow /></Link>
          </div>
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

      {/* ---------- PRESTATIONS (index) ---------- */}
      <section className="index">
        <div className="index-head wrap">
          <p className="kicker label">Prestations</p>
          <h2 className="big serif" data-reveal>
            <Lines lines={["Tout ce qu'on fait,", <em key="e">en un coup d&apos;œil.</em>]} />
          </h2>
        </div>
        <ol className="index-list">
          {cats.map((c, i) => (
            <li key={c.key} data-up>
              <Link href={`/prestations/${c.key}`}>
                <span className="i-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="i-name serif">{c.meta.label}</span>
                <span className="i-line">{c.meta.line}</span>
                <span className="i-n">{c.n} prestation{c.n > 1 ? "s" : ""} →</span>
                <img className="i-img" src={c.meta.image} alt="" loading="lazy" />
              </Link>
            </li>
          ))}
        </ol>
        <div className="wrap index-cta">
          <Link href="/reserver" className="btn">Réserver un créneau <Arrow /></Link>
          <Link href="/prestations" className="btn ghost">Voir les prestations <Arrow /></Link>
        </div>
      </section>

      {/* ---------- FORMATIONS (aperçu) ---------- */}
      <section className="formation">
        <div>
          <p className="kicker label" style={{ color: "var(--gold-2)" }}>Formations</p>
          <h2 className="big serif" data-reveal>
            <Lines lines={["Apprends le métier,", <em key="e">repars experte.</em>]} />
          </h2>
          <p data-up>Des formations pratiques au salon, avec Germyne, pour te lancer à ton compte ou rejoindre un salon.</p>
          <Link className="btn" href="/formations">Voir les formations <Arrow /></Link>
        </div>
        <ol className="serif">
          {FORMATIONS.map((f) => <li key={f.slug}><Link href={`/formations/${f.slug}`}>{f.title}</Link></li>)}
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
    </main>
  );
}
