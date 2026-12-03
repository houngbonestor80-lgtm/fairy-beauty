import type { Metadata } from "next";

/** Métadonnées de partage (WhatsApp, Facebook, Google…) avec l'image de la page, en 1200 × 630. */
export function share(key: string, title: string, description: string): Metadata {
  const image = { url: `/og/${key}.jpg`, width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    openGraph: { title, description, images: [image], type: "website", locale: "fr_FR", siteName: "Fairy Beauty" },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
