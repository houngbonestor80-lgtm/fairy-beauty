import Link from "next/link";
import { getBookings, type Booking } from "@/lib/data";
import { addDays, todaySalon } from "@/lib/time";
import BookingRow, { STATUS_LABEL } from "../BookingRow";

export default async function Reservations({ searchParams }: { searchParams: Promise<{ vue?: string; statut?: string }> }) {
  const { vue = "avenir", statut } = await searchParams;
  const today = todaySalon();
  const list = vue === "passees" ? await getBookings(addDays(today, -60), today) : await getBookings(today, addDays(today, 61));
  const shown = (statut ? list.filter((b) => b.status === statut) : list).sort((a, b) =>
    vue === "passees" ? b.starts_at.localeCompare(a.starts_at) : a.starts_at.localeCompare(b.starts_at),
  );

  const q = (o: Record<string, string | undefined>) => {
    const p = new URLSearchParams();
    const merged = { vue, statut, ...o };
    Object.entries(merged).forEach(([k, v]) => v && p.set(k, v));
    return `?${p}`;
  };

  return (
    <>
      <header className="ad-head">
        <p className="ad-kicker">Réservations</p>
        <h1 className="serif">{shown.length} <em>{vue === "passees" ? "passées (60 j)" : "à venir"}</em></h1>
      </header>
      <div className="ad-filters">
        <Link className={vue === "avenir" ? "on" : ""} href={q({ vue: "avenir" })}>À venir</Link>
        <Link className={vue === "passees" ? "on" : ""} href={q({ vue: "passees" })}>Passées</Link>
        <span className="sep" />
        <Link className={!statut ? "on" : ""} href={q({ statut: "" })}>Tous</Link>
        {(Object.keys(STATUS_LABEL) as Booking["status"][]).map((s) => (
          <Link key={s} className={statut === s ? "on" : ""} href={q({ statut: s })}>{STATUS_LABEL[s]}</Link>
        ))}
      </div>
      <section className="ad-card">
        {shown.length === 0 ? <p className="ad-empty">Aucune réservation.</p> : (
          <ul className="ad-list">{shown.map((b) => <BookingRow key={b.id} b={b} showDate />)}</ul>
        )}
      </section>
    </>
  );
}
