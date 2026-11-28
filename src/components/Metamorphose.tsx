"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WORDS = ["Avant", "Pendant", "Après"];

/** Une vraie transformation du salon, qui avance au rythme du scroll. */
export default function Metamorphose() {
  const root = useRef<HTMLElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const v = vid.current;
    const el = root.current;
    if (!v || !el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      v.loop = true;
      v.play().catch(() => {});
      return;
    }

    // iOS : il faut « débloquer » la vidéo une fois avant de pouvoir la positionner
    const unlock = () => v.play().then(() => v.pause()).catch(() => {});
    unlock();

    let target = 0;
    let raf = 0;
    const seek = () => {
      raf = 0;
      if (!v.duration) return;
      const t = target * (v.duration - 0.05);
      if (Math.abs(v.currentTime - t) > 0.03) v.currentTime = t;
    };

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        target = self.progress;
        if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
        setStep(self.progress < 0.3 ? 0 : self.progress < 0.72 ? 1 : 2);
        if (!raf) raf = requestAnimationFrame(seek);
      },
    });
    return () => {
      st.kill();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="meta" ref={root} aria-label="Métamorphose : une transformation au salon">
      <div className="meta-stage">
        <div className="meta-words serif" aria-hidden>
          {WORDS.map((w, i) => (
            <span key={w} className={`meta-word ${step === i ? "on" : ""}`}>{w}</span>
          ))}
        </div>
        <div className="meta-frame">
          <video
            ref={vid}
            src="/realisations/metamorphose.mp4"
            poster="/realisations/metamorphose.jpg"
            muted
            playsInline
            preload="auto"
          />
          <span className="meta-bar"><i ref={bar} /></span>
        </div>
        <div className="meta-copy">
          <p className="kicker label">Métamorphose</p>
          <h2 className="big serif">
            Elle arrive au naturel. <em>Elle repart en reine.</em>
          </h2>
          <p>Une cliente de Germyne, filmée au salon : du visage nu au look de fête. Faites défiler pour voir la transformation.</p>
          <Link href="/reserver?service=maquillage-mariage" className="btn">Réserver mon grand jour <span className="arr">→</span></Link>
        </div>
      </div>
    </section>
  );
}
