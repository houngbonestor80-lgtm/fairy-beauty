"use client";

import { useState } from "react";
import { FORMATIONS } from "@/lib/formations";
import { waLink } from "@/lib/salon";

const INTENTS = [
  { key: "rdv", label: "Un rendez-vous" },
  { key: "event", label: "Un mariage, un événement" },
  { key: "formation", label: "Une formation" },
  { key: "perruque", label: "Une perruque sur commande" },
  { key: "autre", label: "Autre chose" },
] as const;
type Intent = (typeof INTENTS)[number]["key"];

/** Formulaire guidé : la cliente choisit ce qu'elle veut, le message part tout rédigé sur WhatsApp. */
export default function ContactForm() {
  const [intent, setIntent] = useState<Intent>("rdv");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) ?? "").trim();
    const label = INTENTS.find((i) => i.key === intent)!.label.toLowerCase();
    const lines = [`Bonjour Fairy Beauty, je suis ${v("name")}. Je vous écris pour ${label}.`, ""];
    if (intent === "event") {
      lines.push(`Type d'événement : ${v("event")}`, `Date : ${v("date") || "à préciser"}`, `Nombre de personnes à préparer : ${v("people") || "à préciser"}`);
    }
    if (intent === "formation") lines.push(`Formule : ${v("formule")}`);
    if (intent === "rdv") lines.push(`Jour souhaité : ${v("date") || "à préciser"}`);
    if (v("message")) lines.push("", v("message"));
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
  }

  return (
    <form className="cform cform-guided" onSubmit={onSubmit}>
      <fieldset className="intents">
        <legend className="label">Vous voulez…</legend>
        {INTENTS.map((i) => (
          <button
            type="button"
            key={i.key}
            className={`chip ${intent === i.key ? "on" : ""}`}
            aria-pressed={intent === i.key}
            onClick={() => setIntent(i.key)}
          >
            {i.label}
          </button>
        ))}
      </fieldset>

      <label>
        <span>Votre nom</span>
        <input name="name" required minLength={2} autoComplete="name" />
      </label>

      {intent === "rdv" && (
        <label>
          <span>Jour souhaité (facultatif)</span>
          <input name="date" type="date" />
        </label>
      )}

      {intent === "event" && (
        <div className="cform-row">
          <label>
            <span>Type d&apos;événement</span>
            <select name="event" defaultValue="Mariage">
              <option>Mariage</option>
              <option>Dot / fiançailles</option>
              <option>Anniversaire</option>
              <option>Baptême</option>
              <option>Gala, soirée d&apos;entreprise</option>
              <option>Shooting photo</option>
            </select>
          </label>
          <label>
            <span>Date</span>
            <input name="date" type="date" />
          </label>
          <label>
            <span>Personnes à préparer</span>
            <input name="people" type="number" min={1} inputMode="numeric" placeholder="Ex. 6" />
          </label>
        </div>
      )}

      {intent === "formation" && (
        <label>
          <span>Formule</span>
          <select name="formule" defaultValue={FORMATIONS[0].title}>
            {FORMATIONS.map((f) => <option key={f.slug}>{f.title} ({f.price})</option>)}
            <option>Je ne sais pas encore</option>
          </select>
        </label>
      )}

      <label>
        <span>{intent === "autre" ? "Votre message" : "Un détail à ajouter ? (facultatif)"}</span>
        <textarea
          name="message"
          rows={3}
          required={intent === "autre"}
          placeholder={
            intent === "perruque" ? "Longueur, couleur, type de perruque…" :
            intent === "event" ? "Le lieu, les prestations voulues (maquillage, gele, perruque)…" :
            "Écrivez ici…"
          }
        />
      </label>

      <button className="btn">Envoyer sur WhatsApp <span className="arr">→</span></button>
      <small className="cform-hint">Le message s&apos;ouvre dans WhatsApp, déjà rédigé. Il ne vous reste qu&apos;à l&apos;envoyer.</small>
    </form>
  );
}
