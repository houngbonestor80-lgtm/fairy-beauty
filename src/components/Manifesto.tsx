"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LINES: { text: string; end?: boolean }[] = [
  { text: "Ici, on ne vous transforme pas" },
  { text: "en quelqu'un d'autre." },
  { text: "On révèle ce qui est déjà là :" },
  { text: "votre beauté, votre confiance.", end: true },
];

/**
 * Manifeste : une baguette dorée passe sur chaque ligne et écrit le texte derrière elle,
 * pendant qu'à droite une photo en arche se révèle, cernée de petites étincelles d'or.
 */
export default function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("mf-done");
      return;
    }
    const ctx = gsap.context(() => {
      const frame = el.querySelector(".mf-frame");
      const img = el.querySelector(".mf-frame img");
      const sparks = el.querySelectorAll(".mf-photo .spark");
      gsap.set(frame, { clipPath: "inset(100% 0% 0% 0%)" });
      gsap.set(img, { scale: 1.18 });
      gsap.set(el.querySelectorAll(".mf-ink"), { clipPath: "inset(-10% 100% -20% 0)" });
      gsap.set(el.querySelectorAll(".mf-wand"), { left: "0%", opacity: 0 });

      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 62%", once: true } });
      el.querySelectorAll<HTMLElement>(".mf-line").forEach((line, i) => {
        const at = i * 0.55;
        tl.to(line.querySelector(".mf-wand"), { opacity: 1, duration: 0.15 }, at)
          .to(line.querySelector(".mf-wand"), { left: "100%", duration: 1, ease: "power2.inOut" }, at)
          .to(line.querySelector(".mf-ink"), { clipPath: "inset(-10% 0% -20% 0)", duration: 1, ease: "power2.inOut" }, at)
          .to(line.querySelector(".mf-wand"), { opacity: 0, duration: 0.3 }, at + 0.9);
      });
      tl.to(frame, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "power3.inOut" }, 0.1)
        .to(img, { scale: 1, duration: 2.2, ease: "power2.out" }, 0.1)
        .fromTo(sparks, { opacity: 0, scale: 0.3, transformOrigin: "center" }, { opacity: 1, scale: 1, stagger: 0.12, duration: 0.6, ease: "back.out(3)" }, 2.4)
        .to(el.querySelector(".mf-sign"), { opacity: 1, y: 0, duration: 0.8 }, 2.4)
        .add(() => el.classList.add("mf-done"));
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section className="mf" ref={root} aria-label={LINES.map((l) => l.text).join(" ")}>
      <div className="mf-text serif" aria-hidden>
        {LINES.map((l) => (
          <span key={l.text} className={`mf-line ${l.end ? "mf-end" : ""}`}>
            <span className="mf-ink">{l.text}</span>
            <span className="mf-wand" />
          </span>
        ))}
        <p className="mf-sign label">Fairy Beauty · Hevié</p>
      </div>
      <div className="mf-photo" aria-hidden>
        <span className="mf-arch" />
        <div className="mf-frame">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/photos/maquillage-glam.jpg" alt="" loading="lazy" decoding="async" />
        </div>
        <span className="spark s1">✦</span>
        <span className="spark s2">✦</span>
        <span className="spark s3">✦</span>
      </div>
    </section>
  );
}
