// Infos fixes du salon + catalogue de secours (utilisé tant que la base n'est pas branchée)

export const SALON = {
  name: "Fairy Beauty",
  owner: "Germyne Reinarde Akoua Houngbo",
  ownerShort: "Germyne",
  city: "Hevié",
  district: "Allansankomey",
  phones: ["+229 01 53 04 29 05", "+229 01 94 21 95 35"],
  whatsapp: "2290153042905",
  hours: "Tous les jours, 8h – 20h",
  tz: "Africa/Porto-Novo",
};

export const PAGES = [
  ["/a-propos", "À propos"],
  ["/prestations", "Prestations"],
  ["/realisations", "Réalisations"],
  ["/formations", "Formations"],
  ["/collaborer", "Collaborer"],
  ["/contact", "Contact"],
] as const;

export const waLink = (text: string) =>
  `https://wa.me/${SALON.whatsapp}?text=${encodeURIComponent(text)}`;

export type Service = {
  id: string;
  slug: string;
  category: string;
  name: string;
  description: string | null;
  duration_min: number;
  price_fcfa: number | null;
  price_from: boolean;
  bookable: boolean;
  is_active?: boolean;
  sort: number;
};

export type Category = {
  label: string;
  /** image principale (carte + en-tête de la page) */
  image: string;
  /** seconde image, dans la page */
  image2: string;
  line: string;
  intro: string;
  tips: string[];
  /** catégorie de réalisations à montrer sur la page (vidéos du salon) */
  reels?: "perruque" | "gele" | "maquillage";
  /** photos d'inspiration (libres de droits, pas des réalisations du salon) */
  inspo?: string[];
  /** grande photo mise en avant (facultative) */
  feature?: { image: string; title: string; em: string; text: string };
};

