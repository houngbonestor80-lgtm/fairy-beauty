import { getBookings } from "@/lib/data";
import { formatPrice } from "@/lib/salon";
import { addDays, localToDate, salonParts, shortDay, todaySalon } from "@/lib/time";

export default async function Stats() {
  const t = todaySalon();
  const from = addDays(t, -29);
  const list = await getBookings(from, addDays(t, 1));
  const days = Array.from({ length: 30 }, (_, i) => addDays(from, i));
  const per = days.map((d) => ({ d, n: list.filter((b) => b.status !== "cancelled" && salonParts(new Date(b.starts_at)).day === d).length }));
  const max = Math.max(1, ...per.map((p) => p.n));
  const active = list.filter((b) => b.status !== "cancelled");
  const done = list.filter((b) => b.status === "done");
  const noShow = list.filter((b) => b.status === "no_show").length;
  const past = list.filter((b) => b.status === "done" || b.status === "no_show").length;
  const revenue = done.reduce((n, b) => n + (b.price_fcfa ?? 0), 0);
  const online = active.length;
  const top = Object.entries(active.reduce<Record<string, number>>((a, b) => { const k = b.services?.name ?? "?"; a[k] = (a[k] ?? 0) + 1; return a; }, {}))
    .sort((a, b) => b[1] - a[1]).slice(0, 6);
  const topMax = Math.max(1, ...top.map((x) => x[1]));
  const hours = Array.from({ length: 12 }, (_, i) => 8 + i).map((h) => ({ h, n: active.filter((b) => Number(salonParts(new Date(b.starts_at)).time.slice(0, 2)) === h).length }));
  const hMax = Math.max(1, ...hours.map((x) => x.n));

  return (
    <>
      <header className="ad-head">
        <p className="ad-kicker">Statistiques · 30 derniers jours</p>
        <h1 className="serif">Comment va <em>le salon ?</em></h1>
      </header>
      <section className="ad-kpis">
        <div><b>{online}</b><span>rendez-vous</span></div>
        <div><b>{revenue ? formatPrice({ price_fcfa: revenue, price_from: false }) : "—"}</b><span>encaissé (rendez-vous « venue »)</span></div>
        <div><b>{revenue && done.length ? formatPrice({ price_fcfa: Math.round(revenue / done.length), price_from: false }) : "—"}</b><span>panier moyen</span></div>
        <div><b>{past ? Math.round((noShow / past) * 100) + " %" : "—"}</b><span>taux d&apos;absence</span></div>
      </section>
      <section className="ad-card">
        <h2>Rendez-vous par jour</h2>
        <div className="ad-bars" role="img" aria-label="Nombre de rendez-vous par jour sur 30 jours">
          {per.map((p) => (
            <div key={p.d} className={p.d === t ? "today" : ""} title={`${shortDay(localToDate(p.d, "12:00"))} : ${p.n}`}>
              <i style={{ height: `${(p.n / max) * 100}%` }} />
              <small>{Number(p.d.slice(8))}</small>
            </div>
          ))}
        </div>
      </section>
      <div className="ad-cols">
        <section className="ad-card">
          <h2>Prestations les plus demandées</h2>
          {top.length === 0 ? <p className="ad-empty">Pas encore de données.</p> : (
            <ul className="ad-hbars">
              {top.map(([name, n]) => (
                <li key={name}><span>{name}</span><i style={{ width: `${(n / topMax) * 100}%` }} /><b>{n}</b></li>
              ))}
            </ul>
          )}
        </section>
        <section className="ad-card">
          <h2>Heures les plus demandées</h2>
          <div className="ad-bars small">
            {hours.map((x) => (
              <div key={x.h}><i style={{ height: `${(x.n / hMax) * 100}%` }} /><small>{x.h}h</small></div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
