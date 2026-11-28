// Formations du salon — CONTENU PROVISOIRE (durées, prix, programmes) à remplacer par les vraies infos du salon.

export type Formation = {
  slug: string;
  title: string;
  short: string;
  line: string;
  pitch: string[];
  image: string;
  image2: string;
  duration: string;
  schedule: string;
  price: string;
  certificate: string;
  prerequisites: string;
  level: string;
  program: { title: string; text: string }[];
  outcomes: string[];
  reels: string[];
};

export const FORMATIONS: Formation[] = [
  {
    slug: "maquillage",
    title: "Maquillage professionnel",
    short: "Maquillage",
    line: "Préparer la peau, construire un teint, travailler le regard : du naturel au glam de mariée.",
    pitch: [
      "Cette formation t'apprend à maquiller toutes les carnations, et surtout les peaux noires et métisses, que les tutos oublient souvent.",
      "Tu pratiques sur de vraies clientes au salon, avec Germyne à côté de toi, jusqu'à savoir faire un maquillage de mariée de A à Z.",
    ],
    image: "/photos/cours-maquillage.jpg",
    image2: "/photos/pinceaux.jpg",
    duration: "4 semaines",
    schedule: "Lundi au vendredi, 9h – 13h",
    price: "150 000 F CFA",
    certificate: "Attestation de formation Fairy Beauty",
    prerequisites: "Aucun. Tu viens comme tu es.",
    level: "Débutante à intermédiaire",
    program: [
      { title: "La peau avant tout", text: "Types de peau, hygiène, préparation et soins avant maquillage." },
      { title: "Le teint parfait", text: "Choisir les teintes, fond de teint, correcteurs, contouring et lumière." },
      { title: "Le regard", text: "Fards, eye-liner, faux cils, sourcils : les bases puis les effets." },
      { title: "Du jour au glam", text: "Maquillage naturel, soirée, photo : adapter le rendu à l'occasion." },
      { title: "La mariée", text: "Essai, tenue longue durée, retouches, organisation du jour J." },
      { title: "Se lancer", text: "Composer son kit, fixer ses prix, montrer son travail sur les réseaux." },
    ],
    outcomes: ["Maquiller une cliente du teint au regard", "Réaliser un maquillage de mariée qui tient", "Composer ton propre kit professionnel"],
    reels: ["v20", "v17", "v14", "v03"],
  },
  {
    slug: "ongles",
    title: "Manucure, pédicure & faux ongles",
    short: "Ongles",
    line: "Soins des mains et des pieds, pose de vernis, faux ongles et nail art.",
    pitch: [
      "Des soins de base jusqu'aux poses complètes : tu apprends les gestes propres et sûrs qui font revenir les clientes.",
      "Chaque séance se termine par de la pratique, d'abord sur capsules puis sur modèles.",
    ],
    image: "/photos/ongles-atelier.jpg",
    image2: "/photos/ongles.jpg",
    duration: "3 semaines",
    schedule: "Lundi au vendredi, 14h – 17h",
    price: "100 000 F CFA",
    certificate: "Attestation de formation Fairy Beauty",
    prerequisites: "Aucun.",
    level: "Débutante",
    program: [
      { title: "Hygiène et matériel", text: "Désinfection, outils, organisation du poste de travail." },
      { title: "Manucure", text: "Limage, cuticules, soin des mains, pose de vernis classique." },
      { title: "Pédicure", text: "Soin complet des pieds, callosités, vernis." },
      { title: "Semi-permanent", text: "Préparation, pose, lampe, dépose sans abîmer l'ongle." },
      { title: "Faux ongles", text: "Capsules, gel, formes et longueurs, entretien." },
      { title: "Nail art", text: "French, motifs, strass : créer des modèles qui se vendent." },
    ],
    outcomes: ["Faire une manucure et une pédicure complètes", "Poser et déposer du semi-permanent", "Réaliser une pose de faux ongles avec nail art"],
    reels: ["v07", "v09", "v19", "v10"],
  },
  {
    slug: "nouage",
    title: "Nouage de gele et foulard",
    short: "Gele",
    line: "Les styles traditionnels et modernes, pour les mariages et les cérémonies.",
    pitch: [
      "Le gele fait toute la tenue. Tu apprends à le nouer haut, net et solide, quel que soit le tissu.",
      "Une formation courte et très pratique, idéale pour démarrer vite une activité pendant la saison des mariages.",
    ],
    image: "/realisations/p01.jpg",
    image2: "/photos/foulard.jpg",
    duration: "1 semaine",
    schedule: "Samedi et dimanche, 10h – 14h",
    price: "50 000 F CFA",
    certificate: "Attestation de formation Fairy Beauty",
    prerequisites: "Aucun. Apporte deux foulards.",
    level: "Tous niveaux",
    program: [
      { title: "Les tissus", text: "Aso-oke, damas, wax, organza : comment chacun se travaille." },
      { title: "Les bases", text: "Préparer la tête, plier, poser, fixer sans épingles visibles." },
      { title: "Les grands styles", text: "Éventail, fleur, couronne, rosace : les modèles les plus demandés." },
      { title: "Le gele de mariée", text: "Volume, tenue toute la journée, accord avec la coiffure." },
      { title: "Rapidité", text: "Nouer vite et proprement les jours de grosse affluence." },
    ],
    outcomes: ["Nouer les styles les plus demandés", "Réaliser un gele de mariée qui tient", "Travailler vite pour les cérémonies"],
    reels: ["v03", "v04", "v12", "v05"],
  },
];

export const findFormation = (slug: string) => FORMATIONS.find((f) => f.slug === slug);

/** Attestations et certifications de Germyne (photos fournies par le salon, recadrées ; date de naissance floutée). */
export type Certification = { title: string; detail: string; org: string; year: string; image: string };
export const CERTIFICATIONS: Certification[] = [
  {
    title: "Certificat de Qualification aux Métiers (CQM)",
    detail: "Esthéticiens et spécialistes en soins de beauté",
    org: "Ministère des Enseignements secondaire, technique et de la Formation professionnelle · République du Bénin",
    year: "Session avril 2024",
    image: "/certifications/cqm-2024.jpg",
  },
  {
    title: "Attestation de fin de formation",
    detail: "Maquillage, nouage de foulard, perruquerie, soins du visage, faux cils, onglerie, pédicure, manucure",
    org: "Institut de beauté Blessing Make Up · Abomey-Calavi",
    year: "Année 2022",
    image: "/certifications/blessing-2022.jpg",
  },
];
