"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";
import "../../admin.css";

export default function NouveauMotDePasse() {
  const router = useRouter();
  const [ready, setReady] = useState<boolean | null>(null);
  const [err, setErr] = useState<string>();
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const sb = supabaseBrowser();
    let done = false;
    const ok = () => {
      done = true;
      setReady(true);
    };
    const { data } = sb.auth.onAuthStateChange((event, session) => {
      if (session && (event === "PASSWORD_RECOVERY" || event === "SIGNED_IN" || event === "INITIAL_SESSION")) ok();
    });
    sb.auth.getSession().then(({ data: { session } }) => session && ok());
    const t = setTimeout(() => !done && setReady(false), 4000);
    return () => {
      clearTimeout(t);
      data.subscription.unsubscribe();
    };
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const password = String(fd.get("password"));
    if (password.length < 8) return setErr("Au moins 8 caractères.");
    if (password !== String(fd.get("confirm"))) return setErr("Les deux mots de passe ne sont pas identiques.");
    setBusy(true);
    setErr(undefined);
    const { error } = await supabaseBrowser().auth.updateUser({ password });
    setBusy(false);
    if (error) setErr("Le changement n'a pas marché. Redemandez un lien.");
    else {
      router.push("/admin");
      router.refresh();
    }
  }

  return (
    <main className="ad-login">
      <form onSubmit={onSubmit}>
        <p className="serif ad-logo">
          Fairy <em>Beauty</em>
        </p>
        <h1>Nouveau mot de passe</h1>
        {ready === null && <p className="ad-note">Vérification du lien…</p>}
        {ready === false && (
          <>
            <p className="ad-err">Ce lien n&apos;est plus valable ou a été ouvert dans un autre navigateur.</p>
            <Link href="/admin/login/oubli" className="ad-link">Demander un nouveau lien</Link>
          </>
        )}
        {ready && (
          <>
            <label>
              <span>Nouveau mot de passe</span>
              <input name="password" type="password" required minLength={8} autoComplete="new-password" />
            </label>
            <label>
              <span>Confirmer</span>
              <input name="confirm" type="password" required minLength={8} autoComplete="new-password" />
            </label>
            {err && <p className="ad-err">{err}</p>}
            <button className="ad-btn" disabled={busy}>{busy ? "Enregistrement…" : "Enregistrer"}</button>
          </>
        )}
      </form>
    </main>
  );
}
