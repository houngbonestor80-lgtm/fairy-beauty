"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  { t: "Vous réservez en une minute.", d: "Choisissez la prestation, le jour et l'heure, depuis votre téléphone." },
  { t: "Germyne vous accueille.", d: "Au salon, à Hevié, à l'heure prévue. Vous payez sur place." },
  { t: "Vous repartez sublimée.", d: "Gele, maquillage, perruque : le résultat que vous avez choisi." },
];

/* Un seul fil d'or : le téléphone, puis la porte du salon, puis le miroir. */
const SEG = [
  "M20,430 H150 C170,430 180,420 180,400 H132 Q110,400 110,378 V142 Q110,120 132,120 H228 Q250,120 250,142 V378 Q250,400 228,400 H180",
  " C180,420 190,430 210,430 H390 V220 A60,60 0 0 1 510,220 V430",
  " H640 V200 A90,90 0 0 1 820,200 V430 H880",
];
const THREAD = SEG.join("");
const STAR = "M0,-8 C1,-2 2,-1 8,0 C2,1 1,2 0,8 C-1,2 -2,1 -8,0 C-2,-1 -1,-2 0,-8Z";
const GOLD = "#b8893f";

export default function Enchantement() {
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    const thread = el.querySelector<SVGPathElement>(".en-thread");
    const tip = el.querySelector<SVGGElement>(".en-tip");
    if (!thread || !tip) return;

    // longueurs cumulées de chaque étape du fil
    const total = thread.getTotalLength();
    const probe = document.createElementNS("http://www.w3.org/2000/svg", "path");
    const stops = [SEG[0], SEG[0] + SEG[1]].map((d) => {
      probe.setAttribute("d", d);
      return probe.getTotalLength() / total;
    });

    const pen = { p: 0 };
    const render = () => {
      thread.style.strokeDashoffset = String(1 - pen.p);
      const pt = thread.getPointAtLength(pen.p * total);
      tip.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduce) {
        pen.p = 1;
        render();
        gsap.set(q(".en-ui, .en-slot-on, .en-glow, .en-rays, .en-photo, .en-spark, .en-signage"), { opacity: 1 });
        gsap.set(q(".en-tip, .en-pop"), { opacity: 0 });
        setStep(2);
        return;
      }

      gsap.to(q(".en-tip-star"), { rotate: 360, duration: 3, repeat: -1, ease: "none", svgOrigin: "0 0" });

      const tl = gsap.timeline({ repeat: -1, paused: true, defaults: { ease: "power2.inOut" } });
      tl.call(() => {
        setStep(0);
        pen.p = 0;
        render();
      })
        .set(q(".en-all"), { opacity: 1 })
        .set(q(".en-tip"), { opacity: 1 })
        .set(q(".en-ui, .en-slot-on, .en-glow, .en-photo, .en-spark, .en-rays, .en-pop, .en-signage"), { opacity: 0 })
        .set(q(".en-photo"), { scale: 1.08, svgOrigin: "730 270" })
        // 1 · le téléphone se dessine, le créneau s'allume
        .to(pen, { p: stops[0], duration: 2.4, onUpdate: render })
        .to(q(".en-ui"), { opacity: 1, duration: 0.5, stagger: 0.06 }, "-=0.3")
        .to(q(".en-slot-on"), { opacity: 1, duration: 0.4 }, "+=0.2")
        .fromTo(q(".en-pop"), { scale: 0, opacity: 0, svgOrigin: "222 261" }, { scale: 1.2, opacity: 1, duration: 0.35, ease: "back.out(3)" }, "<")
        .to(q(".en-pop"), { opacity: 0, scale: 0.6, duration: 0.5 }, "+=0.5")
        // 2 · le fil file jusqu'au salon, la porte s'éclaire
        .call(() => setStep(1))
        .to(pen, { p: stops[1], duration: 2, onUpdate: render })
        .to(q(".en-signage"), { opacity: 1, duration: 0.8 }, "-=1")
        .to(q(".en-glow"), { opacity: 1, duration: 0.8 }, "-=0.2")
        .to(q(".en-rays"), { opacity: 1, duration: 0.8 }, "<0.2")
        .to({}, { duration: 0.6 })
        // 3 · le miroir, et le vrai travail du salon
        .call(() => setStep(2))
        .to(pen, { p: 1, duration: 2.2, onUpdate: render })
        .to(q(".en-tip"), { opacity: 0, duration: 0.4 })
        .to(q(".en-photo"), { opacity: 1, scale: 1, duration: 1.4, ease: "power2.out" }, "-=1.1")
        .fromTo(q(".en-spark"), { scale: 0, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.5, stagger: 0.12, ease: "back.out(3)" }, "-=0.6")
        .to(q(".en-spark"), { opacity: 0.25, duration: 0.6, yoyo: true, repeat: 3, stagger: 0.1, ease: "sine.inOut" })
        .to(q(".en-all"), { opacity: 0, duration: 0.8 }, "+=0.4");

      ScrollTrigger.create({
        trigger: el,
        start: "top 75%",
        end: "bottom 15%",
        onToggle: (s) => (s.isActive ? tl.play() : tl.pause()),
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section className="en wrap" ref={root}>
      <div className="en-head">
        <p className="kicker label">Comment ça se passe</p>
        <h2 className="big serif" data-reveal>
          Trois coups de baguette, <em>et c&apos;est vous.</em>
        </h2>
      </div>

      <div className="en-stage">
        <svg viewBox="0 0 900 480" role="img" aria-label="Un fil d'or dessine un téléphone où l'on réserve un créneau, puis la porte du salon Fairy Beauty, puis un miroir où apparaît une cliente avec son gele.">
          <defs>
            <clipPath id="en-mirror">
              <path d="M648,430 V200 A82,82 0 0 1 812,200 V430 Z" />
            </clipPath>
            <clipPath id="en-door">
              <path d="M392,430 V220 A58,58 0 0 1 508,220 V430 Z" />
            </clipPath>
            <radialGradient id="en-light" cx="50%" cy="75%" r="75%">
              <stop offset="0" stopColor="#fff6e2" />
              <stop offset="1" stopColor="#efc48a" />
            </radialGradient>
            <linearGradient id="en-slot" x1="0" x2="1">
              <stop offset="0" stopColor="#c8a15a" />
              <stop offset="1" stopColor="#e0957a" />
            </linearGradient>
          </defs>

          <g className="en-all">
            {/* intérieur du téléphone */}
            <g fill="none" stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="round">
              <path className="en-ui" d="M165,138 H195" />
              <text className="en-ui en-t1 serif" x="180" y="176" textAnchor="middle" stroke="none" fill="var(--ink)">Samedi 12</text>
              <rect className="en-ui" x="130" y="200" width="100" height="30" rx="15" />
              <text className="en-ui en-t2" x="180" y="220" textAnchor="middle" stroke="none" fill="var(--soft)">9h00</text>
              <rect className="en-slot-on" x="130" y="246" width="100" height="30" rx="15" fill="url(#en-slot)" stroke="none" />
              <rect className="en-ui" x="130" y="246" width="100" height="30" rx="15" />
              <text className="en-ui en-t2" x="180" y="266" textAnchor="middle" stroke="none" fill="var(--ink)">10h00</text>
              <rect className="en-ui" x="130" y="292" width="100" height="30" rx="15" />
              <text className="en-ui en-t2" x="180" y="312" textAnchor="middle" stroke="none" fill="var(--soft)">11h30</text>
              <rect className="en-ui" x="140" y="350" width="80" height="26" rx="13" fill="var(--ink)" stroke="none" />
              <text className="en-ui en-t2" x="180" y="367" textAnchor="middle" stroke="none" fill="var(--pearl)">Réserver</text>
            </g>
            <path className="en-pop" d={STAR} transform="translate(222 261)" fill={GOLD} />

            {/* lumière derrière la porte */}
            <g clipPath="url(#en-door)">
              <rect className="en-glow" x="380" y="150" width="140" height="290" fill="url(#en-light)" />
              <g className="en-rays" stroke="#fffaf0" strokeWidth="2" strokeLinecap="round">
                <path d="M450,430 L418,250 M450,430 L450,236 M450,430 L482,250" />
              </g>
            </g>
            <text className="en-sign en-signage serif" x="450" y="138" textAnchor="middle" fill="var(--ink)">Fairy <tspan fontStyle="italic">Beauty</tspan></text>

            {/* le miroir : une vraie cliente du salon */}
            <g clipPath="url(#en-mirror)">
              <image className="en-photo" href="/realisations/p01.jpg" x="648" y="118" width="164" height="312" preserveAspectRatio="xMidYMin slice" />
            </g>
            <g fill={GOLD}>
              <path className="en-spark" d={STAR} transform="translate(636 150) scale(1.3)" />
              <path className="en-spark" d={STAR} transform="translate(836 196)" />
              <path className="en-spark" d={STAR} transform="translate(626 330) scale(.8)" />
              <path className="en-spark" d={STAR} transform="translate(842 360) scale(1.2)" />
            </g>

            {/* le fil d'or */}
            <path className="en-thread" d={THREAD} pathLength={1} fill="none" stroke={GOLD} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" strokeDashoffset="1" />
            <g className="en-tip" transform="translate(20 430)">
              <circle r="11" fill="#f3d9a4" opacity=".55" />
              <path className="en-tip-star" d={STAR} fill={GOLD} />
            </g>
          </g>
        </svg>
      </div>

      <ol className="en-steps">
        {STEPS.map((s, i) => (
          <li key={s.t} className={step === i ? "on" : ""}>
            <span className="en-num serif">{i + 1}</span>
            <div>
              <b className="serif">{s.t}</b>
              <p>{s.d}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="en-cta">
        <Link href="/reserver" className="btn">Réserver mon créneau <span className="arr" aria-hidden>→</span></Link>
      </div>
    </section>
  );
}