// Photos /photos/* : images libres (Unsplash) en attendant les photos du salon.
export const CATEGORIES: Record<string, Category> = {
  perruque: {
    label: "Perruques", image: "/photos/perruque.jpg", image2: "/photos/perruque-2.jpg",
    inspo: ["/photos/inspi/perruque-1.jpg", "/photos/inspi/perruque-2.jpg", "/photos/inspi/perruque-3.jpg"],
    line: "Confection, pose, mise en plis, chignons de mariée.",
    intro: "Perruque posée au naturel, boucles qui tiennent toute la fête, chignon de mariée travaillé fleur par fleur : la perruque est la grande spécialité du salon, de la confection à la pose.",
    tips: ["Venez avec votre perruque ou vos mèches si vous les avez déjà.", "Pour un chignon de mariée, un essai quelques jours avant est conseillé.", "Cheveux propres et démêlés : on gagne du temps et la perruque tient mieux."],
    reels: "perruque",
  },
  maquillage: {
    label: "Maquillage", image: "/photos/maquillage.jpg", image2: "/photos/palette.jpg",
    inspo: ["/photos/inspi/maquillage-1.jpg", "/photos/inspi/maquillage-2.jpg", "/photos/inspi/maquillage-3.jpg"],
    feature: { image: "/photos/maquillage-glam.jpg", title: "Un regard", em: "qui ne passe pas inaperçu.", text: "Teint lumineux, regard travaillé, lèvres glossy : le maquillage glam, pour les soirées, les shootings et les grands jours." },
    line: "Du naturel au glam, pour chaque grand jour.",
    intro: "Un teint qui sublime les peaux noires et métisses, un regard travaillé, une tenue qui résiste à la chaleur et à la danse.",
    tips: ["Arrivez le visage propre, sans crème grasse.", "Montrez une photo de la tenue : on accorde les couleurs.", "Pour la mariée, prévoyez l'essai une à deux semaines avant."],
    reels: "maquillage",
  },
  foulard: {
    label: "Nouage de gele", image: "/realisations/p01.jpg", image2: "/photos/foulard.jpg",
    inspo: ["/photos/inspi/foulard-1.jpg", "/photos/inspi/foulard-2.jpg", "/photos/inspi/foulard-3.jpg", "/photos/inspi/foulard-4.jpg"],
    line: "Gele et foulards noués pour vos cérémonies.",
    intro: "Le gele, c'est la signature d'une tenue de fête. Germyne le noue haut, net et solide, en accord avec votre tissu et votre visage.",
    tips: ["Apportez votre gele bien repassé.", "Coiffez-vous avant : le gele se pose sur une base nette.", "Pour un mariage, réservez tôt le matin."],
    reels: "gele",
  },
  visage: {
    label: "Soins du visage", image: "/photos/visage.jpg", image2: "/photos/visage-2.jpg",
    inspo: ["/photos/inspi/visage-1.jpg", "/photos/inspi/visage-2.jpg", "/photos/inspi/visage-3.jpg"],
    line: "Une peau nette, un teint qui respire.",
    intro: "Nettoyage en profondeur, gommage doux et masque adapté : une heure pour retrouver une peau nette et un teint uniforme.",
    tips: ["Évitez le gommage maison 48 h avant le soin.", "Signalez toute allergie ou traitement en cours.", "Un soin par mois suffit pour garder le résultat."],
  },
  ongles: {
    label: "Mains & pieds", image: "/photos/ongles.jpg", image2: "/photos/ongles-2.jpg",
    inspo: ["/photos/inspi/ongles-1.jpg", "/photos/inspi/ongles-2.jpg", "/photos/inspi/ongles-3.jpg", "/photos/inspi/ongles-4.jpg"],
    line: "French, nail art, pédicure : le détail qui change tout.",
    intro: "Manucure, pose de faux ongles, nail art sur mesure et pédicure complète : des mains et des pieds soignés jusqu'au bout des ongles.",
    tips: ["Apportez une photo du modèle d'ongles que vous voulez.", "Le semi-permanent tient deux à trois semaines.", "Pour la pédicure, venez en sandales."],
  },
  regard: {
    label: "Cils & sourcils", image: "/photos/regard.jpg", image2: "/photos/regard-2.jpg",
    inspo: ["/photos/inspi/regard-1.jpg", "/photos/inspi/regard-2.jpg", "/photos/inspi/regard-3.jpg"],
    line: "Cils et sourcils redessinés.",
    intro: "Extensions de cils posées cil à cil et sourcils restructurés : le regard est net, même sans maquillage.",
    tips: ["Venez sans mascara pour une pose de cils.", "Évitez l'eau sur les cils pendant 24 h.", "Un remplissage toutes les trois semaines."],
  },
  corps: {
    label: "Soins du corps", image: "/photos/corps.jpg", image2: "/photos/corps-2.jpg",
    line: "Gommage, massage : le temps de souffler.",
    intro: "Gommage corporel et massage relaxant pour une peau douce et un vrai moment de pause.",
    tips: ["Prévoyez une tenue confortable.", "Buvez de l'eau après le massage.", "Le gommage prépare bien la peau avant un événement."],
  },
  epilation: {
    label: "Épilation", image: "/photos/epilation.jpg", image2: "/photos/visage-2.jpg",
    line: "À la cire, en douceur.",
    intro: "Épilation à la cire du visage et des jambes, rapide et soignée.",
    tips: ["Laissez pousser les poils environ 5 mm.", "Évitez le soleil et le gommage le jour même.", "Hydratez la peau le lendemain."],
  },
  formation: {
    label: "Formations", image: "/photos/cours-maquillage.jpg", image2: "/photos/pinceaux.jpg",
    line: "Apprendre le métier, repartir certifiée.", intro: "", tips: [],
  },
};

