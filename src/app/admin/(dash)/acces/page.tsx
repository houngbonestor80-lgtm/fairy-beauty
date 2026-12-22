import { DEMO } from "@/lib/data";
import { supabaseServer } from "@/lib/supabase/server";
import { longDate } from "@/lib/time";
import { createInvitation, deleteInvitation, revokeAccess } from "../../actions";
import CopyLink from "./CopyLink";

type Admin = { user_id: string; email: string; since: string; last_sign_in_at: string | null };
type Invite = { token: string; email: string; created_at: string; expires_at: string; used_at: string | null };

export default async function Acces() {
  let admins: Admin[] = [];
  let invites: Invite[] = [];
  let me = "";
  if (!DEMO) {
    const db = await supabaseServer();
    const [{ data: { user } }, a, i] = await Promise.all([
      db.auth.getUser(),
      db.rpc("list_admins"),
      db.from("invitations").select("*").is("used_at", null).order("created_at", { ascending: false }),
    ]);
    me = user?.id ?? "";
    admins = (a.data as Admin[]) ?? [];
    invites = (i.data as Invite[]) ?? [];
  }
  const now = new Date().toISOString();

  return (
    <>
      <header className="ad-head">
        <p className="ad-kicker">Accès</p>
        <h1 className="serif">Qui gère <em>le salon ?</em></h1>
        <p className="ad-sub">Invitez une personne : elle reçoit un lien, choisit son mot de passe et entre dans l&apos;espace salon.</p>
      </header>

      <section className="ad-card">
        <h2>Inviter quelqu&apos;un</h2>
        <form action={createInvitation} className="ad-inline">
          <input type="email" name="email" required placeholder="Son adresse e-mail" aria-label="Adresse e-mail de la personne invitée" />
          <button className="ad-btn">Créer le lien</button>
        </form>
        <p className="ad-sub">Le lien marche une seule fois et pendant 7 jours. L&apos;e-mail sert d&apos;identifiant pour se connecter.</p>
      </section>

      {invites.length > 0 && (
        <section className="ad-card">
          <h2>Liens en attente</h2>
          <ul className="ad-people">
            {invites.map((v) => {
              const expired = v.expires_at < now;
              return (
                <li key={v.token}>
                  <div style={{ flex: "1 1 100%" }}>
                    <b>{v.email}</b>
                    <small>{expired ? "Lien expiré" : `Valable jusqu'au ${longDate(new Date(v.expires_at))}`}</small>
                  </div>
                  {!expired && <div style={{ flex: "1 1 100%" }}><CopyLink token={v.token} email={v.email} /></div>}
                  <form action={deleteInvitation}>
                    <input type="hidden" name="token" value={v.token} />
                    <button className="ad-chip no">{expired ? "Effacer" : "Annuler le lien"}</button>
                  </form>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className="ad-card">
        <h2>Personnes qui ont accès</h2>
        {admins.length === 0 ? (
          <p className="ad-empty">Aucune pour l&apos;instant.</p>
        ) : (
          <ul className="ad-people">
            {admins.map((p) => (
              <li key={p.user_id}>
                <div>
                  <b>{p.email}{p.user_id === me ? " (vous)" : ""}</b>
                  <small>
                    Accès depuis le {longDate(new Date(p.since))}
                    {p.last_sign_in_at ? ` · dernière connexion le ${longDate(new Date(p.last_sign_in_at))}` : " · jamais connectée"}
                  </small>
                </div>
                {p.user_id !== me && (
                  <form action={revokeAccess}>
                    <input type="hidden" name="user" value={p.user_id} />
                    <button className="ad-chip no">Retirer l&apos;accès</button>
                  </form>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
