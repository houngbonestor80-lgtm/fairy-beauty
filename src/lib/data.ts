import "server-only";
import { FALLBACK_SERVICES, type Service } from "./salon";
import { hasSupabase, supabaseServer } from "./supabase/server";
import type { Hours } from "./slots";
import { addDays, localToDate, todaySalon } from "./time";

export const DEMO = !hasSupabase;

const DEFAULT_HOURS: Hours[] = [0, 1, 2, 3, 4, 5, 6].map((weekday) => ({
  weekday,
  is_open: true,
  open_time: "08:00",
  close_time: "20:00",
}));

export async function getServices(opts: { all?: boolean } = {}): Promise<Service[]> {
  if (DEMO) return FALLBACK_SERVICES;
  const sb = await supabaseServer();
  let q = sb.from("services").select("*").order("sort");
  if (!opts.all) q = q.eq("is_active", true);
  const { data, error } = await q;
  if (error) throw error;
  return data as Service[];
}

export async function getHours(): Promise<Hours[]> {
  if (DEMO) return DEFAULT_HOURS;
  const sb = await supabaseServer();
  const { data, error } = await sb.from("opening_hours").select("*").order("weekday");
  if (error) throw error;
  return data as Hours[];
}

export type Booking = {
  id: string;
  ref: string;
  service_id: string;
  starts_at: string;
  ends_at: string;
  client_name: string;
  client_phone: string;
  note: string | null;
  status: "pending" | "confirmed" | "done" | "cancelled" | "no_show";
  price_fcfa: number | null;
  created_at: string;
  services?: { name: string; category: string } | null;
};

export type Closure = { id: string; starts_at: string; ends_at: string; reason: string | null };

// ---- Données de démonstration (avant branchement de Supabase) ----
function demoBookings(): Booking[] {
  const t = todaySalon();
  const mk = (i: number, d: number, time: string, slug: string, name: string, status: Booking["status"]): Booking => {
    const s = FALLBACK_SERVICES.find((x) => x.slug === slug)!;
    const start = localToDate(addDays(t, d), time);
    return {
      id: `demo-${i}`,
      ref: `DEMO${i}`,
      service_id: s.id,
      starts_at: start.toISOString(),
      ends_at: new Date(start.getTime() + s.duration_min * 60000).toISOString(),
      client_name: name,
      client_phone: "+22900000000",
      note: i === 1 ? "Mariage samedi, je voudrais un essai." : null,
      status,
      price_fcfa: null,
      created_at: new Date().toISOString(),
      services: { name: s.name, category: s.category },
    };
  };
  return [
    mk(1, 0, "09:00", "maquillage-mariage", "Cliente A (démo)", "confirmed"),
    mk(2, 0, "14:30", "manucure", "Cliente B (démo)", "pending"),
    mk(3, 1, "10:00", "nail-art", "Cliente C (démo)", "pending"),
    mk(4, 2, "16:00", "gele-mariage", "Cliente D (démo)", "confirmed"),
    mk(5, -1, "11:00", "pedicure", "Cliente E (démo)", "done"),
  ];
}

export async function getBookings(fromDay: string, toDay: string): Promise<Booking[]> {
  if (DEMO) return demoBookings().filter((b) => b.starts_at >= localToDate(fromDay, "00:00").toISOString() && b.starts_at < localToDate(toDay, "00:00").toISOString());
  const sb = await supabaseServer();
  const { data, error } = await sb
    .from("bookings")
    .select("*, services(name, category)")
    .gte("starts_at", localToDate(fromDay, "00:00").toISOString())
    .lt("starts_at", localToDate(toDay, "00:00").toISOString())
    .order("starts_at");
  if (error) throw error;
  return data as Booking[];
}

export async function getPending(): Promise<Booking[]> {
  if (DEMO) return demoBookings().filter((b) => b.status === "pending");
  const sb = await supabaseServer();
  const { data, error } = await sb
    .from("bookings")
    .select("*, services(name, category)")
    .eq("status", "pending")
    .gte("starts_at", new Date().toISOString())
    .order("starts_at");
  if (error) throw error;
  return data as Booking[];
}

export async function getClosures(): Promise<Closure[]> {
  if (DEMO) return [];
  const sb = await supabaseServer();
  const { data, error } = await sb.from("closures").select("*").gte("ends_at", new Date().toISOString()).order("starts_at");
  if (error) throw error;
  return data as Closure[];
}
