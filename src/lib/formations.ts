// Formations du salon. Les champs vides ne s'affichent pas : on les remplit dès que le salon donne les détails.

export type Formation = {
  slug: string;
  title: string;
  line: string;
  image: string;
  duration?: string;      // ex. « 2 semaines »
  schedule?: string;      // ex. « Lundi au vendredi, 9h–13h »
  price?: string;         // ex. « 75 000 F CFA »
  certificate?: string;   // ex. « Certificat Fairy Beauty »
  program?: string[];     // modules
  prerequisites?: string;
};

export const FORMATIONS: Formation[] = [
  {
    slug: "maquillage",
    title: "Maquillage professionnel",
    line: "Préparer la peau, construire un teint, travailler le regard : du naturel au glam de mariée.",
    image: "/realisations/v20.jpg",
  },
  {
    slug: "ongles",
    title: "Manucure, pédicure & faux ongles",
    line: "Soins des mains et des pieds, pose de vernis, faux ongles et nail art.",
    image: "/images/manucure-french.jpg",
  },
  {
    slug: "nouage",
    title: "Nouage de gele et foulard",
    line: "Les styles traditionnels et modernes, pour les mariages et les cérémonies.",
    image: "/realisations/v03.jpg",
  },
];

/** Attestations et certifications de Germyne — la section « À propos » ne s'affiche que s'il y en a. */
export type Certification = { title: string; org?: string; year?: string; image?: string };
export const CERTIFICATIONS: Certification[] = [];
