"use client";

import { useEffect, useState } from "react";
import type { Certification } from "@/lib/formations";

/** Les diplômes de Germyne, encadrés ; un clic les ouvre en grand pour les lire. */
export default function Certificates({ items }: { items: Certification[] }) {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", k);
    document.documentElement.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.documentElement.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <div className="proofs">
        {items.map((c, i) => (
          <button key={c.title} className="proof" onClick={() => setOpen(i)} data-holo data-up aria-label={`Agrandir : ${c.title}`}>
            <span className="proof-frame"><img src={c.image} alt={c.title} loading="lazy" /></span>
            <span className="proof-txt">
              <small className="label">{c.year}</small>
              <b className="serif">{c.title}</b>
              <span>{c.detail}</span>
              <em>{c.org}</em>
              <i>Agrandir le document ↗</i>
            </span>
          </button>
        ))}
      </div>
      {open !== null && (
        <div className="proof-view" role="dialog" aria-modal="true" aria-label={items[open].title} onClick={() => setOpen(null)}>
          <img src={items[open].image} alt={items[open].title} />
          <p>{items[open].title} · {items[open].year}</p>
          <button className="viewer-x" onClick={() => setOpen(null)} aria-label="Fermer">✕</button>
        </div>
      )}
    </>
  );
}
