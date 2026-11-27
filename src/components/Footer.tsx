import Link from "next/link";
import { PAGES, SALON, waLink } from "@/lib/salon";

export default function Footer() {
  return (
    <footer className="foot">
      <p className="mega serif" aria-hidden>
        <span className="line-mask"><span>Fairy <em>Beauty</em></span></span>
      </p>
      <div className="foot-cols">
        <div>
          <h4 className="label">Le site</h4>
          {PAGES.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
        </div>
        <div>
          <h4 className="label">Le salon</h4>
          <span>Quartier {SALON.district}, {SALON.city}</span>
          <span>{SALON.hours}</span>
        </div>
        <div>
          <h4 className="label">Nous joindre</h4>
          {SALON.phones.map((p) => <a key={p} href={`tel:${p.replace(/\s/g, "")}`}>{p}</a>)}
          <a href={waLink("Bonjour Fairy Beauty !")} target="_blank" rel="noreferrer">WhatsApp ↗</a>
        </div>
      </div>
      <div className="foot-bottom">
        <span>© {new Date().getFullYear()} Fairy Beauty · Hevié, Bénin</span>
        <Link href="/admin">Espace salon</Link>
      </div>
    </footer>
  );
}
