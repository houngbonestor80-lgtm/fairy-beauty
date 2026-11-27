import { getServices } from "@/lib/data";
import { CATEGORIES } from "@/lib/salon";
import { addService, updateService } from "../../actions";

export default async function Prestations() {
  const services = await getServices({ all: true });
  return (
    <>
      <header className="ad-head">
        <p className="ad-kicker">Prestations & prix</p>
        <h1 className="serif">{services.length} <em>prestations</em></h1>
        <p className="ad-sub">La durée sert à calculer les créneaux libres. Laissez le prix vide pour afficher « Prix au salon ».</p>
      </header>

      {Object.entries(CATEGORIES).map(([key, cat]) => {
        const list = services.filter((s) => s.category === key);
        if (!list.length) return null;
        return (
          <section className="ad-card" key={key}>
            <h2>{cat.label}</h2>
            <div className="ad-svc">
              <div className="ad-svc-h">
                <span>Nom</span><span>Durée (min)</span><span>Prix (F CFA)</span><span>« dès »</span><span>En ligne</span><span>Visible</span><span />
              </div>
              {list.map((s) => (
                <form key={s.id} action={updateService} className="ad-svc-r">
                  <input type="hidden" name="id" value={s.id} />
                  <input type="hidden" name="description" value={s.description ?? ""} />
                  <input name="name" defaultValue={s.name} aria-label="Nom" />
                  <input name="duration" type="number" min={10} max={600} step={5} defaultValue={s.duration_min} aria-label="Durée" />
                  <input name="price" inputMode="numeric" defaultValue={s.price_fcfa ?? ""} placeholder="—" aria-label="Prix" />
                  <input name="price_from" type="checkbox" defaultChecked={s.price_from} aria-label="À partir de" />
                  <input name="bookable" type="checkbox" defaultChecked={s.bookable} aria-label="Réservable en ligne" />
                  <input name="is_active" type="checkbox" defaultChecked={s.is_active !== false} aria-label="Visible sur le site" />
                  <button className="ad-chip">Enregistrer</button>
                </form>
              ))}
            </div>
          </section>
        );
      })}

      <section className="ad-card">
        <h2>Ajouter une prestation</h2>
        <form action={addService} className="ad-inline">
          <input name="name" placeholder="Nom de la prestation" required />
          <select name="category">
            {Object.entries(CATEGORIES).map(([k, c]) => <option key={k} value={k}>{c.label}</option>)}
          </select>
          <input name="duration" type="number" min={10} step={5} defaultValue={60} aria-label="Durée en minutes" />
          <button className="ad-btn">Ajouter</button>
        </form>
      </section>
    </>
  );
}
