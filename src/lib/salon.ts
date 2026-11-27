// Infos fixes du salon + catalogue de secours (utilisé tant que la base n'est pas branchée)

export const SALON = {
  name: "Fairy Beauty",
  owner: "Germyne Reinarde Akoua Houngbo",
  ownerShort: "Germyne",
  city: "Hevié",
  district: "Allansankomey",
  phones: ["+229 53 04 29 05", "+229 91 01 43 99"],
  whatsapp: "22953042905",
  hours: "Tous les jours, 8h – 20h",
  tz: "Africa/Porto-Novo",
};

export const PAGES = [
  ["/a-propos", "À propos"],
  ["/prestations", "Prestations"],
  ["/realisations", "Réalisations"],
  ["/formations", "Formations"],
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

export const CATEGORIES: Record<string, { label: string; image: string; line: string }> = {
  coiffure: { label: "Coiffure & perruques", image: "/realisations/v16.jpg", line: "Pose de perruque, boucles, chignons de mariée." },
  visage: { label: "Soins du visage", image: "/images/soin-visage.jpg", line: "Une peau nette, un teint qui respire." },
  maquillage: { label: "Maquillage", image: "/images/pinceaux.jpg", line: "Du naturel au glam, pour chaque grand jour." },
  ongles: { label: "Mains & pieds", image: "/images/manucure-french.jpg", line: "French, nail art, pédicure : le détail qui change tout." },
  corps: { label: "Soins du corps", image: "/images/pedicure.jpg", line: "Gommage, massage : le temps de souffler." },
  regard: { label: "Regard", image: "/images/maquillage-glam.jpg", line: "Cils et sourcils redessinés." },
  epilation: { label: "Épilation", image: "/images/maquillage-mariage.jpg", line: "À la cire, en douceur." },
  foulard: { label: "Nouage de foulard", image: "/realisations/p01.jpg", line: "Gele et foulards noués pour vos cérémonies." },
  formation: { label: "Formations", image: "/images/nail-art.jpg", line: "Apprendre le métier, repartir certifiée." },
};

const raw: [string, string, string, string, number, boolean][] = [
  ["pose-perruque", "coiffure", "Pose de perruque", "Pose, coupe et mise en forme de votre perruque.", 60, true],
  ["coiffure-mise-en-plis", "coiffure", "Coiffure & mise en plis", "Boucles, ondulations, lissage, baby hair.", 90, true],
  ["chignon-mariee", "coiffure", "Chignon de mariée", "Chignon travaillé, fleurs et accessoires. Essai conseillé.", 120, true],
  ["nettoyage-peau", "visage", "Nettoyage de peau", "Nettoyage en profondeur, gommage et masque adapté à votre peau.", 60, true],
  ["soin-anti-taches", "visage", "Soin anti-taches", "Soin ciblé pour unifier le teint.", 75, true],
  ["maquillage-naturel", "maquillage", "Maquillage naturel", "Teint frais, regard soigné, pour le quotidien ou un rendez-vous.", 45, true],
  ["maquillage-soiree", "maquillage", "Maquillage soirée", "Un make-up qui tient toute la nuit et qui photographie bien.", 60, true],
  ["maquillage-mariage", "maquillage", "Maquillage mariée", "Essai conseillé. Tenue longue durée pour la cérémonie et la fête.", 120, true],
  ["manucure", "ongles", "Manucure", "Soin des mains et pose de vernis classique ou semi-permanent.", 45, true],
  ["faux-ongles", "ongles", "Pose de faux ongles", "Pose complète avec la forme et la longueur de votre choix.", 90, true],
  ["nail-art", "ongles", "Nail art", "Décors sur mesure : french, motifs, strass.", 60, true],
  ["pedicure", "ongles", "Pédicure complète", "Soin des pieds, gommage, vernis.", 60, true],
  ["gommage-corps", "corps", "Gommage corporel", "Peau douce et lumineuse de la tête aux pieds.", 60, true],
  ["massage-relaxant", "corps", "Massage relaxant", "Une heure pour souffler.", 60, true],
  ["extension-cils", "regard", "Extension de cils", "Pose cil à cil pour un regard intense.", 90, true],
  ["sourcils", "regard", "Restructuration sourcils", "Épilation et teinture pour un regard net.", 30, true],
  ["epilation-visage", "epilation", "Épilation visage", "À la cire, en douceur.", 20, true],
  ["epilation-jambes", "epilation", "Épilation jambes", "À la cire, jambes complètes.", 45, true],
  ["gele-mariage", "foulard", "Nouage gele mariage", "Gele et foulards pour mariages, cérémonies et fêtes.", 45, true],
  ["foulard-ceremonie", "foulard", "Nouage foulard cérémonie", "Styles traditionnels ou modernes.", 30, true],
  ["formation-maquillage", "formation", "Formation maquillage", "Formation pratique et certifiante.", 120, false],
  ["formation-ongles", "formation", "Formation manucure & ongles", "Formation pratique et certifiante.", 120, false],
  ["formation-nouage", "formation", "Formation nouage de foulard", "Formation pratique et certifiante.", 120, false],
];

export const FALLBACK_SERVICES: Service[] = raw.map(([slug, category, name, description, duration_min, bookable], i) => ({
  id: slug,
  slug,
  category,
  name,
  description,
  duration_min,
  price_fcfa: null,
  price_from: false,
  bookable,
  sort: i,
}));

export const formatPrice = (s: Pick<Service, "price_fcfa" | "price_from">) =>
  s.price_fcfa == null
    ? "Prix au salon"
    : `${s.price_from ? "dès " : ""}${s.price_fcfa.toLocaleString("fr-FR").replace(/ /g, " ")} F CFA`;

export const formatDuration = (m: number) =>
  m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? String(m % 60).padStart(2, "0") : ""}`;
