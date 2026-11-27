"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/** Toute la mise en mouvement de la page d'accueil. */
export default function Motion() {
  const path = usePathname();
  useEffect(() => {
    const has = (sel: string) => document.querySelector(sel) !== null;
    window.scrollTo(0, 0);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const lenis = new Lenis({ lerp: 0.09 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // Entrée : le mot s'ouvre, le portrait monte
      const mm = gsap.matchMedia();
      if (has(".hero")) {
      const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
      intro
        .from(".hero-word .l", { yPercent: 110, duration: 1.4 })
        .from(".hero-word .r", { yPercent: 110, duration: 1.4 }, "<0.1")
        .from(".hero-frame", { clipPath: "inset(100% round 999px 999px 18px 18px)", duration: 1.4 }, "<0.25")
        .from(".hero-meta > *", { y: 20, opacity: 0, stagger: 0.1, duration: 1 }, "<0.5");

      // Geste signature : au scroll, le mot s'écarte et le portrait remplit l'écran
      mm.add({ desk: "(min-width: 861px)", mob: "(max-width: 860px)" }, (c) => {
        const desk = c.conditions?.desk;
        const tl = gsap.timeline({
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom bottom", scrub: 1 },
          defaults: { ease: "none" },
        });
        tl.to(".hero-word .l", desk ? { xPercent: -70, opacity: 0.15 } : { yPercent: -120, opacity: 0.15 }, 0)
          .to(".hero-word .r", desk ? { xPercent: 70, opacity: 0.15 } : { yPercent: 120, opacity: 0.15 }, 0)
          .to(".hero-frame", { width: "100vw", height: "100svh", aspectRatio: "auto", clipPath: "inset(0 round 0px 0px 0px 0px)" }, 0)
          .to(".hero-frame img", { scale: 1, objectPosition: "50% 25%" }, 0)
          .to(".hero-meta", { opacity: 0, y: -30 }, 0)
          .to(".hero-veil", { opacity: 1 }, 0.45)
          .to(".hero-claim", { opacity: 1, y: 0 }, 0.6)
          .from(".hero-claim .line-mask > span", { yPercent: 105, stagger: 0.08 }, 0.6);
      });

      }

      // Bande wax infinie qui accélère avec le scroll
      if (has(".wax-track")) {
      const wax = gsap.to(".wax-track", { xPercent: -50, repeat: -1, duration: 28, ease: "none" });
      ScrollTrigger.create({
        onUpdate: (self) => {
          const v = gsap.utils.clamp(-6, 6, self.getVelocity() / 300);
          gsap.to(wax, { timeScale: 1 + Math.abs(v), duration: 0.3, overwrite: true });
          gsap.to(wax, { timeScale: 1, duration: 1.2, delay: 0.3 });
        },
      });
      }

      // Titres révélés ligne par ligne
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el.querySelectorAll(".line-mask > span"), {
          yPercent: 105,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });

      // Paragraphes : légère montée
      gsap.utils.toArray<HTMLElement>("[data-up]").forEach((el) => {
        gsap.from(el, { y: 30, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });

      // Parallaxe interne des images
      gsap.utils.toArray<HTMLElement>("[data-parallax] img").forEach((img) => {
        gsap.fromTo(img, { yPercent: -8 }, {
          yPercent: 8, ease: "none",
          scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      // Collage : éléments qui flottent à des vitesses différentes
      gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
        const sp = Number(el.dataset.speed) || 0;
        gsap.fromTo(el, { yPercent: -sp }, {
          yPercent: sp, ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      // Prestations : défilement horizontal piloté par le scroll vertical (desktop)
      mm.add("(min-width: 861px)", () => {
        const track = document.querySelector<HTMLElement>(".hscroll-track");
        if (!track) return;
        const dist = () => track.scrollWidth - window.innerWidth;
        gsap.to(track, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: { trigger: ".hscroll", start: "top top", end: () => `+=${dist()}`, scrub: 1, pin: true, invalidateOnRefresh: true },
        });
      });

      // Formation : liste qui s'aligne
      if (has(".formation li")) gsap.from(".formation li", {
        x: 60, opacity: 0, stagger: 0.12, duration: 1, ease: "expo.out",
        scrollTrigger: { trigger: ".formation ol", start: "top 80%" },
      });

      // Pied de page : le nom remonte
      if (has(".foot .mega")) gsap.from(".foot .mega .line-mask > span", {
        yPercent: 100, stagger: 0.06, duration: 1.2, ease: "expo.out",
        scrollTrigger: { trigger: ".foot", start: "top 90%" },
      });
    });

    // Liens d'ancre via Lenis
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      e.preventDefault();
      lenis.scrollTo(a.getAttribute("href")!, { offset: 0, duration: 1.4 });
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [path]);

  return null;
}
