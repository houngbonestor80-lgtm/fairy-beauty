"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import Link from "next/link";
import gsap from "gsap";
import { formatDuration, formatPrice, waLink, type Service } from "@/lib/salon";
import { addDays, localToDate, longDate, todaySalon } from "@/lib/time";
import { createBooking } from "./actions";

type Props = {
  services: Service[];
  categories: { key: string; label: string }[];
  closedDays: number[];
  initialSlug?: string;
  side?: React.ReactNode;
};

const DAYS_AHEAD = 21;
const dayLabel = (d: string) =>
  new Intl.DateTimeFormat("fr-FR", { weekday: "short", timeZone: "UTC" }).format(new Date(d + "T12:00:00Z")).replace(".", "");

export default function Booking({ services, categories, closedDays, initialSlug, side }: Props) {
  const initial = services.find((s) => s.slug === initialSlug);
  const [cat, setCat] = useState(initial?.category ?? categories[0]?.key);
  const [service, setService] = useState<Service | undefined>(initial);
  const [day, setDay] = useState<string>();
  const [time, setTime] = useState<string>();
  const [slots, setSlots] = useState<string[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();
  const [done, setDone] = useState<{ ref: string; demo?: boolean }>();
  const [pending, start] = useTransition();
  const root = useRef<HTMLDivElement>(null);

  const days = useMemo(() => {
    const t = todaySalon();
    return Array.from({ length: DAYS_AHEAD }, (_, i) => addDays(t, i));
  }, []);

  const step = !service ? 1 : !day ? 2 : !time ? 3 : 4;

  // charge les créneaux libres
  useEffect(() => {
    if (!service || !day) return;
    let alive = true;
    setLoading(true);
    setSlots(null);
    fetch(`/api/slots?day=${day}&service=${service.id}`)
      .then((r) => r.json())
      .then((j) => alive && setSlots(j.slots ?? []))
      .catch(() => alive && setSlots([]))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [service, day]);

  // petite entrée de chaque étape
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = root.current?.querySelector(`[data-step="${step}"]`);
    if (el) gsap.from(el.querySelectorAll("[data-in]"), { y: 18, opacity: 0, stagger: 0.03, duration: 0.6, ease: "power3.out" });
    const t = root.current?.querySelector(".ticket");
    if (t) gsap.fromTo(t, { rotate: -1.2 }, { rotate: 0, duration: 0.8, ease: "elastic.out(1, 0.5)" });
  }, [step, slots]);

  function submit(fd: FormData) {
    setError(undefined);
    start(async () => {
      const res = await createBooking({
        service: service!.id,
        day,
        time,
        name: fd.get("name"),
        phone: fd.get("phone"),
        note: fd.get("note") || undefined,
        website: fd.get("website") || undefined,
      });
      if (res.ok) setDone({ ref: res.ref, demo: res.demo });
      else {
        setError(res.error);
        if (res.error.includes("pris")) {
          setTime(undefined);
          setSlots(null);
          fetch(`/api/slots?day=${day}&service=${service!.id}`).then((r) => r.json()).then((j) => setSlots(j.slots ?? []));
        }
      }
    });
  }

  const when = day && time ? `${longDate(localToDate(day, time))} à ${time.replace(":", "h")}` : undefined;

  if (done && service && when) {
    const msg = `Bonjour Germyne ! Je viens de réserver sur le site.\n\nRéf. ${done.ref}\n${service.name}\n${when}`;
    return (
      <div className="rz-grid" ref={root}>
        <section className="rz-done">
          <p className="label gold">Demande envoyée</p>
          <h1 className="serif">
            C&apos;est noté, <em>à très vite.</em>
          </h1>
          <p>
            Germyne confirme votre rendez-vous par WhatsApp ou par téléphone. Pour aller plus vite, envoyez-lui le
            récapitulatif maintenant.
          </p>
          {done.demo && <p className="rz-demo">Mode démo : la base de données n&apos;est pas encore branchée, rien n&apos;a été enregistré.</p>}
          <div className="rz-actions">
            <a className="btn" href={waLink(msg)} target="_blank" rel="noreferrer">
              Envoyer sur WhatsApp <span className="arr">→</span>
            </a>
            <Link className="btn ghost" href="/">Retour au site</Link>
          </div>
        </section>
        <div className="rz-side">
          <Ticket service={service} when={when} refCode={done.ref} />
          {side}
        </div>
      </div>
    );
  }

  return (
    <div className="rz-grid" ref={root}>
      <section className="rz-steps">
        <h1 className="serif rz-title">
          Votre <em>rendez-vous</em>
        </h1>
        {error && <p className="err rz-err" role="alert">{error}</p>}

        {/* 1. Prestation */}
        <div className={`rz-step ${step === 1 ? "on" : ""}`} data-step="1">
          <button className="rz-step-h" onClick={() => { setService(undefined); setDay(undefined); setTime(undefined); }}>
            <span className="n">01</span> Prestation
            {service && <span className="v">{service.name}</span>}
          </button>
          {step === 1 && (
            <div className="rz-step-b">
              <div className="chips" role="tablist">
                {categories.map((c) => (
                  <button key={c.key} role="tab" aria-selected={cat === c.key} className={cat === c.key ? "on" : ""} onClick={() => setCat(c.key)}>
                    {c.label}
                  </button>
                ))}
              </div>
              <ul className="svc">
                {services.filter((s) => s.category === cat).map((s) => (
                  <li key={s.id} data-in>
                    <button onClick={() => setService(s)}>
                      <span className="t">
                        <b>{s.name}</b>
                        {s.description && <small>{s.description}</small>}
                      </span>
                      <span className="m">
                        {formatDuration(s.duration_min)}
                        <br />
                        <em>{formatPrice(s)}</em>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* 2. Jour */}
        <div className={`rz-step ${step === 2 ? "on" : ""} ${step < 2 ? "off" : ""}`} data-step="2">
          <button className="rz-step-h" disabled={step < 2} onClick={() => { setDay(undefined); setTime(undefined); }}>
            <span className="n">02</span> Jour
            {day && <span className="v">{longDate(localToDate(day, "12:00"))}</span>}
          </button>
          {step === 2 && (
            <div className="rz-step-b">
              <div className="days">
                {days.map((d) => {
                  const wd = new Date(d + "T00:00:00Z").getUTCDay();
                  const closed = closedDays.includes(wd);
                  return (
                    <button key={d} data-in disabled={closed} onClick={() => setDay(d)} aria-label={longDate(localToDate(d, "12:00"))}>
                      <small>{dayLabel(d)}</small>
                      <b className="serif">{Number(d.slice(8))}</b>
                      {closed && <small>fermé</small>}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* 3. Heure */}
        <div className={`rz-step ${step === 3 ? "on" : ""} ${step < 3 ? "off" : ""}`} data-step="3">
          <button className="rz-step-h" disabled={step < 3} onClick={() => setTime(undefined)}>
            <span className="n">03</span> Heure
            {time && <span className="v">{time.replace(":", "h")}</span>}
          </button>
          {step === 3 && (
            <div className="rz-step-b">
              {loading && <p className="muted">Je regarde l&apos;agenda…</p>}
              {slots && slots.length === 0 && (
                <p className="muted">Plus de créneau libre ce jour-là pour cette prestation. Essayez un autre jour.</p>
              )}
              {slots && slots.length > 0 && (
                <div className="slots">
                  {slots.map((s) => (
                    <button key={s} data-in onClick={() => { setTime(s); setError(undefined); }}>
                      {s.replace(":", "h")}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* 4. Coordonnées */}
        <div className={`rz-step ${step === 4 ? "on" : ""} ${step < 4 ? "off" : ""}`} data-step="4">
          <div className="rz-step-h">
            <span className="n">04</span> Vos coordonnées
          </div>
          {step === 4 && (
            <form className="rz-step-b form" action={submit}>
              <label data-in>
                <span>Nom et prénom</span>
                <input name="name" required minLength={2} maxLength={80} autoComplete="name" />
              </label>
              <label data-in>
                <span>Téléphone / WhatsApp</span>
                <input name="phone" required inputMode="tel" autoComplete="tel" placeholder="+229 …" />
              </label>
              <label data-in className="full">
                <span>Un détail à préciser ? (facultatif)</span>
                <textarea name="note" rows={3} maxLength={500} placeholder="Ex. : mariage samedi, je voudrais un essai." />
              </label>
              <input name="website" className="sr" tabIndex={-1} autoComplete="off" aria-hidden />
              <button className="btn wine full" disabled={pending} data-in>
                {pending ? "Envoi…" : "Envoyer ma demande"} <span className="arr">→</span>
              </button>
              <p className="muted full small">Paiement au salon. Germyne confirme votre créneau par WhatsApp.</p>
            </form>
          )}
        </div>
      </section>

      <div className="rz-side">
        <Ticket service={service} when={when ?? (day ? longDate(localToDate(day, "12:00")) : undefined)} />
        {side}
      </div>
    </div>
  );
}

function Ticket({ service, when, refCode }: { service?: Service; when?: string; refCode?: string }) {
  return (
    <aside className="ticket" aria-live="polite">
      <div className="ticket-top">
        <span className="serif">Fairy <em>Beauty</em></span>
        <span className="label">{refCode ? `Réf. ${refCode}` : "Récapitulatif"}</span>
      </div>
      <dl>
        <div>
          <dt className="label">Prestation</dt>
          <dd className="serif">{service?.name ?? "—"}</dd>
        </div>
        <div>
          <dt className="label">Quand</dt>
          <dd className="serif">{when ?? "—"}</dd>
        </div>
        <div className="row">
          <div>
            <dt className="label">Durée</dt>
            <dd>{service ? formatDuration(service.duration_min) : "—"}</dd>
          </div>
          <div>
            <dt className="label">Tarif</dt>
            <dd>{service ? formatPrice(service) : "—"}</dd>
          </div>
        </div>
      </dl>
      <div className="ticket-foot">
        <span>Hevié · Allansankomey</span>
        <span>Paiement au salon</span>
      </div>
    </aside>
  );
}
