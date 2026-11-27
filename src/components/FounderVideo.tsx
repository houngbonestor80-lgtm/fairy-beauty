"use client";

import { useEffect, useRef, useState } from "react";

/** Vidéo de la fondatrice : boucle muette, un bouton pour l'écouter avec le son. */
export default function FounderVideo({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    const v = ref.current;
    const el = box.current;
    if (!v || !el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !reduce) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  function toggle() {
    const v = ref.current;
    if (!v) return;
    if (!sound) {
      v.src = "/fondatrice/germyne.mp4";
      v.muted = false;
      v.currentTime = 0;
      v.play().catch(() => {});
    } else {
      v.muted = true;
    }
    setSound(!sound);
  }

  return (
    <div className={`fvideo ${className}`} ref={box}>
      <video
        ref={ref}
        src="/fondatrice/germyne-loop.mp4"
        poster="/fondatrice/germyne-video.jpg"
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Germyne, fondatrice de Fairy Beauty, en vidéo"
      />
      <button className="fvideo-btn" onClick={toggle} data-dust>
        {sound ? "Couper le son" : "▶ Écouter Germyne"}
      </button>
    </div>
  );
}
