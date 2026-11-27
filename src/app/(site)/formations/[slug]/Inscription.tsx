"use client";

import { waLink } from "@/lib/salon";

/** La demande d'inscription part sur le WhatsApp du salon, déjà rédigée. */
export default function Inscription({ formation }: { formation: string }) {
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) ?? "").trim();
    const lines = [
      `Bonjour Fairy Beauty, je souhaite m'inscrire à la formation « ${formation} ».`,
      "",
      `Nom : ${v("name")}`,
      `Téléphone : ${v("phone")}`,
      `Niveau : ${v("level")}`,
      v("message") ? `\n${v("message")}` : "",
    ];
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
  }
  return (
    <form className="cform" onSubmit={onSubmit}>
      <label>
        <span>Nom et prénom</span>
        <input name="name" required minLength={2} autoComplete="name" />
      </label>
      <label>
        <span>Téléphone / WhatsApp</span>
        <input name="phone" required inputMode="tel" autoComplete="tel" placeholder="+229 …" />
      </label>
      <label>
        <span>Ton niveau</span>
        <select name="level" defaultValue="Débutante">
          <option>Débutante</option>
          <option>J&apos;ai déjà quelques bases</option>
          <option>Je travaille déjà dans le métier</option>
        </select>
      </label>
      <label>
        <span>Une question ? (facultatif)</span>
        <textarea name="message" rows={3} />
      </label>
      <button className="btn">Envoyer ma demande sur WhatsApp <span className="arr">→</span></button>
    </form>
  );
}
