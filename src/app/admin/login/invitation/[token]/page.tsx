"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";
import "../../../admin.css";

type Info = { email: string; valid: boolean; has_account: boolean };

export default function Invitation({ params }: { params: Promise<{ token: string }> }) {
  const { token } = use(params);
  const router = useRouter();
  const [info, setInfo] = useState<Info | null | undefined>();
  const [err, setErr] = useState<string>();
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    supabaseBrowser()
      .rpc("invitation_info", { p_token: token })
      .then(({ data }) => setInfo((data as Info[] | null)?.[0] ?? null));
  }, [token]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!info) return;
    const fd = new FormData(e.currentTarget);
    const password = String(fd.get("password") ?? "");
    if (!info.has_account) {
      if (password.length < 8) return setErr("Au moins 8 caractères.");
      if (password !== String(fd.get("confirm"))) return setErr("Les deux mots de passe ne sont pas identiques.");
    }
    setBusy(true);
    setErr(undefined);
    const sb = supabaseBrowser();
    const { error } = await sb.rpc("accept_invitation", { p_token: token, p_password: info.has_account ? null : password });
    if (error) {
      setBusy(false);
      return setErr("Ce lien n'est plus valable. Demandez-en un nouveau.");
    }
    if (info.has_account) {
      setBusy(false);
      return setDone(true);
    }
    const { error: e2 } = await sb.auth.signInWithPassword({ email: info.email, password });
    if (e2) {
      setBusy(false);
      return setDone(true);
    }
    router.push("/admin");
    router.refresh();
  }

  return (
    <main className="ad-login">
      <form onSubmit={onSubmit}>
        <p className="serif ad-logo">
          Fairy <em>Beauty</em>
        </p>
        <h1>Bienvenue dans l&apos;espace salon</h1>
        {info === undefined && <p className="ad-hint">Vérification du lien…</p>}
        {(info === null || (info && !info.valid)) && (
          <p className="ad-err">Ce lien n&apos;est plus valable : il a déjà servi ou a expiré. Demandez-en un nouveau.</p>
        )}
        {info && info.valid && done && (
          <>
            <p className="ad-hint">C&apos;est fait : votre compte a maintenant accès à l&apos;espace salon.</p>
            <Link href="/admin/login" className="ad-btn" style={{ textAlign: "center" }}>Se connecter</Link>
          </>
        )}
        {info && info.valid && !done && (
          <>
            <p className="ad-hint">
              Votre identifiant : <b>{info.email}</b>
            </p>
            {info.has_account ? (
              <p className="ad-hint">Vous avez déjà un compte avec cette adresse : acceptez, puis connectez-vous avec votre mot de passe habituel.</p>
            ) : (
              <>
                <label>
                  <span>Choisissez un mot de passe</span>
                  <input name="password" type="password" required minLength={8} autoComplete="new-password" />
                </label>
                <label>
                  <span>Confirmez-le</span>
                  <input name="confirm" type="password" required minLength={8} autoComplete="new-password" />
                </label>
              </>
            )}
            {err && <p className="ad-err">{err}</p>}
            <button className="ad-btn" disabled={busy}>{busy ? "Un instant…" : info.has_account ? "Accepter l'invitation" : "Entrer dans l'espace salon"}</button>
          </>
        )}
      </form>
    </main>
  );
}
