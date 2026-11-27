import { getClosures, getHours } from "@/lib/data";
import { longDate, hhmm, todaySalon } from "@/lib/time";
import { addClosure, deleteClosure, saveHours } from "../../actions";

const NAMES = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
const ORDER = [1, 2, 3, 4, 5, 6, 0];

export default async function Horaires() {
  const [hours, closures] = await Promise.all([getHours(), getClosures()]);
  return (
    <>
      <header className="ad-head">
        <p className="ad-kicker">Horaires & fermetures</p>
        <h1 className="serif">Quand peut-on <em>réserver ?</em></h1>
      </header>

      <section className="ad-card">
        <h2>Semaine type</h2>
        <form action={saveHours} className="ad-hours">
          {ORDER.map((d) => {
            const h = hours.find((x) => x.weekday === d)!;
            return (
              <div key={d} className="ad-hours-r">
                <label><input type="checkbox" name={`open-${d}`} defaultChecked={h.is_open} /> {NAMES[d]}</label>
                <input type="time" name={`from-${d}`} defaultValue={h.open_time.slice(0, 5)} step={1800} />
                <span>→</span>
                <input type="time" name={`to-${d}`} defaultValue={h.close_time.slice(0, 5)} step={1800} />
              </div>
            );
          })}
          <button className="ad-btn">Enregistrer les horaires</button>
        </form>
      </section>

      <section className="ad-card">
        <h2>Bloquer une période</h2>
        <p className="ad-sub">Congés, formation à l&apos;extérieur, mariage à domicile… Plus aucun créneau ne sera proposé sur cette période.</p>
        <form action={addClosure} className="ad-inline">
          <label>Du <input type="date" name="from" required min={todaySalon()} /></label>
          <label>au <input type="date" name="to" min={todaySalon()} /></label>
          <label><input type="checkbox" name="allday" defaultChecked /> journée entière</label>
          <label>de <input type="time" name="fromTime" step={1800} /></label>
          <label>à <input type="time" name="toTime" step={1800} /></label>
          <input name="reason" placeholder="Motif (privé)" />
          <button className="ad-btn">Bloquer</button>
        </form>
        {closures.length > 0 && (
          <ul className="ad-list">
            {closures.map((c) => (
              <li key={c.id} className="ad-bk">
                <div className="ad-bk-main">
                  <b>{longDate(new Date(c.starts_at))} {hhmm(new Date(c.starts_at))} → {longDate(new Date(c.ends_at))} {hhmm(new Date(c.ends_at))}</b>
                  {c.reason && <span>{c.reason}</span>}
                </div>
                <form action={deleteClosure}>
                  <input type="hidden" name="id" value={c.id} />
                  <button className="ad-chip no">Retirer</button>
                </form>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
