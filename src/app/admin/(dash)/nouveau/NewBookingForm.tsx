"use client";

import Link from "next/link";
import { useActionState } from "react";
import { createBookingAdmin, type NewBookingState } from "../../actions";

type Group = { label: string; items: { id: string; name: string; duration: number }[] };

export default function NewBookingForm({ groups, today }: { groups: Group[]; today: string }) {
  const [state, action, pending] = useActionState<NewBookingState, FormData>(createBookingAdmin, {});
  if (state.ok)
    return (
      <div className="ad-success">
        <p className="serif">Rendez-vous enregistré ✓</p>
        <p>Référence <b>{state.ref}</b></p>
        <div className="ad-inline">
          <Link className="ad-btn" href="/admin/nouveau">Saisir un autre rendez-vous</Link>
          <Link className="ad-chip" href="/admin/agenda">Voir l&apos;agenda</Link>
        </div>
      </div>
    );
  return (
    <form action={action} className="ad-form">
      <label className="full">
        <span>Prestation</span>
        <select name="service" required defaultValue="">
          <option value="" disabled>Choisir…</option>
          {groups.map((g) => (
            <optgroup key={g.label} label={g.label}>
              {g.items.map((s) => <option key={s.id} value={s.id}>{s.name} · {s.duration} min</option>)}
            </optgroup>
          ))}
        </select>
      </label>
      <label><span>Jour</span><input type="date" name="day" required min={today} defaultValue={today} /></label>
      <label><span>Heure</span><input type="time" name="time" required step={900} /></label>
      <label><span>Nom de la cliente</span><input name="name" required minLength={2} /></label>
      <label><span>Téléphone</span><input name="phone" required inputMode="tel" placeholder="+229 …" /></label>
      <label className="full"><span>Note (facultatif)</span><textarea name="note" rows={2} placeholder="Ex. : apporte sa perruque, essai mariée…" /></label>
      <label className="full ad-check">
        <input type="checkbox" name="status" value="pending" /> À confirmer plus tard (sinon : confirmé directement)
      </label>
      {state.error && <p className="ad-err full">{state.error}</p>}
      <button className="ad-btn full" disabled={pending}>{pending ? "Enregistrement…" : "Enregistrer le rendez-vous"}</button>
    </form>
  );
}
