import type { Metadata } from "next";
import Lines from "@/components/Lines";
import PageHead from "@/components/PageHead";
import Reels from "@/components/Reels";
import { FORMATIONS } from "@/lib/formations";
import { pick } from "@/lib/realisations";
import { waLink } from "@/lib/salon";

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

      <section className="forms wrap">
        {FORMATIONS.map((f, i) => {
          const facts = [
            ["Durée", f.duration],
            ["Horaires", f.schedule],
            ["Tarif", f.price],
            ["À la fin", f.certificate],
            ["Prérequis", f.prerequisites],
          ].filter(([, v]) => v) as [string, string][];
          return (
            <article className="form-row" key={f.slug} id={f.slug}>
              <figure className="form-img" data-parallax>
                <img src={f.image} alt={f.title} loading="lazy" />
              </figure>
              <div className="form-body">
                <span className="form-num serif">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="serif" data-up>{f.title}</h2>
                <p data-up>{f.line}</p>
                {facts.length > 0 && (
                  <dl className="form-facts" data-up>
                    {facts.map(([k, v]) => (
                      <div key={k}><dt className="label">{k}</dt><dd>{v}</dd></div>
                    ))}
                  </dl>
                )}
                {f.program && f.program.length > 0 && (
                  <ul className="form-prog" data-up>
                    {f.program.map((m) => <li key={m}>{m}</li>)}
                  </ul>
                )}
                <a
                  className="btn"
                  data-up
                  href={waLink(`Bonjour Fairy Beauty, je suis intéressée par la formation « ${f.title} ». Pouvez-vous m'envoyer le programme, les dates et le tarif ?`)}
                  target="_blank"
                  rel="noreferrer"
                >
                  {facts.length ? "S'inscrire sur WhatsApp" : "Recevoir le programme"} <Arrow />
                </a>
              </div>
            </article>
          );
        })}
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
