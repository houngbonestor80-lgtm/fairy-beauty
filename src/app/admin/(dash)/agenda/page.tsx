import Link from "next/link";
import { getBookings, getHours } from "@/lib/data";
import { addDays, hhmm, localToDate, salonParts, shortDay, toMinutes, todaySalon } from "@/lib/time";
import { STATUS_LABEL } from "../BookingRow";

const START = 8 * 60;
const END = 20 * 60;
const PX = 1.1; // pixels par minute

export default async function Agenda({ searchParams }: { searchParams: Promise<{ semaine?: string }> }) {
  const { semaine } = await searchParams;
  const today = todaySalon();
  const base = semaine && /^\d{4}-\d{2}-\d{2}$/.test(semaine) ? semaine : today;
  const wd = new Date(base + "T00:00:00Z").getUTCDay();
  const monday = addDays(base, wd === 0 ? -6 : 1 - wd);
  const days = Array.from({ length: 7 }, (_, i) => addDays(monday, i));
  const [bookings, hours] = await Promise.all([getBookings(monday, addDays(monday, 7)), getHours()]);

  const minH = Math.min(START, ...hours.filter((h) => h.is_open).map((h) => toMinutes(h.open_time.slice(0, 5))));
  const maxH = Math.max(END, ...hours.filter((h) => h.is_open).map((h) => toMinutes(h.close_time.slice(0, 5))));
  const rows = Array.from({ length: (maxH - minH) / 60 + 1 }, (_, i) => minH + i * 60);

  return (
    <>
      <header className="ad-head row">
        <div>
          <p className="ad-kicker">Agenda</p>
          <h1 className="serif">Semaine du <em>{shortDay(localToDate(monday, "12:00"))}</em></h1>
        </div>
        <div className="ad-filters">
          <Link href={`?semaine=${addDays(monday, -7)}`}>← Précédente</Link>
          <Link href="?">Cette semaine</Link>
          <Link href={`?semaine=${addDays(monday, 7)}`}>Suivante →</Link>
        </div>
      </header>

      <div className="ag" style={{ ["--h" as string]: `${(maxH - minH) * PX}px` }}>
        <div className="ag-hours">
          {rows.map((m) => (
            <span key={m} style={{ top: (m - minH) * PX }}>{String(m / 60).padStart(2, "0")}h</span>
          ))}
        </div>
        {days.map((d) => {
          const h = hours.find((x) => x.weekday === new Date(d + "T00:00:00Z").getUTCDay());
          const list = bookings.filter((b) => salonParts(new Date(b.starts_at)).day === d && b.status !== "cancelled");
          return (
            <div key={d} className={`ag-day ${d === today ? "today" : ""} ${h && !h.is_open ? "closed" : ""}`}>
              <div className="ag-dh">{shortDay(localToDate(d, "12:00"))}</div>
              <div className="ag-col">
                {rows.map((m) => <i key={m} style={{ top: (m - minH) * PX }} />)}
                {list.map((b) => {
                  const s = new Date(b.starts_at);
                  const top = (toMinutes(salonParts(s).time) - minH) * PX;
                  const height = ((new Date(b.ends_at).getTime() - s.getTime()) / 60000) * PX;
                  return (
                    <div key={b.id} className={`ag-ev st-${b.status}`} style={{ top, height }} title={STATUS_LABEL[b.status]}>
                      <b>{hhmm(s)} · {b.client_name}</b>
                      <span>{b.services?.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
