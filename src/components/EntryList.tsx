import { ATTESTATION_FEE, ENTRY_ITEMS } from "@/lib/formations";

/** Ce qu'il faut prévoir pour l'entrée en formation (fiche du salon) */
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
      <ul className="entry-list">
        {ENTRY_ITEMS.map((it) => {
          const [k, v] = it.split(" : ");
          return (
            <li key={it} data-up>
              <span className="serif">{k}</span>
              {v && <b>{v}</b>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
