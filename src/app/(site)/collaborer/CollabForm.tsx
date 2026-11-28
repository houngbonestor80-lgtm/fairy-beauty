"use client";

import { useState } from "react";
import { waLink } from "@/lib/salon";

const SKILLS = ["Maquillage", "Coiffure", "Nouage de gele", "Perruques", "Faux cils", "Ongles", "Soins du visage"];

/** Deux publics : professionnelles qui rejoignent l'équipe, organisateurs qui confient un événement. */
export default function CollabForm() {
  const [who, setWho] = useState<"pro" | "partner">("pro");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) ?? "").trim();
    const lines =
      who === "pro"
        ? [
            "Bonjour Fairy Beauty, je souhaite collaborer avec vous sur les événements.",
            "",
            `Nom : ${v("name")}`,
            `Ville : ${v("city")}`,
            `Spécialités : ${fd.getAll("skills").join(", ") || "à préciser"}`,
            `Expérience : ${v("xp")}`,
            v("links") ? `Mon travail : ${v("links")}` : "",
          ]
        : [
            "Bonjour Fairy Beauty, je souhaite vous confier un événement.",
            "",
            `Nom : ${v("name")}`,
            `Structure : ${v("org") || "particulier"}`,
            `Événement : ${v("event")}`,
            `Date : ${v("date") || "à préciser"}`,
            `Nombre de personnes à préparer : ${v("people") || "à préciser"}`,
          ];
    if (v("message")) lines.push("", v("message"));
    window.open(waLink(lines.filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n")), "_blank", "noopener");
  }

  return (
    <form className="cform cform-guided" onSubmit={onSubmit}>
      <fieldset className="intents">
        <legend className="label">Vous êtes…</legend>
        <button type="button" className={`chip ${who === "pro" ? "on" : ""}`} aria-pressed={who === "pro"} onClick={() => setWho("pro")}>
          Professionnelle de la beauté
        </button>
        <button type="button" className={`chip ${who === "partner" ? "on" : ""}`} aria-pressed={who === "partner"} onClick={() => setWho("partner")}>
          Organisateur, entreprise
        </button>
      </fieldset>

      <label>
        <span>Nom et prénom</span>
        <input name="name" required minLength={2} autoComplete="name" />
      </label>

      {who === "pro" ? (
        <>
          <fieldset className="skills">
            <legend>Vos spécialités</legend>
            {SKILLS.map((s) => (
              <label key={s} className="tick">
                <input type="checkbox" name="skills" value={s} /> <span>{s}</span>
              </label>
            ))}
          </fieldset>
          <div className="cform-row two">
            <label>
              <span>Ville</span>
              <input name="city" required placeholder="Ex. Abomey-Calavi" />
            </label>
            <label>
              <span>Expérience</span>
              <select name="xp" defaultValue="1 à 3 ans">
                <option>Moins d&apos;un an</option>
                <option>1 à 3 ans</option>
                <option>Plus de 3 ans</option>
              </select>
            </label>
          </div>
          <label>
            <span>Où voir votre travail ? (facultatif)</span>
            <input name="links" placeholder="Instagram, TikTok, Facebook…" />
          </label>
        </>
      ) : (
        <>
          <div className="cform-row two">
            <label>
              <span>Structure (facultatif)</span>
              <input name="org" placeholder="Agence, entreprise, association…" />
            </label>
            <label>
              <span>Événement</span>
              <select name="event" defaultValue="Mariage">
                <option>Mariage</option>
                <option>Dot / fiançailles</option>
                <option>Gala, soirée d&apos;entreprise</option>
                <option>Défilé, shooting, tournage</option>
                <option>Cérémonie, festival</option>
              </select>
            </label>
          </div>
          <div className="cform-row two">
            <label>
              <span>Date</span>
              <input name="date" type="date" />
            </label>
            <label>
              <span>Personnes à préparer</span>
              <input name="people" type="number" min={1} inputMode="numeric" placeholder="Ex. 15" />
            </label>
          </div>
        </>
      )}

      <label>
        <span>Un mot de plus ? (facultatif)</span>
        <textarea name="message" rows={3} />
      </label>
      <button className="btn">Envoyer sur WhatsApp <span className="arr">→</span></button>
      <small className="cform-hint">Le message s&apos;ouvre dans WhatsApp, déjà rédigé. Ajoutez-y des photos de votre travail si vous en avez.</small>
    </form>
  );
}
