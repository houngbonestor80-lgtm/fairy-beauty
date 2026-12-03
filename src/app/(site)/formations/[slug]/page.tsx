import type { Metadata } from "next";
import { share } from "@/lib/og";
import Link from "next/link";
import { notFound } from "next/navigation";
import Lines from "@/components/Lines";
import Reels from "@/components/Reels";
import EntryList from "@/components/EntryList";
import { ATTESTATION_FEE, CERTIFICATE, FORMATIONS, findFormation } from "@/lib/formations";
import { pick } from "@/lib/realisations";
import Inscription from "./Inscription";

export function generateStaticParams() {
  return FORMATIONS.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const f = findFormation(slug);
  if (!f) return {};
  return share(`formation-${f.slug}`, `${f.title} · Fairy Beauty`, f.line);
}

const Arrow = () => <span className="arr" aria-hidden>→</span>;

export default async function FormationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = findFormation(slug);
  if (!f) notFound();
  const others = FORMATIONS.filter((x) => x.slug !== f.slug);
  const facts: [string, string][] = [
    ["Durée", f.duration],
    ["Tarif", f.price],
    ["Attestation", `+ ${ATTESTATION_FEE}`],
    ["Modules", String(f.program.length)],
    ["Lieu", "Au salon, à Hevié"],
    ["À la fin", CERTIFICATE],
  ];

  return (
    <main>
      <header className="ch">
        <div className="ch-text">
          <p className="kicker label">
            <Link href="/formations">Formations</Link> / {f.short}
          </p>
          <h1 className="ph-title serif" data-reveal>
            <Lines lines={["Formation", <em key="e">{f.short}</em>]} />
          </h1>
          <p className="ph-lede" data-up>{f.line}</p>
          <div className="ch-cta" data-up>
            <a href="#inscription" className="btn">S&apos;inscrire <Arrow /></a>
            <a href="#programme" className="btn ghost">Le programme <Arrow /></a>
          </div>
        </div>
        <figure className="ch-img" data-parallax>
          <img src={f.image} alt={f.title} />
        </figure>
      </header>

      <section className="facts2 wrap">
        {facts.map(([k, v]) => (
          <div key={k} data-up>
            <dt className="label">{k}</dt>
            <dd className={k === "Tarif" ? "serif big-price" : ""}>{v}</dd>
          </div>
        ))}
      </section>

      <section className="pitch wrap">
        {f.pitch.map((p, i) => (
          <p key={i} className={i === 0 ? "story-quote serif" : ""} data-up>{p}</p>
        ))}
      </section>

      <section id="programme" className="prog wrap">
        <div className="prog-head">
          <p className="kicker label">Le programme</p>
          <h2 className="big serif" data-reveal>
            <Lines lines={[`${f.program.length} modules,`, <em key="e">beaucoup de pratique.</em>]} />
          </h2>
          <figure className="prog-img" data-parallax><img src={f.image2} alt="" loading="lazy" /></figure>
        </div>
        <ol className="prog-list">
          {f.program.map((m, i) => (
            <li key={m.title} data-up>
              <span className="serif">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="serif">
                  {m.title}
                  {f.added.includes(m.title) && <small className="tag-new label">En plus</small>}
                </h3>
                <p>{m.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="outcomes">
        <div className="wrap">
          <p className="kicker label" style={{ color: "var(--gold-2)" }}>À la fin, tu sais</p>
          <ul>
            {f.outcomes.map((o) => <li key={o} className="serif" data-up>{o}</li>)}
          </ul>
        </div>
      </section>

      <section className="gallery">
        <div className="gallery-head wrap">
          <div>
            <p className="kicker label">Le niveau du salon</p>
            <h2 className="big serif" data-reveal>
              <Lines lines={["Voilà le travail", <em key="e">de Germyne.</em>]} />
            </h2>
          </div>
        </div>
        <Reels items={pick(...f.reels)} variant="strip" />
      </section>

      <EntryList />

      <section id="inscription" className="insc wrap">
        <div>
          <p className="kicker label">Inscription</p>
          <h2 className="big serif" data-reveal>
            <Lines lines={["Réserve ta place", <em key="e">dans la prochaine session.</em>]} />
          </h2>
          <p className="insc-note">Les places sont limitées. Germyne te recontacte sur WhatsApp avec les dates de la prochaine session et les modalités de paiement.</p>
        </div>
        <Inscription formation={f.title} />
      </section>

      <section className="others wrap">
        <p className="kicker label">Les autres formations</p>
        <div className="others-list">
          {others.map((o) => (
            <Link key={o.slug} href={`/formations/${o.slug}`} data-dust>
              <img src={o.image} alt="" loading="lazy" />
              <span className="serif">{o.title}</span>
              <small>{o.duration} · {o.price}</small>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
