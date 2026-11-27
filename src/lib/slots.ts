import { fromMinutes, localToDate, toMinutes } from "./time";

export type Hours = { weekday: number; is_open: boolean; open_time: string; close_time: string };
export type Range = { starts_at: string; ends_at: string };

export const STEP_MIN = 30; // un créneau toutes les 30 min
export const MIN_NOTICE_MIN = 60; // réserver au moins 1 h à l'avance

/** Créneaux libres d'une journée (heures locales "HH:MM"). Fonction pure, testable. */
export function freeSlots(params: {
  day: string;
  weekday: number;
  hours: Hours | undefined;
  durationMin: number;
  busy: Range[];
  now?: Date;
}): string[] {
  const { day, hours, durationMin, busy } = params;
  const now = params.now ?? new Date();
  if (!hours || !hours.is_open) return [];

  const open = toMinutes(hours.open_time.slice(0, 5));
  const close = toMinutes(hours.close_time.slice(0, 5));
  const earliest = now.getTime() + MIN_NOTICE_MIN * 60_000;
  const busyMs = busy.map((b) => [new Date(b.starts_at).getTime(), new Date(b.ends_at).getTime()]);

  const out: string[] = [];
  for (let m = open; m + durationMin <= close; m += STEP_MIN) {
    const start = localToDate(day, fromMinutes(m)).getTime();
    const end = start + durationMin * 60_000;
    if (start < earliest) continue;
    if (busyMs.some(([s, e]) => s < end && e > start)) continue;
    out.push(fromMinutes(m));
  }
  return out;
}
