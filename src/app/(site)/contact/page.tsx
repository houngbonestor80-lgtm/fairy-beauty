import type { Metadata } from "next";
import { share } from "@/lib/og";
import Link from "next/link";
import Lines from "@/components/Lines";
import Reels from "@/components/Reels";
import { pick } from "@/lib/realisations";
import { SALON, waLink } from "@/lib/salon";
import ContactForm from "./ContactForm";

export const metadata: Metadata = share("contact", "Contact · Fairy Beauty", "Réservez, écrivez sur WhatsApp ou appelez Fairy Beauty, quartier Allansankomey à Hevié. Ouvert tous les jours de 8h à 20h. +229 01 53 04 29 05.");

const MAPS = "https://www.google.com/maps/search/?api=1&query=Allansankomey+Hevi%C3%A9+B%C3%A9nin";
const tel = (p: string) => `tel:${p.replace(/\s/g, "")}`;

export default function Contact() {
  return (
    <main>
      <header className="ct-head wrap">
        <p className="kicker label">Contact</p>
        <h1 className="ph-title serif" data-reveal>
          <Lines lines={["Parlez-nous", <em key="e">de vous.</em>]} />
        </h1>
        <p className="ph-lede" data-up>
          Un rendez-vous, un mariage, une formation, une perruque sur commande : choisissez le chemin le plus simple pour vous.
          Germyne vous répond elle-même.
        </p>

        <div className="ct-ways">
          <Link href="/reserver" className="ct-way is-main" data-holo data-up>
            <span className="label">Le plus rapide</span>
            <b className="serif">Réserver en ligne</b>
            <p>Choisissez la prestation, le jour et l&apos;heure. Vous payez au salon.</p>
            <span className="ct-go">Choisir mon créneau →</span>
          </Link>
          <a href={waLink("Bonjour Fairy Beauty !")} target="_blank" rel="noreferrer" className="ct-way" data-holo data-up>
            <span className="label">Une question</span>
            <b className="serif">WhatsApp</b>
            <p>Envoyez une photo du style voulu, on vous dit ce qui est possible et le prix.</p>
            <span className="ct-go">Écrire sur WhatsApp ↗</span>
          </a>
          <a href={tel(SALON.phones[0])} className="ct-way" data-holo data-up>
            <span className="label">De vive voix</span>
            <b className="serif">Appeler</b>
            <p>{SALON.phones.join(" · ")}</p>
            <span className="ct-go">Appeler le salon →</span>
          </a>
        </div>
      </header>

      <section className="ct-form wrap">
        <div className="ct-form-text">
          <p className="kicker label">Votre demande</p>
          <h2 className="big serif" data-reveal>
            <Lines lines={["Dites-nous ce qu'il vous faut,", <em key="e">on s&apos;occupe du reste.</em>]} />
          </h2>
          <ul className="ct-promises">
            <li data-up><b className="serif">Mariages et événements</b><span>Mariée, cortège, mamans : on prépare tout le monde, à l&apos;heure.</span></li>
            <li data-up><b className="serif">Paiement au salon</b><span>Rien à payer en ligne pour réserver une prestation.</span></li>
            <li data-up><b className="serif">7 jours sur 7</b><span>{SALON.hours}, sur rendez-vous.</span></li>
          </ul>
        </div>
        <ContactForm />
      </section>

      <section className="ct-visit">
        <div className="ct-visit-info wrap">
          <div data-up>
            <h4 className="label">Adresse</h4>
            <a href={MAPS} target="_blank" rel="noreferrer">Quartier {SALON.district}<br />{SALON.city}, Bénin ↗</a>
          </div>
          <div data-up>
            <h4 className="label">Horaires</h4>
            <p>Lundi → dimanche<br />8h – 20h</p>
          </div>
          <div data-up>
            <h4 className="label">Téléphone</h4>
            {SALON.phones.map((p) => <a key={p} href={tel(p)}>{p}</a>)}
          </div>
          <div data-up>
            <h4 className="label">Travailler avec nous</h4>
            <Link href="/collaborer">Devenir collaboratrice ou partenaire →</Link>
          </div>
        </div>
        <iframe
          className="ct-map"
          title="Fairy Beauty sur la carte"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps?q=Allansankomey,+Hevi%C3%A9,+B%C3%A9nin&output=embed"
        />
      </section>

      <section className="gallery">
        <div className="gallery-head wrap">
          <div>
            <p className="kicker label">Avant de venir</p>
            <h2 className="big serif">Un coup d&apos;œil <em>au travail de Germyne.</em></h2>
          </div>
          <Link href="/realisations" className="btn ghost">Tout le book →</Link>
        </div>
        <Reels items={pick("v24", "v19", "v18", "v11", "v02", "v06")} variant="strip" />
      </section>
    </main>
  );
}
