import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import Reels from "@/components/Reels";
import { pick } from "@/lib/realisations";
import { SALON, waLink } from "@/lib/salon";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact · Fairy Beauty",
  description: "Fairy Beauty, quartier Allansankomey à Hevié. Ouvert tous les jours de 8h à 20h. +229 01 53 04 29 05.",
};

export default function Contact() {
  return (
    <main>
      <PageHead
        kicker="Contact"
        lines={["On vous attend", <em key="e">à Hevié.</em>]}
        lede="Ouvert tous les jours de 8h à 20h, sur rendez-vous. Le plus simple : réservez en ligne ou écrivez-nous sur WhatsApp."
      />

      <section className="contact wrap">
        <div className="contact-info">
          <div data-up>
            <h4 className="label">Adresse</h4>
            <a href="https://www.google.com/maps/search/?api=1&query=Allansankomey+Hevi%C3%A9+B%C3%A9nin" target="_blank" rel="noreferrer">
              Quartier {SALON.district}<br />{SALON.city}, Bénin ↗
            </a>
          </div>
          <div data-up>
            <h4 className="label">Horaires</h4>
            <p>Lundi → dimanche<br />8h – 20h</p>
          </div>
          <div data-up>
            <h4 className="label">Téléphone</h4>
            {SALON.phones.map((p) => <a key={p} href={`tel:${p.replace(/\s/g, "")}`}>{p}</a>)}
          </div>
          <div data-up>
            <h4 className="label">Rendez-vous</h4>
            <Link href="/reserver">Réserver en ligne →</Link>
            <a href={waLink("Bonjour Fairy Beauty !")} target="_blank" rel="noreferrer">WhatsApp ↗</a>
          </div>
        </div>
        <div className="contact-side">
          <ContactForm />
          <iframe
            className="contact-map"
            title="Fairy Beauty sur la carte"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Allansankomey,+Hevi%C3%A9,+B%C3%A9nin&output=embed"
          />
        </div>
      </section>

      <section className="gallery">
        <div className="gallery-head wrap">
          <div>
            <p className="kicker label">Avant de venir</p>
            <h2 className="big serif">Un coup d&apos;œil <em>au salon.</em></h2>
          </div>
        </div>
        <Reels items={pick("v24", "v19", "v18", "v11", "v02", "v06")} variant="strip" />
      </section>
    </main>
  );
}
