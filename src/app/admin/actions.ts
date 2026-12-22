"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { DEMO } from "@/lib/data";
import { supabaseServer } from "@/lib/supabase/server";
import { localToDate } from "@/lib/time";

const STATUSES = ["pending", "confirmed", "done", "cancelled", "no_show"] as const;

async function sb() {
  if (DEMO) throw new Error("Mode démo : branchez Supabase pour modifier les données.");
  return supabaseServer();
}

export async function setStatus(fd: FormData) {
  const id = String(fd.get("id"));
  const status = String(fd.get("status"));
  if (!STATUSES.includes(status as (typeof STATUSES)[number])) return;
  if (DEMO) return;
  const db = await sb();
  await db.from("bookings").update({ status }).eq("id", id);
  revalidatePath("/admin", "layout");
}

export async function updateService(fd: FormData) {
  if (DEMO) return;
  const db = await sb();
  const price = String(fd.get("price") ?? "").replace(/\s/g, "");
  await db
    .from("services")
    .update({
      name: String(fd.get("name")).trim(),
      description: String(fd.get("description") ?? "").trim() || null,
      duration_min: Math.max(10, Math.min(600, Number(fd.get("duration")) || 30)),
      price_fcfa: price === "" ? null : Math.max(0, Number(price) || 0),
      price_from: fd.get("price_from") === "on",
      bookable: fd.get("bookable") === "on",
      is_active: fd.get("is_active") === "on",
    })
    .eq("id", String(fd.get("id")));
  revalidatePath("/", "layout");
}

export async function addService(fd: FormData) {
  if (DEMO) return;
  const db = await sb();
  const name = String(fd.get("name")).trim();
  if (name.length < 2) return;
  const slug =
    name.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") +
    "-" + Math.random().toString(36).slice(2, 6);
  await db.from("services").insert({
    slug,
    name,
    category: String(fd.get("category")),
    duration_min: Math.max(10, Number(fd.get("duration")) || 60),
    sort: 999,
  });
  revalidatePath("/", "layout");
}

export async function saveHours(fd: FormData) {
  if (DEMO) return;
  const db = await sb();
  const rows = [0, 1, 2, 3, 4, 5, 6].map((d) => ({
    weekday: d,
    is_open: fd.get(`open-${d}`) === "on",
    open_time: String(fd.get(`from-${d}`) || "08:00"),
    close_time: String(fd.get(`to-${d}`) || "20:00"),
  }));
  await db.from("opening_hours").upsert(rows);
  revalidatePath("/", "layout");
}

export async function addClosure(fd: FormData) {
  if (DEMO) return;
  const db = await sb();
  const from = String(fd.get("from"));
  const to = String(fd.get("to")) || from;
  const allDay = fd.get("allday") === "on";
  const starts = localToDate(from, allDay ? "00:00" : String(fd.get("fromTime") || "00:00"));
  const ends = allDay ? new Date(localToDate(to, "00:00").getTime() + 86400000) : localToDate(to, String(fd.get("toTime") || "23:59"));
  if (!(ends > starts)) return;
  await db.from("closures").insert({ starts_at: starts.toISOString(), ends_at: ends.toISOString(), reason: String(fd.get("reason") || "") || null });
  revalidatePath("/admin", "layout");
}

export async function deleteClosure(fd: FormData) {
  if (DEMO) return;
  const db = await sb();
  await db.from("closures").delete().eq("id", String(fd.get("id")));
  revalidatePath("/admin", "layout");
}

export async function signOut() {
  if (!DEMO) {
    const db = await supabaseServer();
    await db.auth.signOut();
  }
  redirect("/admin/login");
}

// ---------- Rendez-vous saisi par le salon (appel, WhatsApp, passage) ----------
export type NewBookingState = { ok?: boolean; error?: string; ref?: string };

export async function createBookingAdmin(_: NewBookingState, fd: FormData): Promise<NewBookingState> {
  if (DEMO) return { error: "Mode démo : branchez Supabase pour enregistrer." };
  const service = String(fd.get("service") ?? "");
  const day = String(fd.get("day") ?? "");
  const time = String(fd.get("time") ?? "");
  const name = String(fd.get("name") ?? "").trim();
  const phone = String(fd.get("phone") ?? "").replace(/[\s.-]/g, "");
  const note = String(fd.get("note") ?? "").trim() || null;
  const status = fd.get("status") === "pending" ? "pending" : "confirmed";
  if (!service || !/^\d{4}-\d{2}-\d{2}$/.test(day) || !/^\d{2}:\d{2}$/.test(time)) return { error: "Choisissez la prestation, le jour et l'heure." };
  if (name.length < 2) return { error: "Indiquez le nom de la cliente." };
  if (!/^\+?\d{8,14}$/.test(phone)) return { error: "Numéro invalide (8 chiffres minimum)." };

  const db = await sb();
  const { data: s } = await db.from("services").select("duration_min, price_fcfa").eq("id", service).single();
  if (!s) return { error: "Prestation introuvable." };
  const start = localToDate(day, time);
  const end = new Date(start.getTime() + s.duration_min * 60000);
  const { data, error } = await db
    .from("bookings")
    .insert({ service_id: service, starts_at: start.toISOString(), ends_at: end.toISOString(), client_name: name, client_phone: phone, note, status, price_fcfa: s.price_fcfa })
    .select("ref")
    .single();
  if (error) {
    if (error.code === "23P01") return { error: "Ce créneau chevauche un rendez-vous déjà pris. Choisissez une autre heure." };
    return { error: "Enregistrement impossible : " + error.message };
  }
  revalidatePath("/admin", "layout");
  return { ok: true, ref: data.ref };
}

export async function createInvitation(fd: FormData) {
  if (DEMO) return;
  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
  const db = await sb();
  await db.from("invitations").insert({ email });
  revalidatePath("/admin/acces");
}

export async function deleteInvitation(fd: FormData) {
  if (DEMO) return;
  const db = await sb();
  await db.from("invitations").delete().eq("token", String(fd.get("token")));
  revalidatePath("/admin/acces");
}

export async function revokeAccess(fd: FormData) {
  if (DEMO) return;
  const db = await sb();
  await db.rpc("revoke_admin", { p_user: String(fd.get("user")) });
  revalidatePath("/admin/acces");
}

export async function deleteBooking(fd: FormData) {
  if (DEMO) return;
  const db = await sb();
  await db.from("bookings").delete().eq("id", String(fd.get("id")));
  revalidatePath("/admin", "layout");
}
