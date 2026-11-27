"use server";

import { z } from "zod";
import { DEMO } from "@/lib/data";
import { supabaseServer } from "@/lib/supabase/server";
import { localToDate } from "@/lib/time";

const schema = z.object({
  service: z.string().min(1),
  day: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().regex(/^\d{2}:\d{2}$/),
  name: z.string().trim().min(2, "Votre nom, s'il vous plaît").max(80),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s.-]/g, ""))
    .refine((v) => /^\+?\d{8,14}$/.test(v), "Numéro invalide (8 chiffres minimum)"),
  note: z.string().max(500).optional(),
  website: z.string().max(0).optional(), // pot de miel anti-robot
});

const MESSAGES: Record<string, string> = {
  CRENEAU_PRIS: "Ce créneau vient d'être pris. Choisissez-en un autre.",
  CRENEAU_PASSE: "Ce créneau est trop proche. Choisissez une heure plus tard.",
  CRENEAU_TROP_LOIN: "On ne prend pas de rendez-vous à plus de 60 jours.",
  HORS_HORAIRES: "Ce créneau dépasse les horaires du salon.",
  SALON_FERME: "Le salon est fermé à ce moment-là.",
  TROP_DE_DEMANDES: "Vous avez déjà 3 demandes en attente. Germyne vous rappelle vite.",
  PRESTATION_INDISPONIBLE: "Cette prestation ne se réserve pas en ligne.",
};

export type BookingResult = { ok: true; ref: string; demo?: boolean } | { ok: false; error: string };

export async function createBooking(input: unknown): Promise<BookingResult> {
  const parsed = schema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Formulaire incomplet" };
  const v = parsed.data;
  if (v.website) return { ok: true, ref: "OK" };

  if (DEMO) return { ok: true, ref: "DEMO01", demo: true };

  const sb = await supabaseServer();
  const { data, error } = await sb.rpc("create_booking", {
    p_service: v.service,
    p_starts_at: localToDate(v.day, v.time).toISOString(),
    p_name: v.name,
    p_phone: v.phone,
    p_note: v.note ?? null,
  });
  if (error) {
    const code = Object.keys(MESSAGES).find((k) => error.message.includes(k));
    return { ok: false, error: code ? MESSAGES[code] : "Réservation impossible pour le moment. Écrivez-nous sur WhatsApp." };
  }
  return { ok: true, ref: (data as { ref: string }[])[0].ref };
}
