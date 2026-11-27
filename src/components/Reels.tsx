"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { REAL_CATS, type RealCat, type Realisation } from "@/lib/realisations";

const BOOK_SLUG: Record<RealCat, string> = {
  coiffure: "coiffure-mise-en-plis",
  gele: "gele-mariage",
  maquillage: "maquillage-soiree",
};

/** Vignette : boucle muette qui ne joue que lorsqu'elle est visible */
function Tile({ r, onOpen, index }: { r: Realisation; onOpen: () => void; index: number }) {
  const box = useRef<HTMLButtonElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setSeen(true);
        const v = vid.current;
        if (!v || reduce) return;
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { rootMargin: "120px 0px", threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <button
      ref={box}
      className={`reel ${seen ? "in" : ""}`}
      style={{ transitionDelay: `${(index % 4) * 70}ms` }}
      onClick={onOpen}
      aria-label={`Voir : ${r.title}`}
    >
      {r.kind === "video" && seen ? (
        <video ref={vid} src={r.loop} poster={r.poster} muted loop playsInline preload="none" />
      ) : (
        <img src={r.poster} alt="" loading="lazy" />
      )}
      <span className="reel-cap">
        <small>{REAL_CATS[r.cat]}</small>
        {r.title}
      </span>
      {r.kind === "video" && <span className="reel-play" aria-hidden>▶</span>}
    </button>
  );
}

/** Lecteur plein écran, avec le son */
function Viewer({ items, start, onClose }: { items: Realisation[]; start: number; onClose: () => void }) {
  const [i, setI] = useState(start);
  const r = items[i];
  const go = useCallback((d: number) => setI((x) => (x + d + items.length) % items.length), [items.length]);
  const touch = useRef<number | null>(null);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", k);
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.documentElement.style.overflow = prev;
    };
  }, [go, onClose]);

  return (
    <div
      className="viewer"
      role="dialog"
      aria-modal="true"
      aria-label={r.title}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current == null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <button className="viewer-x" onClick={onClose} aria-label="Fermer">✕</button>
      <button className="viewer-nav prev" onClick={() => go(-1)} aria-label="Précédente">←</button>
      <figure className="viewer-media" key={r.id}>
        {r.kind === "video" ? (
          <video src={r.src} poster={r.poster} controls autoPlay playsInline />
        ) : (
          <img src={r.poster} alt={r.title} />
        )}
      </figure>
      <button className="viewer-nav next" onClick={() => go(1)} aria-label="Suivante">→</button>
      <div className="viewer-bar">
        <div>
          <small className="label">{REAL_CATS[r.cat]} · {i + 1}/{items.length}</small>
          <p className="serif">{r.title}</p>
        </div>
        <Link className="btn" href={`/reserver?service=${BOOK_SLUG[r.cat]}`}>
          Je veux ce style <span className="arr">→</span>
        </Link>
      </div>
    </div>
  );
}

type Props = {
  items: Realisation[];
  variant?: "page" | "strip" | "mini";
  filters?: boolean;
};

export default function Reels({ items, variant = "page", filters = false }: Props) {
  const [cat, setCat] = useState<RealCat | "all">("all");
  const [open, setOpen] = useState<number | null>(null);
  const shown = useMemo(() => (cat === "all" ? items : items.filter((r) => r.cat === cat)), [items, cat]);

  return (
    <>
      {filters && (
        <div className="reel-filters" role="tablist">
          {(["all", ...Object.keys(REAL_CATS)] as (RealCat | "all")[]).map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? "on" : ""} onClick={() => setCat(c)}>
              {c === "all" ? "Tout" : REAL_CATS[c]}
              <sup>{c === "all" ? items.length : items.filter((r) => r.cat === c).length}</sup>
            </button>
          ))}
        </div>
      )}
      <div className={`reels reels-${variant}`} key={cat}>
        {shown.map((r, k) => (
          <Tile key={r.id} r={r} index={k} onOpen={() => setOpen(k)} />
        ))}
      </div>
      {open !== null && <Viewer items={shown} start={open} onClose={() => setOpen(null)} />}
    </>
  );
}
