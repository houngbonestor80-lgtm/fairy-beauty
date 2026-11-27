import { getBookings } from "@/lib/data";
import { formatPrice } from "@/lib/salon";
import { addDays, longDate, todaySalon } from "@/lib/time";

export default async function Clientes({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const t = todaySalon();
  const all = await getBookings(addDays(t, -730), addDays(t, 61));
  const map = new Map<string, { name: string; phone: string; visits: number; upcoming: number; spent: number; last?: string; noShow: number; services: Record<string, number> }>();
  const now = new Date().toISOString();
  for (const b of all) {
    const k = b.client_phone;
    const c = map.get(k) ?? { name: b.client_name, phone: k, visits: 0, upcoming: 0, spent: 0, noShow: 0, services: {} };
    c.name = b.client_name;
    if (b.status === "done") { c.visits++; c.spent += b.price_fcfa ?? 0; if (!c.last || b.starts_at > c.last) c.last = b.starts_at; }
    if (b.status === "no_show") c.noShow++;
    if ((b.status === "pending" || b.status === "confirmed") && b.starts_at > now) c.upcoming++;
    const sn = b.services?.name ?? "?";
    if (b.status !== "cancelled") c.services[sn] = (c.services[sn] ?? 0) + 1;
    map.set(k, c);
  }
  const needle = q.trim().toLowerCase();
  const list = [...map.values()]
    .filter((c) => !needle || c.name.toLowerCase().includes(needle) || c.phone.includes(needle.replace(/\s/g, "")))
    .sort((a, b) => b.visits - a.visits || (b.last ?? "").localeCompare(a.last ?? ""));

  return (
    <>
      <header className="ad-head row">
        <div>
          <p className="ad-kicker">Clientes</p>
          <h1 className="serif">{map.size} <em>clientes</em></h1>
        </div>
        <form className="ad-inline" role="search">
          <input name="q" defaultValue={q} placeholder="Nom ou téléphone" aria-label="Rechercher une cliente" />
          <button className="ad-btn">Chercher</button>
        </form>
      </header>
      <section className="ad-card">
        {list.length === 0 ? <p className="ad-empty">Aucune cliente pour l&apos;instant. Elles apparaîtront ici dès les premières réservations.</p> : (
          <div className="ad-table">
            <div className="ad-tr ad-th"><span>Cliente</span><span>Venues</span><span>À venir</span><span>Dépensé</span><span>Dernière visite</span><span>Préférée</span><span /></div>
            {list.map((c) => {
              const fav = Object.entries(c.services).sort((a, b) => b[1] - a[1])[0]?.[0];
              const wa = c.phone.replace(/^\+/, "");
              return (
                <div className="ad-tr" key={c.phone}>
                  <span><b>{c.name}</b><small>{c.phone}{c.noShow ? ` · ${c.noShow} absence${c.noShow > 1 ? "s" : ""}` : ""}</small></span>
                  <span>{c.visits}</span>
                  <span>{c.upcoming || "—"}</span>
                  <span>{c.spent ? formatPrice({ price_fcfa: c.spent, price_from: false }) : "—"}</span>
                  <span>{c.last ? longDate(new Date(c.last)) : "—"}</span>
                  <span>{fav ?? "—"}</span>
                  <span><a className="ad-chip" href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer">WhatsApp</a></span>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
