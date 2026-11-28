// Formations du salon : les trois formules officielles (fiche de renseignements du salon).

export type Module = { title: string; text: string };

const M = {
  maquillage: { title: "Maquillage", text: "Connaître les types de peau et la préparer, choisir les bonnes teintes pour les peaux noires et métisses, construire un teint qui tient à la chaleur. Puis le regard, les lèvres et les finitions : du maquillage naturel de tous les jours au glam de soirée et de mariée." },
  foulard: { title: "Nouage de foulard", text: "Comprendre chaque tissu (aso-oke, damas, wax, organza) et préparer la tête pour une base nette. Tu apprends les styles les plus demandés, éventail, fleur, couronne, et à nouer un gele haut et solide qui tient toute la cérémonie." },
  cilsDirect: { title: "Pose de faux cils directe", text: "La pose rapide en bande ou en bouquets : choisir la longueur selon l'œil, couper, coller proprement au ras des cils naturels. Une prestation courte que les clientes demandent pour une sortie ou une fête." },
  cilsDetail: { title: "Faux cils détaillés", text: "La pose cil à cil, pour un regard naturel qui dure plusieurs semaines. Isoler chaque cil, choisir la courbure et l'épaisseur, coller sans abîmer, puis expliquer à la cliente l'entretien et les retouches." },
  perruquerie: { title: "Perruquerie", text: "Fabriquer une perruque de A à Z : prendre les mesures de la tête, préparer le bonnet et la closure ou la frontale, coudre les mèches proprement. Ensuite la couper, la teindre si besoin et la mettre en forme pour qu'elle paraisse naturelle." },
  visage: { title: "Soins du visage", text: "Analyser la peau de la cliente avant de commencer : grasse, sèche, mixte, à taches. Puis le nettoyage en profondeur, le gommage, l'extraction, le masque et le massage, avec les bons produits et les bons conseils pour la maison." },
  pediManu: { title: "Pédicure et manucure", text: "Les soins complets des mains et des pieds dans de bonnes conditions d'hygiène : désinfection du matériel, limage, cuticules, callosités, hydratation. Puis une pose de vernis nette et durable." },
  pedicure: { title: "Pédicure", text: "Le soin complet des pieds : bain, désinfection, coupe et limage, cuticules, traitement des callosités et des talons, massage. Une pose de vernis propre pour finir, et le bon matériel pour travailler en toute sécurité." },
  manucure: { title: "Manucure", text: "Le soin complet des mains : limage et forme des ongles, repousser et couper les cuticules, gommage, hydratation et massage. Puis une pose de vernis nette, classique ou semi-permanent." },
  onglerie: { title: "Onglerie", text: "Allonger et embellir l'ongle : pose de capsules, gel et faux ongles, choix des formes et des longueurs, remplissage et dépose sans abîmer l'ongle naturel. Puis le nail art (french, motifs, strass) pour créer des modèles qui se vendent." },
  sourcils: { title: "Teinture des sourcils", text: "Redessiner la ligne des sourcils selon la forme du visage, épiler pour la mettre en valeur, puis préparer et poser la teinture. Choisir la bonne nuance pour un résultat naturel, et faire le test avant pour éviter les réactions." },
  posePerruque: { title: "Pose de perruques", text: "Préparer les cheveux de la cliente (tresses à plat, bonnet), ajuster la perruque à sa tête, fondre la lace et dessiner un contour net. Puis la coupe, les baby hair et la mise en forme, pour une perruque qui ne se voit pas." },
  chignons: { title: "Chignons événementiels", text: "Les chignons de mariée et de cérémonie : préparer la base, construire le volume, travailler les torsades et les boucles. Puis placer fleurs, épingles et accessoires pour une coiffure qui tient de la cérémonie jusqu'à la fin de la fête." },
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
  "Gin Royal : 1",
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
