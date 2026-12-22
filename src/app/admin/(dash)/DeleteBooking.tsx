"use client";

import { deleteBooking } from "../actions";

export default function DeleteBooking({ id, name, when }: { id: string; name: string; when: string }) {
  return (
    <form
      action={deleteBooking}
      onSubmit={(e) => {
        if (!window.confirm(`Supprimer définitivement le rendez-vous de ${name} (${when}) ?\n\nIl disparaîtra aussi des statistiques et de la fiche cliente. Cette action est irréversible.`)) {
          e.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button className="ad-chip no" aria-label={`Supprimer le rendez-vous de ${name}`}>Supprimer</button>
    </form>
  );
}
