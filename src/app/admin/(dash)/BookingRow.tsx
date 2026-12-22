import { type Booking } from "@/lib/data";
import { hhmm, longDate } from "@/lib/time";
import { setStatus } from "../actions";
import DeleteBooking from "./DeleteBooking";

export const STATUS_LABEL: Record<Booking["status"], string> = {
  pending: "À confirmer",
  confirmed: "Confirmé",
  done: "Venue",
  cancelled: "Annulé",
  no_show: "Absente",
};

function Btn({ id, status, children, kind }: { id: string; status: Booking["status"]; children: React.ReactNode; kind?: string }) {
  return (
    <form action={setStatus}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="status" value={status} />
      <button className={`ad-chip ${kind ?? ""}`}>{children}</button>
    </form>
  );
}

export default function BookingRow({ b, showDate }: { b: Booking; showDate?: boolean }) {
  const start = new Date(b.starts_at);
  const phone = b.client_phone.replace(/^\+/, "");
  const when = `${longDate(start)} à ${hhmm(start).replace(":", "h")}`;
  const confirmMsg = `Bonjour ${b.client_name}, c'est Germyne de Fairy Beauty. Votre rendez-vous « ${b.services?.name} » du ${when} est confirmé. À bientôt !`;
  return (
    <li className={`ad-bk st-${b.status}`}>
      <div className="ad-bk-time">
        <b>{hhmm(start)}</b>
        {showDate && <small>{longDate(start)}</small>}
      </div>
      <div className="ad-bk-main">
        <b>{b.client_name}</b>
        <span>{b.services?.name ?? "—"}</span>
        {b.note && <em>« {b.note} »</em>}
        <a href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer">{b.client_phone}</a>
      </div>
      <div className="ad-bk-act">
        <span className={`ad-st st-${b.status}`}>{STATUS_LABEL[b.status]}</span>
        {b.status === "pending" && (
          <>
            <Btn id={b.id} status="confirmed" kind="ok">Confirmer</Btn>
            <a className="ad-chip" href={`https://wa.me/${phone}?text=${encodeURIComponent(confirmMsg)}`} target="_blank" rel="noreferrer">
              Prévenir sur WhatsApp
            </a>
            <Btn id={b.id} status="cancelled" kind="no">Refuser</Btn>
          </>
        )}
        {b.status === "confirmed" && (
          <>
            <Btn id={b.id} status="done" kind="ok">Venue</Btn>
            <Btn id={b.id} status="no_show">Absente</Btn>
            <Btn id={b.id} status="cancelled" kind="no">Annuler</Btn>
          </>
        )}
        <DeleteBooking id={b.id} name={b.client_name} when={when} />
      </div>
    </li>
  );
}
