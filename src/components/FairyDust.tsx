"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Poussière d'or : de fines paillettes qui scintillent
 *  - au survol des boutons, des réalisations et des éléments [data-dust]
 *  - en suspension légère dans le hero de l'accueil.
 * Désactivée sur écran tactile et si l'utilisateur préfère moins d'animations.
 */
type P = { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number; color: string; star: boolean; spin: number };

const COLORS = ["#d8b26a", "#f0d39a", "#fff3e2", "#f2b3c0", "#e9a27e"];

export default function FairyDust() {
  const ref = useRef<HTMLCanvasElement>(null);
  const path = usePathname();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d")!;
    const fine = window.matchMedia("(pointer: fine)").matches;
    let w = 0, h = 0, dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const ps: P[] = [];
    let ambient = false;
    const spawn = (x: number, y: number, drift = 1) => {
      if (ps.length > 220) return;
      const a = Math.random() * Math.PI * 2;
      const sp = (0.2 + Math.random() * 0.8) * drift;
      ps.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 0.35,
        life: 0,
        max: 50 + Math.random() * 50,
        size: 0.8 + Math.random() * 2.2,
        color: COLORS[(Math.random() * COLORS.length) | 0],
        star: Math.random() < 0.35,
        spin: Math.random() * Math.PI,
      });
    };

    let raf = 0;
    let running = false;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i];
        p.life++;
        p.x += p.vx; p.y += p.vy;
        p.vx *= 0.985; p.vy = p.vy * 0.985 + 0.004;
        const t = p.life / p.max;
        if (t >= 1) { ps.splice(i, 1); continue; }
        const twinkle = 0.55 + 0.45 * Math.sin(p.life * 0.35 + p.spin * 4);
        ctx.globalAlpha = (1 - t) * twinkle;
        ctx.fillStyle = p.color;
        if (p.star) {
          const s = p.size * 2.4 * (1 - t * 0.5);
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.spin + p.life * 0.02);
          ctx.beginPath();
          ctx.moveTo(0, -s); ctx.quadraticCurveTo(0, 0, s, 0); ctx.quadraticCurveTo(0, 0, 0, s);
          ctx.quadraticCurveTo(0, 0, -s, 0); ctx.quadraticCurveTo(0, 0, 0, -s);
          ctx.fill();
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * (1 - t * 0.4), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      if (ps.length || ambient) raf = requestAnimationFrame(draw);
      else running = false;
    };
    const kick = () => { if (!running && !document.hidden) { running = true; raf = requestAnimationFrame(draw); } };

    // Survol : paillettes qui suivent le pointeur sur les éléments « magiques »
    let last = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const target = (e.target as HTMLElement | null)?.closest?.(".btn, .reel, [data-dust], .index-list a, .plist a");
      if (!target) return;
      const now = performance.now();
      if (now - last < 28) return;
      last = now;
      spawn(e.clientX + (Math.random() - 0.5) * 10, e.clientY + (Math.random() - 0.5) * 10, 0.8);
      if (Math.random() < 0.5) spawn(e.clientX, e.clientY, 1.2);
      kick();
    };
    if (fine) window.addEventListener("pointermove", onMove, { passive: true });

    // Écran tactile : un appui fait jaillir les paillettes, le doigt laisse une traînée
    const MAGIC = ".btn, .reel, [data-dust], .index-list a, .plist a, [data-holo], .chip, .cat, .fcard";
    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t || !(e.target as HTMLElement | null)?.closest?.(MAGIC)) return;
      for (let i = 0; i < 16; i++) spawn(t.clientX + (Math.random() - 0.5) * 16, t.clientY + (Math.random() - 0.5) * 16, 1.4);
      kick();
    };
    let lastT = 0;
    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      const now = performance.now();
      if (now - lastT < 40) return;
      lastT = now;
      spawn(t.clientX, t.clientY, 0.6);
      kick();
    };
    if (!fine) {
      window.addEventListener("touchstart", onTouchStart, { passive: true });
      window.addEventListener("touchmove", onTouchMove, { passive: true });
    }

    // Suspension dans le hero (quand il est visible)
    let timer = 0;
    const hero = document.querySelector<HTMLElement>(".hero-stage");
    let io: IntersectionObserver | undefined;
    if (hero) {
      io = new IntersectionObserver(([en]) => {
        ambient = en.isIntersecting && en.intersectionRatio > 0.3;
        if (ambient) kick();
      }, { threshold: [0, 0.3, 0.6] });
      io.observe(hero);
      timer = window.setInterval(() => {
        if (!ambient || document.hidden) return;
        const r = hero.querySelector(".hero-frame")?.getBoundingClientRect();
        if (!r) return;
        const x = r.left + Math.random() * r.width * 1.6 - r.width * 0.3;
        const y = r.top + r.height * (0.2 + Math.random() * 0.9);
        spawn(x, y, 0.4);
      }, 90);
    }

    // À l'arrivée sur une page : la poussière s'envole du titre
    const burst = window.setTimeout(() => {
      const t = document.querySelector<HTMLElement>(".ph-title, .rp-title");
      if (!t) return;
      const r = t.getBoundingClientRect();
      if (r.bottom < 0 || r.top > h) return;
      for (let i = 0; i < 90; i++) spawn(r.left + Math.random() * r.width, r.top + Math.random() * r.height, 1.1);
      kick();
    }, 900);

    return () => {
      clearTimeout(burst);
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      io?.disconnect();
      clearInterval(timer);
    };
  }, [path]);

  return <canvas ref={ref} className="dust" aria-hidden />;
}
