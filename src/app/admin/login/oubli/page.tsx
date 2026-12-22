"use client";

import { useState } from "react";
import Link from "next/link";
import { supabaseBrowser } from "@/lib/supabase/client";
import "../../admin.css";

export default function MotDePasseOublie() {
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState<string>();
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email"));
    setBusy(true);
    setErr(undefined);
    const { error } = await supabaseBrowser().auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/admin/login/nouveau`,
    });
    setBusy(false);
    if (error) setErr("L'envoi n'a pas marché. Réessayez dans quelques minutes.");
    else setSent(true);
  }

  return (
    <main className="ad-login">
      <form onSubmit={onSubmit}>
        <p className="serif ad-logo">
          Fairy <em>Beauty</em>
        </p>
        <h1>Mot de passe oublié</h1>
        {sent ? (
          <p className="ad-hint">
            Si cette adresse a un compte, un e-mail vient de partir. Ouvrez le lien qu&apos;il contient
            sur cet appareil, dans ce navigateur, pour choisir un nouveau mot de passe.
          </p>
        ) : (
          <>
            <p className="ad-hint">Entrez votre e-mail : vous recevrez un lien pour choisir un nouveau mot de passe.</p>
            <label>
              <span>E-mail</span>
              <input name="email" type="email" required autoComplete="email" />
            </label>
            {err && <p className="ad-err">{err}</p>}
            <button className="ad-btn" disabled={busy}>{busy ? "Envoi…" : "Recevoir le lien"}</button>
          </>
        )}
        <Link href="/admin/login" className="ad-link">Retour à la connexion</Link>
      </form>
    </main>
  );
}
