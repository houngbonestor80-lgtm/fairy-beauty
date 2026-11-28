// Formations du salon : les trois formules officielles (fiche de renseignements du salon).

export type Module = { title: string; text: string };

const M = {
  maquillage: { title: "Maquillage", text: "Préparer la peau, construire le teint, travailler le regard : du naturel au glam." },
  foulard: { title: "Nouage de foulard", text: "Les styles de gele les plus demandés, noués haut, nets et solides." },
  cilsDirect: { title: "Pose de faux cils directe", text: "La pose rapide en bande ou en bouquets, prête en quelques minutes." },
  cilsDetail: { title: "Faux cils détaillés", text: "La pose cil à cil, pour un regard naturel qui dure." },
  perruquerie: { title: "Perruquerie", text: "Fabriquer une perruque : préparer, monter, coudre et mettre en forme." },
  visage: { title: "Soins du visage", text: "Nettoyage de peau, gommage et masques adaptés à chaque peau." },
  pediManu: { title: "Pédicure et manucure", text: "Soins complets des mains et des pieds, pose de vernis." },
  pedicure: { title: "Pédicure", text: "Soin complet des pieds, callosités, vernis." },
  manucure: { title: "Manucure", text: "Limage, cuticules, soin des mains, pose de vernis." },
  onglerie: { title: "Onglerie", text: "Faux ongles, gel, capsules et nail art." },
  sourcils: { title: "Teinture des sourcils", text: "Redessiner et colorer les sourcils selon le visage." },
  posePerruque: { title: "Pose de perruques", text: "Poser une perruque au naturel : contour net, forme ajustée au visage." },
  chignons: { title: "Chignons événementiels", text: "Chignons de mariée et de cérémonie, avec fleurs et accessoires." },
} satisfies Record<string, Module>;

export type Formation = {
  slug: string;
  title: string;
  short: string;
  line: string;
  pitch: string[];
  image: string;
  image2: string;
  duration: string;
  price: string;
  /** modules du programme ; `added` = modules en plus par rapport à la formule précédente */
  program: Module[];
  added: string[];
  outcomes: string[];
  reels: string[];
  featured?: boolean;
};

/** Frais d'attestation, en plus du prix de la formation */
export const ATTESTATION_FEE = "50 000 F CFA";
export const CERTIFICATE = "Attestation de formation";

/** À apporter à l'entrée en formation */
export const ENTRY_ITEMS: string[] = [
  "Riz : 5 kg",
  "Bière Royale : 1",
  "Sucrerie : 1",
  "Eau : 1",
  "Pour le mannequin : un pagne et des boucles d'oreilles",
];

export const FORMATIONS: Formation[] = [
  {
    slug: "3-mois",
    title: "Formation 3 mois",
    short: "3 mois",
    line: "L'essentiel de l'esthétique : maquillage, foulard, faux cils, perruquerie, soins du visage, mains et pieds.",
    pitch: [
      "Trois mois pour apprendre les gestes de base de tout le métier, et pouvoir déjà travailler pour des clientes.",
      "Tu pratiques au salon, avec Germyne à côté de toi, sur chaque module.",
    ],
    image: "/photos/cours-maquillage.jpg",
    image2: "/photos/pinceaux.jpg",
    duration: "3 mois",
    price: "100 000 F CFA",
    program: [M.maquillage, M.foulard, M.cilsDirect, M.cilsDetail, M.perruquerie, M.visage, M.pediManu],
    added: [],
    outcomes: ["Maquiller et nouer un gele", "Poser des faux cils, en direct et en détaillé", "Faire des soins du visage, une pédicure et une manucure"],
    reels: ["v20", "v03", "v17", "v07"],
  },
  {
    slug: "6-mois",
    title: "Formation 6 mois",
    short: "6 mois",
    line: "Tout le programme de 3 mois, plus l'onglerie : faux ongles, gel et nail art.",
    pitch: [
      "Six mois pour aller plus loin : tu reprends tous les modules de la formule 3 mois, avec plus de temps de pratique.",
      "Tu ajoutes l'onglerie, une des prestations les plus demandées en salon.",
    ],
    image: "/photos/ongles-atelier.jpg",
    image2: "/photos/ongles.jpg",
    duration: "6 mois",
    price: "150 000 F CFA",
    program: [M.maquillage, M.foulard, M.cilsDirect, M.cilsDetail, M.perruquerie, M.visage, M.pedicure, M.manucure, M.onglerie],
    added: ["Onglerie"],
    outcomes: ["Tout ce qu'on apprend en 3 mois", "Poser des faux ongles et faire du nail art", "Proposer une carte de soins complète"],
    reels: ["v12", "v14", "v09", "v04"],
  },
  {
    slug: "1-an",
    title: "Formation 1 an",
    short: "1 an",
    line: "La formation la plus complète : tout le programme de 6 mois, plus sourcils, pose de perruques et chignons événementiels.",
    pitch: [
      "Un an pour maîtriser tout le métier, du maquillage aux chignons de mariée, comme Germyne au salon.",
      "C'est la formule pour ouvrir ton propre salon, avec toutes les prestations à ta carte.",
    ],
    image: "/photos/regard.jpg",
    image2: "/photos/perruque-2.jpg",
    duration: "1 an",
    price: "200 000 F CFA",
    program: [M.maquillage, M.foulard, M.cilsDirect, M.cilsDetail, M.perruquerie, M.visage, M.pedicure, M.manucure, M.onglerie, M.sourcils, M.posePerruque, M.chignons],
    added: ["Teinture des sourcils", "Pose de perruques", "Chignons événementiels"],
    outcomes: ["Tout ce qu'on apprend en 6 mois", "Poser une perruque et réaliser un chignon de mariée", "Ouvrir ton salon avec une carte complète"],
    reels: ["v16", "v20", "v12", "v19"],
    featured: true,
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
