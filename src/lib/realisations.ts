// Réalisations de Germyne (vidéos et photos envoyées par le salon)

export type RealCat = "coiffure" | "gele" | "maquillage";

export type Realisation = {
  id: string;
  cat: RealCat;
  title: string;
  kind: "video" | "photo";
  /** vidéo complète avec son (lecteur) */
  src?: string;
  /** boucle courte sans son (vignettes) */
  loop?: string;
  /** image fixe */
  poster: string;
};

export const REAL_CATS: Record<RealCat, string> = {
  coiffure: "Coiffure",
  gele: "Gele & foulard",
  maquillage: "Maquillage",
};

const v = (n: string, cat: RealCat, title: string): Realisation => ({
  id: `v${n}`,
  cat,
  title,
  kind: "video",
  src: `/realisations/v${n}.mp4`,
  loop: `/realisations/v${n}-loop.mp4`,
  poster: `/realisations/v${n}.jpg`,
});

export const REALISATIONS: Realisation[] = [
  v("16", "coiffure", "Chignon de mariée"),
  v("03", "gele", "Gele fuchsia & éventail"),
  v("20", "maquillage", "Regard corail"),
  v("07", "coiffure", "Carré bouclé bordeaux"),
  { id: "p01", cat: "gele", title: "Gele violet & or", kind: "photo", poster: "/realisations/p01.jpg" },
  v("04", "gele", "Gele noir et blanc"),
  v("08", "coiffure", "Ondulations & baby hair"),
  v("17", "maquillage", "Glam rosé"),
  v("12", "gele", "Gele doré & éventail"),
  v("09", "coiffure", "Carré cuivré"),
  v("15", "coiffure", "Chignon fleuri"),
  v("05", "gele", "Gele vert émeraude"),
  v("14", "maquillage", "Soirée turquoise"),
  v("10", "coiffure", "Volume bouclé"),
  v("21", "gele", "Gele rose poudré"),
  v("01", "coiffure", "Boucles cuivrées"),
  v("26", "gele", "Foulard blanc"),
  v("02", "coiffure", "Boucles bordeaux"),
  v("11", "coiffure", "Carré lissé"),
  v("18", "gele", "Gele imprimé"),
  v("06", "coiffure", "Longues ondulations"),
  v("19", "coiffure", "Carré blond cuivré"),
  v("22", "coiffure", "Courte bouclée"),
  v("24", "coiffure", "Longues boucles"),
];

/** Quelques réalisations fortes, pour les autres pages */
export const pick = (...ids: string[]) => ids.map((id) => REALISATIONS.find((r) => r.id === id)!).filter(Boolean);
