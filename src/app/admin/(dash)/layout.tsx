import Link from "next/link";
import { DEMO } from "@/lib/data";
import { supabaseServer } from "@/lib/supabase/server";
import { signOut } from "../actions";
import LiveAlerts from "./LiveAlerts";
import Nav from "./Nav";
import "../admin.css";

export const dynamic = "force-dynamic";

export default async function DashLayout({ children }: { children: React.ReactNode }) {
  let email = "démo";
  if (!DEMO) {
    const sb = await supabaseServer();
    const { data: { user } } = await sb.auth.getUser();
    const { data: isAdmin } = await sb.rpc("is_admin");
    if (!user || !isAdmin) {
      return (
        <main className="ad-login">
          <div>
            <h1>Accès réservé</h1>
            <p>Ce compte n&apos;est pas autorisé à gérer le salon.</p>
            <form action={signOut}><button className="ad-btn">Se déconnecter</button></form>
          </div>
        </main>
      );
    }
    email = user.email ?? "";
  }

  return (
    <div className="ad">
      <aside className="ad-side">
        <Link href="/admin" className="serif ad-logo">Fairy <em>Beauty</em></Link>
        <Nav />
        <div className="ad-me">
          <span>{email}</span>
          <form action={signOut}><button>Déconnexion</button></form>
          <Link href="/" target="_blank">Voir le site ↗</Link>
        </div>
      </aside>
      <div className="ad-main">
        {DEMO && (
          <p className="ad-demo">
            Mode démo : données fictives, les modifications ne sont pas enregistrées tant que Supabase n&apos;est pas branché.
          </p>
        )}
        {children}
      </div>
      {!DEMO && <LiveAlerts />}
    </div>
  );
}
