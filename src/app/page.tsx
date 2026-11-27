import Link from "next/link";
import Motion from "@/components/Motion";
import Lines from "@/components/Lines";
import WaxMark from "@/components/WaxMark";
import { getServices } from "@/lib/data";
import { CATEGORIES, SALON, formatDuration, waLink } from "@/lib/salon";

export const revalidate = 300;

const Arrow = () => <span className="arr" aria-hidden>→</span>;

export default async function Home() {
  const services = await getServices();
  const groups = Object.entries(CATEGORIES)
    .map(([key, meta]) => ({ key, meta, items: services.filter((s) => s.category === key) }))
    .filter((g) => g.items.length);

  const waxWords = ["Révèle ta beauté", "affirme ta confiance", "Hevié · Allansankomey", "8h – 20h, 7 jours sur 7"];

  return (
    <main>
      <Motion />

      <nav className="nav" aria-label="Navigation principale">
        <Link href="/" className="brand serif">
          Fairy <em>Beauty</em>
        </Link>
        <ul>
          <li><a href="#salon">Le salon</a></li>
          <li><a href="#prestations">Prestations</a></li>
          <li><a href="#galerie">Galerie</a></li>
          <li><a href="#formations">Formations</a></li>
          <li><a href="#venir">Venir</a></li>
        </ul>
        <span style={{ width: 160 }} />
      </nav>
      <Link href="/reserver" className="btn nav-cta">
        Réserver <Arrow />
      </Link>

      {/* ---------- HERO ---------- */}
      <header className="hero">
        <div className="hero-stage">
          <h1 className="hero-word serif" aria-label="Fairy Beauty">
            <span className="l">Fairy</span>
            <span className="r">Beauty</span>
          </h1>
          <div className="hero-frame">
            <img src="/images/maquillage-mariage.jpg" alt="Mariée maquillée et coiffée d'un gele rouge par Fairy Beauty" />
          </div>
          <div className="hero-veil" />
          <p className="hero-claim serif">
            <Lines lines={[<>Ton grand jour,</>, <>tes mains, ton teint :</>, <em key="e">on s&apos;en occupe.</em>]} />
          </p>
          <div className="hero-meta">
            <p>
              Salon d&apos;esthétique à {SALON.city}, quartier {SALON.district}. Maquillage, ongles, soins, nouage de
              gele et formations certifiantes.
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

      {/* ---------- LE SALON ---------- */}
      <section id="salon" className="about wrap">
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
            Chez Fairy Beauty, c&apos;est Germyne qui vous reçoit, du premier coup de pinceau au dernier coup de lime. Pas
            de chaîne, pas de cliente pressée : un rendez-vous, c&apos;est votre créneau, rien que pour vous.
          </p>
          <p data-up>
            Mariages, baptêmes, sorties ou simple envie de se faire du bien : on prépare la peau, on sublime le regard, on
            noue le gele qui fera tourner les têtes.
          </p>
          <div className="facts" data-up>
            <div><b className="serif">7/7</b><span>ouvert tous les jours</span></div>
            <div><b className="serif">8h–20h</b><span>sur rendez-vous</span></div>
            <div><b className="serif">8</b><span>univers de soins</span></div>
          </div>
        </div>
      </section>

      {/* ---------- PRESTATIONS ---------- */}
      <section id="prestations" className="services">
        <div className="services-head">
          <div>
            <p className="kicker label">Prestations</p>
            <h2 className="big serif" data-reveal>
              <Lines lines={["Choisissez,", <em key="e">réservez en ligne.</em>]} />
            </h2>
          </div>
          <p data-up>
            Chaque prestation affiche sa durée. Vous choisissez un créneau libre, Germyne confirme sur WhatsApp, et vous
            réglez au salon.
          </p>
        </div>
        <div className="hscroll">
          <div className="hscroll-track">
            {groups.map((g, i) => (
              <article className="panel" key={g.key}>
                <div className="panel-img">
                  <img src={g.meta.image} alt={g.meta.label} loading="lazy" />
                  <span className="panel-num serif">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="panel-body">
                  <h3 className="serif">{g.meta.label}</h3>
                  <p>{g.meta.line}</p>
                  <ul className="plist">
                    {g.items.map((s) => (
                      <li key={s.id}>
                        <span className="n">{s.name}</span>
                        <span className="d">{formatDuration(s.duration_min)}</span>
                        {s.bookable ? (
                          <Link href={`/reserver?service=${s.slug}`}>Réserver</Link>
                        ) : (
                          <a className="ask" href={waLink(`Bonjour Fairy Beauty, je voudrais des infos sur : ${s.name}.`)} target="_blank" rel="noreferrer">
                            S&apos;informer
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- GALERIE ---------- */}
      <section id="galerie" className="gallery wrap">
        <div className="gallery-head">
          <div>
            <p className="kicker label">Galerie</p>
            <h2 className="big serif" data-reveal>
              <Lines lines={["Sorti du salon,", <em key="e">vu en ville.</em>]} />
            </h2>
          </div>
          <a className="btn ghost" href={waLink("Bonjour Fairy Beauty ! J'ai vu vos réalisations sur le site.")} target="_blank" rel="noreferrer">
            Plus de photos sur WhatsApp <Arrow />
          </a>
        </div>
        <div className="gallery-grid">
          {[
            ["g1", "/images/maquillage-glam.jpg", "Maquillage glam"],
            ["g2", "/images/manucure-french.jpg", "French mains & pieds"],
            ["g3", "/images/nail-art.jpg", "Nail art"],
            ["g4", "/images/soin-visage.jpg", "Soin du visage"],
            ["g5", "/images/maquillage-mariage.jpg", "Mariée & gele"],
            ["g6", "/images/pinceaux.jpg", "Make-up"],
            ["g7", "/images/pedicure.jpg", "Pédicure"],
          ].map(([c, src, cap]) => (
            <figure className={`g ${c}`} key={c} data-parallax>
              <img src={src} alt={cap} loading="lazy" />
              <figcaption>{cap}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ---------- FORMATIONS ---------- */}
      <section id="formations" className="formation">
        <div>
          <p className="kicker label" style={{ color: "var(--gold-2)" }}>Formations certifiantes</p>
          <h2 className="big serif" data-reveal>
            <Lines lines={["Apprends le métier,", <em key="e">repars experte.</em>]} />
          </h2>
          <p data-up>
            Des formations pratiques, sur de vraies clientes, avec un certificat à la clé. Pour te lancer à ton compte ou
            rejoindre un salon.
          </p>
          <a className="btn" href={waLink("Bonjour Fairy Beauty, je voudrais m'inscrire à une formation.")} target="_blank" rel="noreferrer">
            Demander le programme <Arrow />
          </a>
        </div>
        <ol className="serif">
          <li>Maquillage professionnel</li>
          <li>Manucure, pédicure & faux ongles</li>
          <li>Nouage de gele et foulard</li>
        </ol>
      </section>

      {/* ---------- VENIR ---------- */}
      <section id="venir" className="visit">
        <p className="kicker label">Venir au salon</p>
        <h2 className="big serif" data-reveal>
          <Lines lines={["On vous attend à Hevié,", <em key="e">tous les jours de 8h à 20h.</em>]} />
        </h2>
        <div className="visit-grid" data-up>
          <div>
            <h4 className="label">Adresse</h4>
            <a href="https://www.google.com/maps/search/?api=1&query=Allansankomey+Hevi%C3%A9+B%C3%A9nin" target="_blank" rel="noreferrer">
              Quartier {SALON.district}
              <br />
              {SALON.city}, Bénin ↗
            </a>
          </div>
          <div>
            <h4 className="label">Téléphone</h4>
            {SALON.phones.map((p) => (
              <a key={p} href={`tel:${p.replace(/\s/g, "")}`}>{p}</a>
            ))}
          </div>
          <div>
            <h4 className="label">Rendez-vous</h4>
            <Link href="/reserver">Réserver en ligne →</Link>
            <a href={waLink("Bonjour Fairy Beauty, je souhaite prendre rendez-vous.")} target="_blank" rel="noreferrer">
              Écrire sur WhatsApp ↗
            </a>
          </div>
        </div>
      </section>

      <footer className="foot">
        <p className="mega serif" aria-hidden>
          <span className="line-mask"><span>Fairy <em>Beauty</em></span></span>
        </p>
        <span>© {new Date().getFullYear()} Fairy Beauty · Hevié, Bénin</span>
        <Link href="/admin">Espace salon</Link>
      </footer>
    </main>
  );
}
