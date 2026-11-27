import { getServices } from "@/lib/data";
import { CATEGORIES } from "@/lib/salon";
import { todaySalon } from "@/lib/time";
import NewBookingForm from "./NewBookingForm";

export default async function Nouveau() {
  const services = (await getServices({ all: true })).filter((s) => s.is_active !== false);
  const groups = Object.entries(CATEGORIES)
    .map(([k, c]) => ({ label: c.label, items: services.filter((s) => s.category === k).map((s) => ({ id: s.id, name: s.name, duration: s.duration_min })) }))
    .filter((g) => g.items.length);
  return (
    <>
      <header className="ad-head">
        <p className="ad-kicker">Nouveau rendez-vous</p>
        <h1 className="serif">Une cliente a appelé ? <em>Notez-la ici.</em></h1>
        <p className="ad-sub">Le créneau est bloqué tout de suite sur le site : personne ne pourra le réserver en ligne.</p>
      </header>
      <section className="ad-card ad-narrow">
        <NewBookingForm groups={groups} today={todaySalon()} />
      </section>
    </>
  );
}