const raw: [string, string, string, string, number, boolean, number?, boolean?][] = [
  ["pose-perruque", "perruque", "Pose de perruque", "Pose, coupe et mise en forme de votre perruque.", 60, true, 7000, true],
  ["confection-perruque", "perruque", "Confection de perruque", "Perruque fabriquée sur mesure, selon le modèle et la longueur choisis. Sur commande.", 180, false, 35000, true],
  ["coiffure-mise-en-plis", "perruque", "Mise en plis", "Boucles, ondulations, lissage, baby hair.", 90, true, 10000, true],
  ["chignon-mariee", "perruque", "Chignon de mariée", "Chignon travaillé, fleurs et accessoires. Essai conseillé.", 120, true, 25000, true],
  ["nettoyage-peau", "visage", "Nettoyage de peau", "Nettoyage en profondeur, gommage et masque adapté à votre peau.", 60, true, 10000, false],
  ["soin-anti-taches", "visage", "Soin anti-taches", "Soin ciblé pour unifier le teint.", 75, true, 15000, false],
  ["maquillage-naturel", "maquillage", "Maquillage naturel", "Teint frais, regard soigné, pour le quotidien ou un rendez-vous.", 45, true, 8000, false],
  ["maquillage-soiree", "maquillage", "Maquillage soirée", "Un make-up qui tient toute la nuit et qui photographie bien.", 60, true, 15000, false],
  ["maquillage-mariage", "maquillage", "Maquillage mariée", "Essai conseillé. Tenue longue durée pour la cérémonie et la fête.", 120, true, 35000, true],
  ["manucure", "ongles", "Manucure", "Soin des mains et pose de vernis classique ou semi-permanent.", 45, true, 5000, false],
  ["faux-ongles", "ongles", "Pose de faux ongles", "Pose complète avec la forme et la longueur de votre choix.", 90, true, 10000, true],
  ["nail-art", "ongles", "Nail art", "Décors sur mesure : french, motifs, strass.", 60, true, 7000, true],
  ["pedicure", "ongles", "Pédicure complète", "Soin des pieds, gommage, vernis.", 60, true, 6000, false],
  ["gommage-corps", "corps", "Gommage corporel", "Peau douce et lumineuse de la tête aux pieds.", 60, true, 12000, false],
  ["massage-relaxant", "corps", "Massage relaxant", "Une heure pour souffler.", 60, true, 15000, false],
  ["extension-cils", "regard", "Extension de cils", "Pose cil à cil pour un regard intense.", 90, true, 15000, false],
  ["sourcils", "regard", "Restructuration sourcils", "Épilation et teinture pour un regard net.", 30, true, 3000, false],
  ["epilation-visage", "epilation", "Épilation visage", "À la cire, en douceur.", 20, true, 3000, false],
  ["epilation-jambes", "epilation", "Épilation jambes", "À la cire, jambes complètes.", 45, true, 8000, false],
  ["gele-mariage", "foulard", "Nouage de gele (mariage)", "Gele et foulards pour mariages, cérémonies et fêtes.", 45, true, 5000, true],
  ["foulard-ceremonie", "foulard", "Nouage foulard cérémonie", "Styles traditionnels ou modernes.", 30, true, 3000, false],
  ["formation-3-mois", "formation", "Formation 3 mois", "Maquillage, foulard, faux cils, perruquerie, soins du visage, pédicure et manucure. + 50 000 F d'attestation.", 120, false, 100000, false],
  ["formation-6-mois", "formation", "Formation 6 mois", "Tout le programme de 3 mois, plus l'onglerie. + 50 000 F d'attestation.", 120, false, 150000, false],
  ["formation-1-an", "formation", "Formation 1 an", "Tout le programme de 6 mois, plus sourcils, pose de perruques et chignons événementiels. + 50 000 F d'attestation.", 120, false, 200000, false],
];

// Prix provisoires (à remplacer par les vrais tarifs du salon)
export const FALLBACK_SERVICES: Service[] = raw.map(([slug, category, name, description, duration_min, bookable, price, from], i) => ({
  id: slug,
  slug,
  category,
  name,
  description,
  duration_min,
  price_fcfa: price ?? null,
  price_from: from ?? false,
  bookable,
  sort: i,
}));

export const formatPrice = (s: Pick<Service, "price_fcfa" | "price_from">) =>
  s.price_fcfa == null
    ? "Prix au salon"
    : `${s.price_from ? "dès " : ""}${s.price_fcfa.toLocaleString("fr-FR").replace(/ /g, " ")} F CFA`;

export const formatDuration = (m: number) =>
  m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? String(m % 60).padStart(2, "0") : ""}`;
