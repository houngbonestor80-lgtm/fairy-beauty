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

const STAR = "M0,-8 C1,-2 2,-1 8,0 C2,1 1,2 0,8 C-1,2 -2,1 -8,0 C-2,-1 -1,-2 0,-8Z";
const INK = "var(--ink)";

/** Petite scène au trait : la fée accompagne la cliente, de la réservation au miroir. */
export default function Enchantement() {
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const world = q(".en-world");
      const fairy = q(".en-fairy");
      const draw = (sel: string) => q(sel);

      if (reduce) {
        gsap.set(world, { x: -1800 });
        gsap.set(fairy, { x: 340, y: 200 });
        gsap.set(draw(".en-draw"), { strokeDashoffset: 0 });
        gsap.set(draw(".en-fill"), { opacity: 1 });
        setStep(2);
        return;
      }

      // ailes et léger flottement, en continu
      gsap.to(q(".en-wing"), { scaleY: 0.55, duration: 0.18, yoyo: true, repeat: -1, ease: "sine.inOut", transformOrigin: "50% 100%" });
      gsap.to(q(".en-fairy-body"), { y: -6, duration: 1.1, yoyo: true, repeat: -1, ease: "sine.inOut" });

      const tl = gsap.timeline({ repeat: -1, paused: true, defaults: { ease: "power2.inOut" } });

      // état de départ
      tl.call(() => setStep(0))
        .set(world, { x: 0, opacity: 1 })
        .set(fairy, { x: -80, y: 140, opacity: 1, scale: 1 })
        .set(draw(".en-draw"), { strokeDashoffset: 1 })
        .set(draw(".en-fill"), { opacity: 0 })
        .set(q(".en-slot-on"), { opacity: 0 })
        .set(q(".en-door"), { scaleX: 1, svgOrigin: "1308 370" })
        .set(q(".en-heart"), { y: 0, opacity: 0 })
        .set(q(".en-tap"), { scale: 0, opacity: 0, svgOrigin: "450 275" });

      // 1 · le téléphone : la fée vient toucher le créneau
      tl.to(fairy, { x: 399, y: 237, duration: 1.6, ease: "power3.out" })
        .to(q(".en-tap"), { scale: 1.8, opacity: 0.9, duration: 0.25, ease: "power2.out" })
        .to(q(".en-slot-on"), { opacity: 1, duration: 0.3 }, "<")
        .to(q(".en-tap"), { opacity: 0, duration: 0.4 })
        .to(q(".en-ok"), { strokeDashoffset: 0, duration: 0.4 }, "<")
        .to({}, { duration: 0.5 });

      // 2 · la traînée d'étoiles jusqu'au salon
      tl.call(() => setStep(1))
        .to(world, { x: -900, duration: 2.4 })
        .to(q(".en-trail"), { strokeDashoffset: 0, duration: 2.2, ease: "none" }, "<")
        .to(fairy, { keyframes: [{ x: 300, y: 120, duration: 1.2 }, { x: 400, y: 220, duration: 1.2 }] }, "<")
        .to(q(".en-door"), { scaleX: 0.12, duration: 0.9, ease: "power3.inOut" })
        .to(q(".en-glow"), { opacity: 1, duration: 0.6 }, "<0.2")
        .to(fairy, { x: 440, y: 340, scale: 0.5, opacity: 0, duration: 0.9, ease: "power2.in" }, "<0.3")
        .to({}, { duration: 0.3 });

      // 3 · le miroir : trois coups de baguette
      tl.call(() => setStep(2))
        .set(fairy, { x: 250, y: 120, scale: 1, opacity: 0 })
        .to(world, { x: -1800, duration: 1.6 })
        .fromTo(fairy, { opacity: 0 }, { opacity: 1, duration: 0.6 }, "<0.6")
        // gele
        .to(fairy, { x: 330, y: 110, duration: 0.6 })
        .to(q(".en-gele-line"), { strokeDashoffset: 0, duration: 1.1, ease: "power1.inOut" })
        .to(q(".en-gele"), { opacity: 1, duration: 0.5 }, "-=0.3")
        .to(q(".en-spark-1"), { opacity: 1, scale: 1.3, duration: 0.25, yoyo: true, repeat: 1 }, "<")
        // lèvres
        .to(fairy, { x: 352, y: 238, duration: 0.6 })
        .to(q(".en-lips"), { opacity: 1, duration: 0.5 })
        .to(q(".en-spark-2"), { opacity: 1, scale: 1.3, duration: 0.25, yoyo: true, repeat: 1 }, "<")
        // cils
        .to(fairy, { x: 340, y: 200, duration: 0.5 })
        .to(q(".en-lash"), { strokeDashoffset: 0, duration: 0.5, stagger: 0.08 })
        .to(q(".en-spark-3"), { opacity: 1, scale: 1.3, duration: 0.25, yoyo: true, repeat: 1 }, "<")
        // le miroir scintille, un cœur s'envole
        .to(q(".en-mirror-star"), { opacity: 1, scale: 1, duration: 0.4, stagger: 0.1, ease: "back.out(3)" })
        .to(q(".en-heart"), { opacity: 1, y: -60, duration: 1.4, ease: "power1.out" }, "<")
        .to(q(".en-heart"), { opacity: 0, duration: 0.5 }, "-=0.4")
        .to(fairy, { x: 620, y: 60, opacity: 0, duration: 1.2, ease: "power2.in" }, "-=0.6")
        .to({}, { duration: 1.2 })
        .to(world, { opacity: 0, duration: 0.6 })
        .set(q(".en-mirror-star"), { opacity: 0, scale: 0 });

      gsap.set(q(".en-mirror-star"), { opacity: 0, scale: 0, transformOrigin: "50% 50%" });
      gsap.set(q(".en-spark"), { opacity: 0, transformOrigin: "50% 50%" });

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
        <svg viewBox="0 0 900 480" role="img" aria-label="Une petite fée accompagne la cliente : elle réserve un créneau sur son téléphone, arrive au salon Fairy Beauty, puis repart avec un gele, un maquillage et des cils.">
          <defs>
            <linearGradient id="en-gold" x1="0" x2="1">
              <stop offset="0" stopColor="#c8a15a" />
              <stop offset="1" stopColor="#e0957a" />
            </linearGradient>
          </defs>

          <g className="en-world">
            {/* sol continu */}
            <path d="M-40,440 C600,436 1200,444 1800,440 S2600,436 2800,440" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

            {/* ---------- 1 · le téléphone ---------- */}
            <g fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="360" y="100" width="180" height="320" rx="28" fill="#fffdfb" />
              <path d="M430,118 H470" />
              <text x="450" y="160" textAnchor="middle" className="en-txt serif" stroke="none" fill={INK}>Samedi 12</text>
              <text x="450" y="184" textAnchor="middle" className="en-small" stroke="none" fill="var(--soft)">Choisissez l&apos;heure</text>
              <rect x="385" y="206" width="130" height="38" rx="19" />
              <text x="450" y="230" textAnchor="middle" className="en-small" stroke="none" fill={INK}>9h00</text>
              <rect className="en-slot-on" x="385" y="256" width="130" height="38" rx="19" fill="url(#en-gold)" stroke="none" />
              <rect x="385" y="256" width="130" height="38" rx="19" />
              <text x="450" y="280" textAnchor="middle" className="en-small" stroke="none" fill={INK}>10h00</text>
              <path className="en-ok en-draw" pathLength={1} d="M490,275 l5,5 l10,-11" strokeDasharray="1" />
              <rect x="385" y="306" width="130" height="38" rx="19" />
              <text x="450" y="330" textAnchor="middle" className="en-small" stroke="none" fill={INK}>11h30</text>
              <rect x="400" y="368" width="100" height="30" rx="15" fill={INK} />
              <text x="450" y="388" textAnchor="middle" className="en-small" stroke="none" fill="var(--pearl)">Réserver</text>
            </g>
            <circle className="en-tap" cx="450" cy="275" r="14" fill="none" stroke="#c8a15a" strokeWidth="2" />

            {/* traînée d'étoiles du téléphone au salon */}
            <mask id="en-trail-mask" maskUnits="userSpaceOnUse" x="400" y="0" width="1100" height="480">
              <path className="en-trail en-draw" pathLength={1} d="M520,270 C700,110 1000,120 1340,340" fill="none" stroke="#fff" strokeWidth="10" strokeDasharray="1" strokeDashoffset="1" />
            </mask>
            <path mask="url(#en-trail-mask)" d="M520,270 C700,110 1000,120 1340,340" fill="none" stroke="#c8a15a" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="2 12" />

            {/* ---------- 2 · le salon ---------- */}
            <g fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="1190" y="170" width="320" height="270" fill="#fffdfb" />
              {/* auvent festonné */}
              <path d="M1176,170 H1524 M1176,170 c0,22 29,22 29,0 c0,22 29,22 29,0 c0,22 29,22 29,0 c0,22 29,22 29,0 c0,22 29,22 29,0 c0,22 29,22 29,0 c0,22 29,22 29,0 c0,22 29,22 29,0 c0,22 29,22 29,0 c0,22 29,22 29,0 c0,22 29,22 29,0 c0,22 29,22 29,0" />
              <rect x="1250" y="210" width="200" height="44" rx="4" />
              <text x="1350" y="240" textAnchor="middle" className="en-sign serif" stroke="none" fill={INK}>Fairy <tspan fontStyle="italic">Beauty</tspan></text>
              {/* porte en arche */}
              <rect className="en-glow" x="1306" y="290" width="88" height="150" fill="#f6dcc0" stroke="none" opacity="0" />
              <path d="M1305,440 V320 a45,45 0 0 1 90,0 V440" />
              <rect className="en-door" x="1308" y="300" width="84" height="140" fill="#f3e9dc" />
              {/* fenêtre et plante */}
              <rect x="1215" y="300" width="60" height="80" rx="30" />
              <path d="M1245,300 V380" />
              <path d="M1450,440 h36 l-5,-34 h-26 z" />
              <path d="M1468,406 c-2,-26 -16,-36 -26,-44 M1468,406 c2,-24 14,-36 24,-46 M1468,406 c0,-28 0,-40 2,-54" />
            </g>

            {/* ---------- 3 · devant le miroir ---------- */}
            <g fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2120,420 V200 a130,130 0 0 1 260,0 V420 Z" fill="#fffdfb" />
              <path d="M2135,420 V204 a115,115 0 0 1 230,0 V420" stroke="#c8a15a" strokeWidth="1.4" />
              <path d="M2100,440 V420 H2400 V440" />
              {/* cliente */}
              <path d="M2165,420 c4,-52 30,-74 62,-80 v-24 M2335,420 c-4,-52 -30,-74 -62,-80 v-24" />
              <ellipse cx="2250" cy="270" rx="40" ry="50" fill="#fffdfb" />
              <path d="M2236,312 c4,10 24,10 28,0" />
              {/* gele en éventail */}
              <path className="en-gele en-fill" d="M2206,252 C2184,190 2214,142 2250,136 C2286,142 2316,190 2294,252 C2272,236 2228,236 2206,252Z" fill="#f2c4cc" stroke="none" />
              <path className="en-gele-line en-draw" pathLength={1} strokeDasharray="1" d="M2206,252 C2184,190 2214,142 2250,136 C2286,142 2316,190 2294,252 C2272,236 2228,236 2206,252Z M2250,240 L2214,184 M2250,240 L2234,150 M2250,240 L2266,150 M2250,240 L2286,184" />
              {/* yeux, cils, lèvres */}
              <path d="M2230,272 c4,4 10,4 14,0 M2256,272 c4,4 10,4 14,0" />
              <path className="en-lash en-draw" pathLength={1} strokeDasharray="1" d="M2232,274 l-4,6 M2237,276 l-1,7 M2242,274 l3,6" />
              <path className="en-lash en-draw" pathLength={1} strokeDasharray="1" d="M2258,274 l-3,6 M2263,276 l1,7 M2268,274 l4,6" />
              <path className="en-lips en-fill" d="M2239,293 c5,-4 9,-2 11,0 c2,-2 6,-4 11,0 c-4,7 -18,7 -22,0Z" fill="#c9577a" stroke="none" />
              <path d="M2239,293 c5,-4 9,-2 11,0 c2,-2 6,-4 11,0 c-4,7 -18,7 -22,0Z" strokeWidth="1.6" />
            </g>
            <g fill="#c8a15a">
              <path className="en-spark en-spark-1" d={STAR} transform="translate(2318 150)" />
              <path className="en-spark en-spark-2" d={STAR} transform="translate(2290 300)" />
              <path className="en-spark en-spark-3" d={STAR} transform="translate(2284 252)" />
              <path className="en-mirror-star" d={STAR} transform="translate(2150 130) scale(1.4)" />
              <path className="en-mirror-star" d={STAR} transform="translate(2360 180) scale(1.1)" />
              <path className="en-mirror-star" d={STAR} transform="translate(2140 330)" />
              <path className="en-mirror-star" d={STAR} transform="translate(2372 360) scale(1.3)" />
            </g>
            <path className="en-heart" d="M2250,120 c-6,-10 -22,-6 -18,6 c3,8 18,16 18,16 c0,0 15,-8 18,-16 c4,-12 -12,-16 -18,-6Z" fill="#c9577a" stroke={INK} strokeWidth="1.6" opacity="0" />
          </g>

          {/* la fée, au-dessus du décor */}
          <g className="en-fairy">
            <g className="en-fairy-body" transform="scale(1.6)">
              <ellipse className="en-wing" cx="-12" cy="-10" rx="11" ry="20" transform="rotate(-28 -12 -10)" fill="#f6e7c8" stroke="#c8a15a" strokeWidth="1.6" />
              <ellipse className="en-wing" cx="8" cy="-12" rx="10" ry="18" transform="rotate(22 8 -12)" fill="#f6e7c8" stroke="#c8a15a" strokeWidth="1.6" />
              <g fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M-4,-12 L4,-12 L13,14 L-13,14 Z" fill="#f2c4cc" />
                <path d="M-4,14 L-6,24 M4,14 L6,22" />
                <circle cx="0" cy="-21" r="8" fill="#fffdfb" />
                <circle cx="-3" cy="-31" r="4" fill={INK} />
                <path d="M3,-7 L14,4" />
                <path d="M14,4 L30,22" stroke="#c8a15a" strokeWidth="2.4" />
              </g>
              <path d={STAR} transform="translate(32 24) scale(.8)" fill="#c8a15a" />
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
