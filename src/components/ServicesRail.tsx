import Link from "next/link";
import { CATEGORIES, formatDuration, formatPrice, waLink, type Service } from "@/lib/salon";

/** Catalogue complet en panneaux (défilement horizontal piloté par le scroll sur desktop) */
export default function ServicesRail({ services }: { services: Service[] }) {
  const groups = Object.entries(CATEGORIES)
    .map(([key, meta]) => ({ key, meta, items: services.filter((s) => s.category === key) }))
    .filter((g) => g.items.length);

  return (
    <div className="hscroll">
      <div className="hscroll-track">
        {groups.map((g, i) => (
          <article className="panel" key={g.key} id={g.key}>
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
                    <span className="n">
                      {s.name}
                      <small>{formatPrice(s)}</small>
                    </span>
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
  );
}
