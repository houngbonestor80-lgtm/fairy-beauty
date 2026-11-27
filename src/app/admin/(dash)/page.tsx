import Link from "next/link";
import { getBookings, getPending, getServices } from "@/lib/data";
import { formatPrice } from "@/lib/salon";
import { addDays, longDate, localToDate, todaySalon } from "@/lib/time";
import BookingRow from "./BookingRow";

export default async function Today() {
  const today = todaySalon();
  const [todays, pending, week, services] = await Promise.all([
    getBookings(today, addDays(today, 1)),
    getPending(),
    getBookings(addDays(today, -6), addDays(today, 1)),
    getServices({ all: true }),
  ]);

  const active = todays.filter((b) => b.status !== "cancelled");
  const doneWeek = week.filter((b) => b.status === "done");
  const revenue = doneWeek.reduce((n, b) => n + (b.price_fcfa ?? 0), 0);
  const top = Object.entries(
    week.filter((b) => b.status !== "cancelled").reduce<Record<string, number>>((acc, b) => {
      const k = b.services?.name ?? "?";
      acc[k] = (acc[k] ?? 0) + 1;
      return acc;
    }, {}),
  ).sort((a, b) => b[1] - a[1])[0];
  const noPrice = services.filter((s) => s.price_fcfa == null && s.is_active !== false).length;

  return (
    <>
      <header className="ad-head">
        <p className="ad-kicker">{longDate(localToDate(today, "12:00"))}</p>
        <h1 className="serif">
          Bonjour Germyne, <em>{active.length === 0 ? "journée libre." : `${active.length} rendez-vous aujourd'hui.`}</em>
        </h1>
      </header>

      <section className="ad-kpis">
        <div><b>{pending.length}</b><span>demandes à confirmer</span></div>
        <div><b>{week.filter((b) => b.status !== "cancelled").length}</b><span>rendez-vous sur 7 jours</span></div>
        <div><b>{revenue ? formatPrice({ price_fcfa: revenue, price_from: false }) : "—"}</b><span>encaissé sur 7 jours</span></div>
        <div><b className="small">{top ? top[0] : "—"}</b><span>prestation la plus demandée</span></div>
      </section>

      {noPrice > 0 && (
        <p className="ad-note">
          {noPrice} prestation{noPrice > 1 ? "s n'ont" : " n'a"} pas encore de prix. Renseignez-les dans <Link href="/admin/prestations">Prestations &amp; prix</Link> pour
          qu&apos;ils s&apos;affichent aux clientes.
        </p>
      )}

      <div className="ad-cols">
        <section className="ad-card">
          <h2>À confirmer</h2>
          {pending.length === 0 ? <p className="ad-empty">Rien en attente.</p> : (
            <ul className="ad-list">{pending.map((b) => <BookingRow key={b.id} b={b} showDate />)}</ul>
          )}
        </section>
        <section className="ad-card">
          <h2>Aujourd&apos;hui</h2>
          {todays.length === 0 ? <p className="ad-empty">Aucun rendez-vous.</p> : (
            <ul className="ad-list">{todays.map((b) => <BookingRow key={b.id} b={b} />)}</ul>
          )}
        </section>
      </div>
    </>
  );
}
