// Réalisations de Germyne (vidéos et photos envoyées par le salon)

export type RealCat = "perruque" | "gele" | "maquillage";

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
  perruque: "Perruques",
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
  v("16", "perruque", "Chignon de mariée"),
  v("03", "gele", "Gele fuchsia & éventail"),
  v("20", "maquillage", "Regard corail"),
  v("07", "perruque", "Carré bouclé bordeaux"),
  { id: "p01", cat: "gele", title: "Gele violet & or", kind: "photo", poster: "/realisations/p01.jpg" },
  v("27", "gele", "Cortège en gele assortis"),
  v("32", "perruque", "Longues boucles & dentelle turquoise"),
  v("30", "perruque", "Ondulations miel"),
  v("04", "gele", "Gele noir et blanc"),
  v("08", "perruque", "Ondulations & baby hair"),
  v("33", "perruque", "Ondulations dorées, tenue lilas"),
  v("17", "maquillage", "Glam rosé"),
  v("12", "gele", "Gele doré & éventail"),
  { id: "p02", cat: "perruque", title: "Ondulations miel & regard doré", kind: "photo", poster: "/realisations/p02.jpg" },
  v("28", "perruque", "Longues boucles crantées"),
  v("09", "perruque", "Carré cuivré"),
  v("15", "perruque", "Chignon fleuri"),
  v("05", "gele", "Gele vert émeraude"),
  v("14", "maquillage", "Soirée turquoise"),
  v("35", "perruque", "Boucles cuivrées, dentelle verte"),
  v("10", "perruque", "Volume bouclé"),
  v("21", "gele", "Gele rose poudré"),
  v("31", "perruque", "Boucles & mèche crantée"),
  v("01", "perruque", "Boucles cuivrées"),
  v("26", "gele", "Foulard blanc"),
  v("02", "perruque", "Boucles bordeaux"),
  v("11", "perruque", "Carré lissé"),
  v("36", "perruque", "Boucles longues, robe turquoise"),
  v("18", "gele", "Gele imprimé"),
  v("06", "perruque", "Longues ondulations"),
  v("19", "perruque", "Carré blond cuivré"),
  v("34", "perruque", "Soirée lilas"),
  v("22", "perruque", "Courte bouclée"),
  v("24", "perruque", "Longues boucles"),
  v("29", "perruque", "Boucles en mouvement"),
];

/** Quelques réalisations fortes, pour les autres pages */
export const pick = (...ids: string[]) => ids.map((id) => REALISATIONS.find((r) => r.id === id)!).filter(Boolean);
