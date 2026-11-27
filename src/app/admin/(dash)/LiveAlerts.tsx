"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";

type Toast = { id: string; text: string };

/** Alerte en direct : une notification dès qu'une cliente réserve sur le site. */
export default function LiveAlerts() {
  const router = useRouter();
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    const sb = supabaseBrowser();
    const ch = sb
      .channel("bookings-live")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "bookings" }, (p) => {
        const b = p.new as { id: string; client_name: string; starts_at: string; status: string };
        const when = new Intl.DateTimeFormat("fr-FR", { timeZone: "Africa/Porto-Novo", weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }).format(new Date(b.starts_at));
        const t = { id: b.id, text: `${b.client_name} · ${when}` };
        setToasts((x) => [...x, t]);
        try {
          const ctx = new AudioContext();
          const o = ctx.createOscillator(); const g = ctx.createGain();
          o.frequency.value = 880; g.gain.setValueAtTime(0.08, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.6);
          o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.6);
        } catch { /* son facultatif */ }
        router.refresh();
        setTimeout(() => setToasts((x) => x.filter((y) => y.id !== t.id)), 9000);
      })
      .subscribe();
    return () => { sb.removeChannel(ch); };
  }, [router]);

  return (
    <div className="ad-toasts" aria-live="polite">
      {toasts.map((t) => (
        <a key={t.id} className="ad-toast" href="/admin">
          <b>✦ Nouvelle demande</b>
          <span>{t.text}</span>
        </a>
      ))}
    </div>
  );
}
