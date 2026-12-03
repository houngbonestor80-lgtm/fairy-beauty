import type { Metadata } from "next";
import { share } from "@/lib/og";
import Lines from "@/components/Lines";
import PageHead from "@/components/PageHead";
import Reels from "@/components/Reels";
import { pick } from "@/lib/realisations";
import CollabForm from "./CollabForm";

export const metadata: Metadata = share("collaborer", "Collaborer · Fairy Beauty", "Maquilleuses, coiffeuses, spécialistes du gele, des perruques ou des ongles : rejoignez l'équipe Fairy Beauty sur les grands événements. Organisateurs et entreprises : confiez-nous la beauté de votre événement.");

const Arrow = () => <span className="arr" aria-hidden>→</span>;

export default function Collaborer() {
  return (
    <main>
      <PageHead
        kicker="Collaborer"
        lines={["Les grands jours", <em key="e">se préparent</em>, "à plusieurs."]}
        lede="Un mariage avec tout le cortège, un gala, un défilé : quand l'événement grandit, Fairy Beauty s'entoure. Nous cherchons des professionnelles pour renforcer l'équipe, et des partenaires qui organisent de beaux événements."
        image="/photos/maquillage-2.jpg"
      />

      <section className="co-doors wrap">
        <article className="co-door" data-holo data-up>
          <span className="label">01 · Vous êtes professionnelle</span>
          <h2 className="serif">Rejoignez <em>l&apos;équipe.</em></h2>
          <p>
            Maquilleuse, coiffeuse, spécialiste du gele, des perruques, des cils ou des ongles : vous travaillez à nos côtés sur les mariages,
            les cérémonies et les événements d&apos;entreprise, en suivant la méthode et le niveau de Germyne.
          </p>
          <ul>
            <li>Des missions sur de grands événements</li>
            <li>Un travail en équipe, coordonné par Germyne</li>
            <li>Une rémunération convenue pour chaque mission</li>
          </ul>
          <a href="#ecrire" className="btn">Proposer ma candidature <Arrow /></a>
        </article>
        <article className="co-door is-dark" data-holo data-up>
          <span className="label">02 · Vous organisez des événements</span>
          <h2 className="serif">Confiez-nous <em>la beauté.</em></h2>
          <p>
            Organisateurs de mariage, agences, entreprises, associations : une seule équipe prépare toutes vos invitées,
            mariée et cortège, hôtesses, mannequins ou personnel, le même jour et à l&apos;heure.
          </p>
          <ul>
            <li>Une seule interlocutrice pour toute l&apos;équipe</li>
            <li>Un devis selon le nombre de personnes et les prestations</li>
            <li>Maquillage, coiffure, gele, perruques le jour J</li>
          </ul>
          <a href="#ecrire" className="btn">Demander un devis <Arrow /></a>
        </article>
      </section>

      <section className="steps wrap">
        <p className="kicker label">Comment ça se passe</p>
        <h2 className="big serif" data-reveal>
          <Lines lines={["Simple, et sans", <em key="e">mauvaise surprise.</em>]} />
        </h2>
        <ol>
          <li data-up><b className="serif">1</b><span><strong>Vous nous écrivez.</strong> Votre travail en photos si vous êtes professionnelle, votre événement si vous êtes organisateur.</span></li>
          <li data-up><b className="serif">2</b><span><strong>On se rencontre.</strong> Un essai au salon avec Germyne pour les professionnelles, un devis précis pour les événements.</span></li>
          <li data-up><b className="serif">3</b><span><strong>Le jour J.</strong> L&apos;équipe arrive préparée, chacune à son poste, jusqu&apos;à la dernière retouche.</span></li>
        </ol>
      </section>

      <section className="co-values">
        <div className="wrap">
          <p className="kicker label" style={{ color: "var(--gold-2)" }}>Ce qu&apos;on attend de chaque collaboratrice</p>
          <ul>
            <li className="serif" data-up>La ponctualité, parce qu&apos;une mariée n&apos;attend pas.</li>
            <li className="serif" data-up>L&apos;hygiène du matériel, à chaque cliente.</li>
            <li className="serif" data-up>Un travail propre, au niveau du salon.</li>
          </ul>
        </div>
      </section>

      <section id="ecrire" className="ct-form wrap">
        <div className="ct-form-text">
          <p className="kicker label">Prendre contact</p>
          <h2 className="big serif" data-reveal>
            <Lines lines={["Parlons de", <em key="e">ce qu&apos;on peut faire ensemble.</em>]} />
          </h2>
          <p className="ph-lede" data-up>Remplissez le formulaire : votre message part sur le WhatsApp du salon, déjà rédigé, et Germyne vous répond.</p>
        </div>
        <CollabForm />
      </section>

      <section className="gallery">
        <div className="gallery-head wrap">
          <div>
            <p className="kicker label">Le niveau du salon</p>
            <h2 className="big serif">Voilà le travail <em>de Germyne.</em></h2>
          </div>
        </div>
        <Reels items={pick("v16", "v03", "v17", "v12", "v07", "v20")} variant="strip" />
      </section>
    </main>
  );
}
