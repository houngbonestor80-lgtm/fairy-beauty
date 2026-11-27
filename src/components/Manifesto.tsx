"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TEXT = "Ici, on ne vous transforme pas en quelqu'un d'autre. On révèle ce qui est déjà là :";
const END = ["votre", "beauté,", "votre", "confiance."];

/** Phrase-manifeste : les mots s'allument un à un au fil du scroll. */
export default function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>(".mf-w"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      words.forEach((w) => w.classList.add("lit"));
      return;
    }
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const n = Math.round(self.progress * 1.15 * words.length);
        words.forEach((w, i) => w.classList.toggle("lit", i < n));
      },
    });
    return () => st.kill();
  }, []);

  const words = TEXT.split(" ");
  return (
    <section className="mf" ref={root} aria-label={`${TEXT} ${END.join(" ")}`}>
      <div className="mf-stage">
        <p className="mf-text serif" aria-hidden>
          {words.map((w, i) => (
            <span key={i} className="mf-w">{w} </span>
          ))}
          {END.map((w, i) => (
            <span key={`e${i}`} className="mf-w mf-end">{w} </span>
          ))}
        </p>
        <p className="mf-sign label">Fairy Beauty · Hevié</p>
      </div>
    </section>
  );
}
