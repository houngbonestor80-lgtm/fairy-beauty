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
 * pendant qu'à droite le profil d'une femme au gele se dessine au trait d'or.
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
      const draw = el.querySelectorAll<SVGGeometryElement>(".mf-illu [pathLength]");
      const sparks = el.querySelectorAll(".mf-illu .spark");
      const dots = el.querySelectorAll(".mf-illu circle[fill]");
      gsap.set(draw, { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set(dots, { scale: 0, transformOrigin: "center" });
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
      tl.to(draw, { strokeDashoffset: 0, duration: 1.6, stagger: 0.05, ease: "power2.inOut" }, 0.1)
        .to(dots, { scale: 1, duration: 0.5, ease: "back.out(2)" }, 2.2)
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
      <svg className="mf-illu" viewBox="0 0 400 600" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>

  <path pathLength={1} d="M115.0 211.0 C118 232 126 250 136 262" />
  <path pathLength={1} d="M361.0 211.0 C356 222 346 230 334 232" />
  <path pathLength={1} className="arch" d="M40 590 V250 A160 160 0 0 1 360 250 V590" strokeWidth="1.3" opacity=".5"/>
  <path pathLength={1} d="M115.0 210.7 Q94.8 179.2 131.9 174.4 Q122.4 138.2 159.2 145.1 Q162.6 107.1 196.3 125.0 Q211.9 90.2 238.0 118.0 Q264.1 90.2 279.7 125.0 Q313.4 107.1 316.8 145.1 Q353.6 138.2 344.1 174.4 Q381.2 179.2 361.0 210.7"/>
  <path pathLength={1} d="M209.8 227.0 Q174.5 197.4 131.9 174.4" strokeWidth="1.3" opacity=".85"/><path pathLength={1} d="M217.1 219.2 Q192.6 180.1 159.2 145.1" strokeWidth="1.3" opacity=".85"/><path pathLength={1} d="M226.9 213.9 Q216.5 168.9 196.3 125.0" strokeWidth="1.3" opacity=".85"/><path pathLength={1} d="M238.0 212.0 Q242.8 166.1 238.0 118.0" strokeWidth="1.3" opacity=".85"/><path pathLength={1} d="M249.1 213.9 Q268.5 172.1 279.7 125.0" strokeWidth="1.3" opacity=".85"/><path pathLength={1} d="M258.9 219.2 Q290.9 186.0 316.8 145.1" strokeWidth="1.3" opacity=".85"/><path pathLength={1} d="M266.2 227.0 Q306.9 205.3 344.1 174.4" strokeWidth="1.3" opacity=".85"/><path pathLength={1} d="M174.6 216.4 L131.1 196.1" strokeWidth=".9" opacity=".45"/><path pathLength={1} d="M186.8 198.3 L151.7 165.5" strokeWidth=".9" opacity=".45"/><path pathLength={1} d="M204.6 184.5 L181.7 142.3" strokeWidth=".9" opacity=".45"/><path pathLength={1} d="M226.4 177.0 L218.5 129.6" strokeWidth=".9" opacity=".45"/><path pathLength={1} d="M249.6 177.0 L257.5 129.6" strokeWidth=".9" opacity=".45"/><path pathLength={1} d="M271.4 184.5 L294.3 142.3" strokeWidth=".9" opacity=".45"/><path pathLength={1} d="M289.2 198.3 L324.3 165.5" strokeWidth=".9" opacity=".45"/><path pathLength={1} d="M301.4 216.4 L344.9 196.1" strokeWidth=".9" opacity=".45"/>
  <path pathLength={1} d="M136 262 C170 236 260 226 334 232"/>
  <path pathLength={1} d="M140 270 C190 252 270 244 330 248" strokeWidth="1.4"/>
  <path pathLength={1} d="M180 252 l10 14 M222 244 l10 15 M264 240 l9 15 M300 240 l8 14" strokeWidth="1.1" opacity=".7"/>
  <path pathLength={1} d="M146 272 C140 282 133 295 129 306 C125 318 113 330 109 340 C107 346 113 350 121 352 C119 360 117 366 123 370 C119 378 121 386 129 388 C135 392 133 404 139 414 C147 430 170 432 188 428"/>
  <path pathLength={1} d="M141 303 C149 307 157 307 164 302"/>
  <path pathLength={1} d="M147 307 L143 313 M153 308 L151 315 M159 306 L159 313" strokeWidth="1.3"/>
  <path pathLength={1} d="M137 290 C147 284 159 284 169 289" strokeWidth="1.5"/>
  <path pathLength={1} d="M119 362 C125 360 129 362 131 364" strokeWidth="1.5"/>
  <path pathLength={1} d="M330 248 C338 280 322 312 300 334 C284 352 278 382 282 420"/>
  <path pathLength={1} d="M188 428 C190 462 182 492 164 524 C230 512 310 522 368 566"/>
  <path pathLength={1} d="M282 420 C294 462 324 500 368 524" opacity=".8"/>
  <circle pathLength={1} cx="254" cy="322" r="9"/>
  <path pathLength={1} d="M254 331 V342" strokeWidth="1.4"/>
  <circle cx="254" cy="348" r="5" fill="currentColor" stroke="none"/>
  <path pathLength={1} className="spark" d="M70 120 l0 24 M58 132 l24 0" strokeWidth="1.6"/>
  <path pathLength={1} className="spark" d="M366 300 l0 14 M359 307 l14 0" strokeWidth="1.3"/>
  <path pathLength={1} className="spark" d="M92 480 l0 16 M84 488 l16 0" strokeWidth="1.3"/>
  <path pathLength={1} className="spark" d="M370 70 l0 12 M364 76 l12 0" strokeWidth="1.2"/>

      </svg>
    </section>
  );
}
