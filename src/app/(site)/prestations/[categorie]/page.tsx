import type { Metadata } from "next";
import { share } from "@/lib/og";
import Link from "next/link";
import { notFound } from "next/navigation";
import Lines from "@/components/Lines";
import Reels from "@/components/Reels";
import { getServices } from "@/lib/data";
import { REALISATIONS } from "@/lib/realisations";
import { CATEGORIES, formatDuration, formatPrice, waLink } from "@/lib/salon";

export const revalidate = 300;
const KEYS = Object.keys(CATEGORIES).filter((k) => k !== "formation");

export function generateStaticParams() {
  return KEYS.map((categorie) => ({ categorie }));
}

export async function generateMetadata({ params }: { params: Promise<{ categorie: string }> }): Promise<Metadata> {
  const { categorie } = await params;
  const c = CATEGORIES[categorie];
  if (!c) return {};
  return share(categorie === "formation" ? "formations" : `prestation-${categorie}`, `${c.label} · Fairy Beauty`, c.intro);
}

const Arrow = () => <span className="arr" aria-hidden>→</span>;

export default async function Categorie({ params }: { params: Promise<{ categorie: string }> }) {
  const { categorie } = await params;
  const c = CATEGORIES[categorie];
  if (!c || categorie === "formation") notFound();

  const services = (await getServices()).filter((s) => s.category === categorie);
  const idx = KEYS.indexOf(categorie);
  const next = KEYS[(idx + 1) % KEYS.length];
  const reels = c.reels
    ? REALISATIONS.filter((r) => r.cat === c.reels).slice(0, 8)
    : REALISATIONS.filter((r) => r.kind === "video").slice(idx * 2, idx * 2 + 6);

  return (
    <main>
      <header className="ch">
        <div className="ch-text">
          <p className="kicker label">
            <Link href="/prestations">Prestations</Link> / {String(idx + 1).padStart(2, "0")}
          </p>
          <h1 className="ph-title serif" data-reveal>
            <Lines lines={c.label.includes("&") ? [c.label.split(" & ")[0] + " &", <em key="e">{c.label.split(" & ")[1]}</em>] : [<em key="e">{c.label}</em>]} />
          </h1>
          <p className="ph-lede" data-up>{c.intro}</p>
          <div className="ch-cta" data-up>
            <a href="#tarifs" className="btn">Voir les tarifs <Arrow /></a>
          </div>
        </div>
        <figure className="ch-img" data-parallax>
          <img src={c.image} alt={c.label} />
        </figure>
      </header>

      <section id="tarifs" className="tarifs wrap">
        <div className="tarifs-head">
          <p className="kicker label">Tarifs & durées</p>
          <h2 className="big serif" data-reveal>
            <Lines lines={["Choisissez,", <em key="e">on s&apos;occupe du reste.</em>]} />
          </h2>
        </div>
        <ul className="tarifs-list">
          {services.map((s) => (
            <li key={s.id} data-up>
              <div className="t-main">
                <h3 className="serif">{s.name}</h3>
                {s.description && <p>{s.description}</p>}
              </div>
              <span className="t-dur">{s.bookable ? formatDuration(s.duration_min) : "Sur commande"}</span>
              <span className="t-price serif">{formatPrice(s)}</span>
              {s.bookable ? (
                <Link className="btn" href={`/reserver?service=${s.slug}`}>Réserver <Arrow /></Link>
              ) : (
                <a className="btn ghost" href={waLink(`Bonjour Fairy Beauty, je voudrais des infos sur : ${s.name}.`)} target="_blank" rel="noreferrer">
                  S&apos;informer <Arrow />
                </a>
              )}
            </li>
          ))}
        </ul>
        <p className="tarifs-note">Paiement au salon. Les tarifs peuvent varier selon la longueur des cheveux, les accessoires ou la complexité du modèle.</p>
      </section>

      <section className="tips wrap">
        <figure className="tips-img" data-parallax>
          <img src={c.image2} alt="" loading="lazy" />
        </figure>
        <div>
          <p className="kicker label">À savoir avant de venir</p>
          <ol>
            {c.tips.map((t, i) => (
              <li key={t} data-up><span className="serif">{String(i + 1).padStart(2, "0")}</span>{t}</li>
            ))}
          </ol>
        </div>
      </section>

      {c.feature && (
        <section className="feat wrap">
          <figure className="feat-img" data-up>
            <img src={c.feature.image} alt={`${c.label} : ${c.feature.title} ${c.feature.em}`} loading="lazy" />
          </figure>
          <div className="feat-text">
            <p className="kicker label">{c.label}</p>
            <h2 className="big serif" data-reveal>
              <Lines lines={[c.feature.title, <em key="e">{c.feature.em}</em>]} />
            </h2>
            <p data-up>{c.feature.text}</p>
          </div>
        </section>
      )}

      {c.inspo && c.inspo.length > 0 && (
        <section className="inspo wrap">
          <div className="inspo-head">
            <p className="kicker label">Inspirations</p>
            <h2 className="big serif" data-reveal>
              <Lines lines={["Des idées", <em key="e">pour votre look.</em>]} />
            </h2>
            <p data-up>Montrez-nous le style qui vous plaît : on l&apos;adapte à votre visage et à votre tenue.</p>
          </div>
          <div className={`inspo-grid n${c.inspo.length}`}>
            {c.inspo.map((src, i) => (
              <figure key={src} data-up style={{ ["--d" as string]: `${i * 80}ms` }}>
                <img src={src} alt={`${c.label} : idée de style ${i + 1}`} loading="lazy" />
              </figure>
            ))}
          </div>
          <small className="inspo-note">Photos d&apos;illustration : les réalisations du salon sont dans le book.</small>
        </section>
      )}

      {reels.length > 0 && (
        <section className="gallery">
          <div className="gallery-head wrap">
            <div>
              <p className="kicker label">Réalisations</p>
              <h2 className="big serif" data-reveal>
                <Lines lines={["Sorties", <em key="e">du fauteuil.</em>]} />
              </h2>
            </div>
            <Link className="btn ghost" href="/realisations">Tout le book <Arrow /></Link>
          </div>
          <Reels items={reels} variant="strip" />
        </section>
      )}

      <Link href={`/prestations/${next}`} className="next wrap" data-dust>
        <span className="label">Univers suivant</span>
        <span className="next-name serif">{CATEGORIES[next].label} <Arrow /></span>
      </Link>
    </main>
  );
}
