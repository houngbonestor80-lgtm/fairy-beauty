"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Cartes holographiques : inclinaison + reflet irisé qui suit la souris sur tout [data-holo]. */
export default function Holo() {
  const path = usePathname();
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-holo]"));
    const offs = cards.map((card) => {
      if (!card.querySelector(".holo")) {
        const h = document.createElement("span");
        h.className = "holo";
        card.appendChild(h);
      }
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
  }, [path]);
  return null;
}
