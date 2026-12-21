"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";
import "../admin.css";

export default function Login() {
  const router = useRouter();
  const [err, setErr] = useState<string>();
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setBusy(true);
    setErr(undefined);
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
      router.push("/admin");
      return;
    }
    const { error } = await supabaseBrowser().auth.signInWithPassword({
      email: String(fd.get("email")),
      password: String(fd.get("password")),
    });
    setBusy(false);
    if (error) setErr("E-mail ou mot de passe incorrect.");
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
        <h1>Espace salon</h1>
        <label>
          <span>E-mail</span>
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <label>
          <span>Mot de passe</span>
          <input name="password" type="password" required autoComplete="current-password" />
        </label>
        {err && <p className="ad-err">{err}</p>}
        <button className="ad-btn" disabled={busy}>{busy ? "Connexion…" : "Se connecter"}</button>
        <Link href="/admin/login/oubli" className="ad-link">Mot de passe oublié ?</Link>
      </form>
    </main>
  );
}
