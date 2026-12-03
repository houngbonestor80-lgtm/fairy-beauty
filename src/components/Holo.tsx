"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/* Éléments qui réagissent au survol sur ordinateur, et au défilement sur téléphone */
const FOCUS = "[data-holo], .reel, .cat, .fcard, .spell, .ct-way, .co-door, .index-list a, .next, .others-list a, .panel";

/**
 * Cartes holographiques.
 * Ordinateur : inclinaison + reflet irisé qui suivent la souris.
 * Téléphone et tablette : la même inclinaison et le même reflet, pilotés par le défilement,
 * et l'état « survol » s'allume sur la carte qui passe au centre de l'écran.
 */
export default function Holo() {
  const path = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-holo]"));
    cards.forEach((card) => {
      if (!card.querySelector(".holo")) {
        const h = document.createElement("span");
        h.className = "holo";
        card.appendChild(h);
      }
    });

    if (fine) {
      const offs = cards.map((card) => {
        const move = (e: PointerEvent) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          card.style.transform = `perspective(1100px) rotateY(${(x - 0.5) * 10}deg) rotateX(${(0.5 - y) * 8}deg)`;
          card.style.setProperty("--mx", `${x * 100}%`);
          card.style.setProperty("--my", `${y * 100}%`);
        };
        const leave = () => { card.style.transform = ""; };
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", leave);
        return () => { card.removeEventListener("pointermove", move); card.removeEventListener("pointerleave", leave); };
      });
      return () => offs.forEach((f) => f());
    }

    // ---- Écrans tactiles ----
    // 1. l'état « survol » s'allume sur l'élément au centre de l'écran
    const focusables = Array.from(document.querySelectorAll<HTMLElement>(FOCUS));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.target.classList.toggle("is-on", en.isIntersecting)),
      { rootMargin: "-38% 0px -38% 0px" },
    );
    focusables.forEach((el) => io.observe(el));

    // 2. inclinaison et reflet des cartes holo suivent leur position dans l'écran
    let raf = 0;
    const visible = new Set<HTMLElement>();
    const vio = new IntersectionObserver((entries) => {
      entries.forEach((en) => (en.isIntersecting ? visible.add(en.target as HTMLElement) : visible.delete(en.target as HTMLElement)));
    });
    cards.forEach((c) => vio.observe(c));
    const tick = () => {
      raf = 0;
      const vh = window.innerHeight;
      visible.forEach((card) => {
        const r = card.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height))); // 0 → 1 pendant la traversée
        const side = r.left + r.width / 2 < window.innerWidth / 2 ? -1 : 1;
        card.style.transform = `perspective(1100px) rotateX(${(0.5 - p) * 10}deg) rotateY(${side * (p - 0.5) * 6}deg)`;
        card.style.setProperty("--mx", `${15 + p * 70}%`);
        card.style.setProperty("--my", `${100 - p * 100}%`);
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    window.addEventListener("scroll", onScroll, { passive: true });
    tick();

    // 3. un appui incline la carte vers le doigt
    const offs = cards.map((card) => {
      const down = (e: PointerEvent) => {
        if (e.pointerType === "mouse") return;
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.transform = `perspective(1100px) rotateY(${(x - 0.5) * 12}deg) rotateX(${(0.5 - y) * 10}deg) scale(.985)`;
        card.style.setProperty("--mx", `${x * 100}%`);
        card.style.setProperty("--my", `${y * 100}%`);
      };
      card.addEventListener("pointerdown", down);
      return () => card.removeEventListener("pointerdown", down);
    });

    return () => {
      io.disconnect();
      vio.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
      offs.forEach((f) => f());
      focusables.forEach((el) => el.classList.remove("is-on"));
    };
  }, [path]);
  return null;
}
