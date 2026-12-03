"use client";

import { useEffect, useRef } from "react";

/* Couleurs de la marque, en lumière douce */
const COLORS = [
  "236, 140, 158", // rose poudré
  "222, 170, 80",  // or
  "236, 136, 108", // corail
  "180, 92, 140",  // prune clair
  "186, 150, 226", // touche lilas
];
const MAX = 7;
const STEP = 170; // pixels défilés entre deux halos

/** Halos de couleur qui s'allument au hasard, derrière le contenu, au rythme du défilement. */
export default function Halos() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = layer.current;
    if (!box) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let last = window.scrollY;
    let acc = 0;
    let live = 0;

    const spawn = (speed: number) => {
      if (live >= MAX || document.hidden) return;
      const vw = window.innerWidth, vh = window.innerHeight;
      const big = Math.max(vw, vh);
      const size = big * (0.35 + Math.random() * 0.35);
      const x = Math.random() * vw - size / 2;
      const y = Math.random() * vh - size / 2;
      const c = COLORS[(Math.random() * COLORS.length) | 0];
      const alpha = 0.55 + Math.random() * 0.25;
      const el = document.createElement("span");
      el.className = "halo";
      el.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px;background:radial-gradient(closest-side, rgba(${c},${alpha}), rgba(${c},${alpha * 0.45}) 45%, rgba(${c},0) 100%);`;
      box.appendChild(el);
      live++;
      const dx = (Math.random() - 0.5) * 120, dy = (Math.random() - 0.5) * 120 - speed * 0.04;
      const dur = 3600 + Math.random() * 2200;
      const anim = el.animate(
        [
          { opacity: 0, transform: "translate(0,0) scale(.55)" },
          { opacity: 1, transform: `translate(${dx * 0.4}px,${dy * 0.4}px) scale(.95)`, offset: 0.35 },
          { opacity: 0, transform: `translate(${dx}px,${dy}px) scale(1.15)` },
        ],
        { duration: dur, easing: "cubic-bezier(.22,1,.36,1)", fill: "forwards" },
      );
      anim.onfinish = () => { el.remove(); live--; };
    };

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        const d = Math.abs(y - last);
        last = y;
        acc += d;
        // plus on défile vite, plus il en apparaît
        let n = 0;
        while (acc >= STEP && n < 2) { acc -= STEP; spawn(d); n++; }
        if (acc > STEP * 3) acc = 0;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
      box.replaceChildren();
    };
  }, []);

  return <div className="halos" ref={layer} aria-hidden />;
}
