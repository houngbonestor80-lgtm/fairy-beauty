"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PAGES, SALON, waLink } from "@/lib/salon";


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
        <span className="mm-glow" aria-hidden />
        <span className="mm-mark serif" aria-hidden>Beauty</span>
        <svg className="mm-stars" viewBox="0 0 100 100" aria-hidden>
          {[[18, 22, 1.4], [82, 14, 1], [70, 46, 1.8], [12, 64, .9], [88, 78, 1.2], [44, 90, .8]].map(([x, y, k], i) => (
            <path key={i} style={{ animationDelay: `${i * 0.45}s` }} transform={`translate(${x} ${y}) scale(${k})`} d="M0,-3 C.4,-.8 .8,-.4 3,0 C.8,.4 .4,.8 0,3 C-.4,.8 -.8,.4 -3,0 C-.8,-.4 -.4,-.8 0,-3Z" />
          ))}
        </svg>
        <p className="mm-kicker label">Menu</p>
        <ul>
          {[["/", "Accueil"] as const, ...PAGES].map(([href, label], i) => (
            <li key={href} style={{ ["--i" as string]: i }}>
              <Link href={href} tabIndex={open ? 0 : -1} className={path === href ? "on" : ""}>
                <small>{String(i + 1).padStart(2, "0")}</small>
                <span>{label}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mm-foot">
          <Link href="/reserver" className="btn mm-book" tabIndex={open ? 0 : -1}>
            Réserver mon créneau <span className="arr" aria-hidden>→</span>
          </Link>
          <div className="mm-links">
            <a href={waLink("Bonjour Fairy Beauty !")} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>WhatsApp ↗</a>
            <a href={`tel:${SALON.phones[0].replace(/\s/g, "")}`} tabIndex={open ? 0 : -1}>Appeler</a>
          </div>
          <p>{SALON.city} · {SALON.district} · 8h–20h, 7j/7</p>
        </div>
      </div>
    </>
  );
}
