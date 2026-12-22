"use client";

import { useEffect, useState } from "react";

export default function CopyLink({ token, email }: { token: string; email: string }) {
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);
  useEffect(() => setUrl(`${window.location.origin}/admin/login/invitation/${token}`), [token]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* le lien reste sélectionnable à la main */
    }
  }

  const msg = encodeURIComponent(
    `Bonjour, voici ton accès à l'espace salon de Fairy Beauty. Ouvre ce lien pour choisir ton mot de passe (valable 7 jours, une seule fois) :\n${url}\nTon identifiant : ${email}`,
  );

  return (
    <div className="ad-copy">
      <input readOnly value={url} onFocus={(e) => e.currentTarget.select()} aria-label={`Lien d'invitation pour ${email}`} />
      <button type="button" className="ad-chip ok" onClick={copy}>{copied ? "Copié ✓" : "Copier le lien"}</button>
      <a className="ad-chip" href={`https://wa.me/?text=${msg}`} target="_blank" rel="noreferrer">Envoyer par WhatsApp</a>
    </div>
  );
}
