"use client";

import { waLink } from "@/lib/salon";

/** Le message part sur le WhatsApp du salon, déjà rédigé. */
export default function ContactForm() {
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const msg = String(fd.get("message") ?? "").trim();
    window.open(waLink(`Bonjour Fairy Beauty, je suis ${name}.\n\n${msg}`), "_blank", "noopener");
  }
  return (
    <form className="cform" onSubmit={onSubmit} data-up>
      <h4 className="label">Écrire au salon</h4>
      <label>
        <span>Votre nom</span>
        <input name="name" required minLength={2} autoComplete="name" />
      </label>
      <label>
        <span>Votre message</span>
        <textarea name="message" required rows={4} placeholder="Une question sur une prestation, une formation, un devis pour un mariage…" />
      </label>
      <button className="btn">Envoyer sur WhatsApp <span className="arr">→</span></button>
    </form>
  );
}
