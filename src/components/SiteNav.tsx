"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PAGES } from "@/lib/salon";


export default function SiteNav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => setOpen(false), [path]);
  // Barre opaque dès qu'on défile (sauf au-dessus du hero sombre de l'accueil),
  // pour que le texte de la page ne passe plus sous le logo et le menu.
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const hero = document.querySelector(".fhero");
      const overHero = hero ? hero.getBoundingClientRect().bottom > 80 : false;
      setSolid(window.scrollY > 40 && !overHero);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [path]);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
  }, [open]);

  return (
    <>
      <div className={`nav-bar ${solid ? "on" : ""}`} aria-hidden />
      <nav className={`nav ${solid ? "solid" : ""}`} aria-label="Navigation principale">
        <Link href="/" className="brand serif">
          Fairy <em>Beauty</em>
        </Link>
        <ul>
          {PAGES.map(([href, label]) => (
            <li key={href}>
              <Link href={href} className={path === href ? "on" : ""}>{label}</Link>
            </li>
          ))}
        </ul>
        <span className="nav-space" />
      </nav>
      <Link href="/reserver" className="btn nav-cta">
        Réserver <span className="arr" aria-hidden>→</span>
      </Link>
      <button className={`burger ${open ? "x" : ""}`} onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Menu">
        <i /><i />
      </button>
      <div className={`mmenu ${open ? "open" : ""}`} aria-hidden={!open}>
        <ul>
          <li style={{ ["--i" as string]: 0 }}><Link href="/" tabIndex={open ? 0 : -1}>Accueil</Link></li>
          {PAGES.map(([href, label], i) => (
            <li key={href} style={{ ["--i" as string]: i + 1 }}>
              <Link href={href} tabIndex={open ? 0 : -1}>{label}</Link>
            </li>
          ))}
        </ul>
        <p>Hevié · Allansankomey · 8h–20h, 7j/7</p>
      </div>
    </>
  );
}
