import Link from "next/link";

export default function SiteNav({ home = false }: { home?: boolean }) {
  const p = home ? "" : "/";
  return (
    <>
      <nav className="nav" aria-label="Navigation principale">
        <Link href="/" className="brand serif">
          Fairy <em>Beauty</em>
        </Link>
        <ul>
          <li><a href={`${p}#salon`}>Le salon</a></li>
          <li><a href={`${p}#prestations`}>Prestations</a></li>
          <li><Link href="/realisations">Réalisations</Link></li>
          <li><a href={`${p}#formations`}>Formations</a></li>
          <li><a href={`${p}#venir`}>Venir</a></li>
        </ul>
        <span style={{ width: 160 }} />
      </nav>
      <Link href="/reserver" className="btn nav-cta">
        Réserver <span className="arr" aria-hidden>→</span>
      </Link>
    </>
  );
}
