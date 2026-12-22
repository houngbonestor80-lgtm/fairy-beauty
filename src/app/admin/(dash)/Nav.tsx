"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  ["/admin", "Aujourd'hui"],
  ["/admin/nouveau", "+ Nouveau rendez-vous"],
  ["/admin/agenda", "Agenda"],
  ["/admin/reservations", "Réservations"],
  ["/admin/clientes", "Clientes"],
  ["/admin/statistiques", "Statistiques"],
  ["/admin/prestations", "Prestations & prix"],
  ["/admin/horaires", "Horaires & fermetures"],
  ["/admin/acces", "Accès"],
];

export default function Nav() {
  const path = usePathname();
  return (
    <nav className="ad-nav">
      {LINKS.map(([href, label]) => (
        <Link key={href} href={href} className={path === href ? "on" : ""}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
