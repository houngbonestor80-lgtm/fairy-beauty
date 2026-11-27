// Le Bénin est en UTC+1 toute l'année (pas d'heure d'été) : on travaille avec un décalage fixe.
export const OFFSET = "+01:00";

/** "2026-11-29" + "10:30" -> Date (instant réel) */
export const localToDate = (day: string, hhmm: string) => new Date(`${day}T${hhmm}:00${OFFSET}`);

/** Date -> parties locales du salon */
export function salonParts(d: Date) {
  const s = new Date(d.getTime() + 60 * 60 * 1000).toISOString(); // décale en UTC+1
  return { day: s.slice(0, 10), time: s.slice(11, 16), weekday: new Date(s.slice(0, 10) + "T00:00:00Z").getUTCDay() };
}

export const todaySalon = () => salonParts(new Date()).day;

export function addDays(day: string, n: number) {
  const d = new Date(day + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

const fmt = (opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("fr-FR", { timeZone: "Africa/Porto-Novo", ...opts });

export const longDate = (d: Date) => fmt({ weekday: "long", day: "numeric", month: "long" }).format(d);
export const shortDay = (d: Date) => fmt({ weekday: "short", day: "numeric", month: "short" }).format(d);
export const hhmm = (d: Date) => fmt({ hour: "2-digit", minute: "2-digit" }).format(d);

export const toMinutes = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};
export const fromMinutes = (n: number) => `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;
