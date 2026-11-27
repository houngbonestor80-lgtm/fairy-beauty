import { NextResponse } from "next/server";
import { DEMO, getHours, getServices } from "@/lib/data";
import { freeSlots, type Range } from "@/lib/slots";
import { supabaseServer } from "@/lib/supabase/server";
import { addDays, localToDate } from "@/lib/time";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const day = url.searchParams.get("day") ?? "";
  const service = url.searchParams.get("service") ?? "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return NextResponse.json({ error: "jour invalide" }, { status: 400 });

  const [services, hours] = await Promise.all([getServices(), getHours()]);
  const s = services.find((x) => x.id === service);
  if (!s || !s.bookable) return NextResponse.json({ error: "prestation inconnue" }, { status: 400 });

  let busy: Range[] = [];
  if (!DEMO) {
    const sb = await supabaseServer();
    const { data, error } = await sb.rpc("busy_ranges", {
      day_start: localToDate(day, "00:00").toISOString(),
      day_end: localToDate(addDays(day, 1), "00:00").toISOString(),
    });
    if (error) return NextResponse.json({ error: "indisponible" }, { status: 500 });
    busy = data as Range[];
  }

  const weekday = new Date(day + "T00:00:00Z").getUTCDay();
  const slots = freeSlots({ day, weekday, hours: hours.find((h) => h.weekday === weekday), durationMin: s.duration_min, busy });
  return NextResponse.json({ slots }, { headers: { "Cache-Control": "no-store" } });
}
