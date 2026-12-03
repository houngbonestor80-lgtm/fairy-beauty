import Link from "next/link";
import { ATTESTATION_AMOUNT, ATTESTATION_FEE, FORMATIONS } from "@/lib/formations";

const fcfa = (n: number) => `${n.toLocaleString("fr-FR").replace(/\u202f|\u00a0/g, " ")} F CFA`;

/** Ce qu'il faut prévoir pour l'entrée en formation : le coût total de chaque formule */
export default function EntryList() {
  return (
    <section className="entry wrap">
      <div className="entry-head">
        <p className="kicker label">À prévoir</p>
        <h2 className="big serif" data-reveal>Pour l&apos;entrée <em>en formation.</em></h2>
        <p className="entry-note" data-up>
          Les frais d&apos;attestation de <b>{ATTESTATION_FEE}</b> s&apos;ajoutent au prix de la formule. L&apos;attestation de formation est remise à la fin.
        </p>
      </div>
      <div className="entry-totals">
        <p className="label">Le coût total, attestation comprise</p>
        <ul>
          {FORMATIONS.map((f) => (
            <li key={f.slug} data-up>
              <Link href={`/formations/${f.slug}`}>
                <span className="et-name serif">{f.title}</span>
                <span className="et-calc">{f.price} + {ATTESTATION_FEE}</span>
                <b className="et-total serif">{fcfa(f.amount + ATTESTATION_AMOUNT)}</b>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
