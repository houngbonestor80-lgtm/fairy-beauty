"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Hero « Féerie » : des milliers de grains d'or, de nacre et de rose s'assemblent
 * pour écrire « Fairy Beauty » ; la souris les écarte ; au scroll ils s'envolent et
 * un cercle de lumière s'ouvre sur une réalisation du salon.
 */
export default function FairyHero() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const font = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current!;
    const cv = canvas.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let disposed = false;
    let raf = 0;
    const cleanups: (() => void)[] = [];

    (async () => {
      const THREE = await import("three");
      if (disposed) return;

      let W = el.clientWidth, H = window.innerHeight;
      const DPR = Math.min(window.devicePixelRatio || 1, 2);
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: false, alpha: true, powerPreference: "high-performance" });
      } catch {
        el.classList.add("no-gl"); // pas de WebGL : titre doré de secours
        return;
      }
      const onLost = (e: Event) => { e.preventDefault(); el.classList.add("no-gl"); };
      cv.addEventListener("webglcontextlost", onLost);
      renderer.setPixelRatio(DPR);
      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, -1000, 1000);

      // Police réellement chargée par next/font (Fraunces)
      const family = getComputedStyle(font.current!).fontFamily;
      await document.fonts.ready;
      const mobile = W < 700;
      const size = mobile ? W * 0.26 : Math.min(W * 0.15, 250);
      await Promise.all([
        document.fonts.load(`600 ${size}px ${family}`),
        document.fonts.load(`italic 600 ${size}px ${family}`),
      ]).catch(() => {});
      if (disposed) return;

      // Échantillonne le texte → positions cibles des particules
      const c = document.createElement("canvas");
      c.width = W; c.height = H;
      const x = c.getContext("2d")!;
      x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle";
      x.font = `600 ${size}px ${family}`;
      if (mobile) {
        x.fillText("Fairy", W / 2, H * 0.36);
        x.font = `italic 600 ${size}px ${family}`;
        x.fillText("Beauty", W / 2, H * 0.36 + size * 0.95);
      } else {
        x.fillText("Fairy", W / 2 - size * 1.55, H * 0.44);
        x.font = `italic 600 ${size}px ${family}`;
        x.fillText("Beauty", W / 2 + size * 1.2, H * 0.44);
      }
      const d = x.getImageData(0, 0, W, H).data;
      const pts: [number, number][] = [];
      const step = mobile ? 2 : 3;
      for (let y = 0; y < H; y += step)
        for (let xx = 0; xx < W; xx += step) if (d[(y * W + xx) * 4 + 3] > 128) pts.push([xx - W / 2, H / 2 - y]);

      const EXTRA = Math.round(pts.length * 0.35);
      const N = pts.length + EXTRA;
      const target = new Float32Array(N * 3), start = new Float32Array(N * 3), seed = new Float32Array(N), free = new Float32Array(N);
      for (let i = 0; i < N; i++) {
        const a = Math.random() * Math.PI * 2, r = (0.35 + Math.random() * 0.9) * Math.max(W, H) * 0.6;
        start[i * 3] = Math.cos(a) * r; start[i * 3 + 1] = Math.sin(a) * r;
        if (i < pts.length) {
          target[i * 3] = pts[i][0] + (Math.random() - 0.5) * 1.5;
          target[i * 3 + 1] = pts[i][1] + (Math.random() - 0.5) * 1.5;
        } else {
          target[i * 3] = (Math.random() - 0.5) * W * 1.1;
          target[i * 3 + 1] = (Math.random() - 0.5) * H * 1.1;
          free[i] = 1;
        }
        seed[i] = Math.random();
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(target, 3));
      geo.setAttribute("aStart", new THREE.BufferAttribute(start, 3));
      geo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
      geo.setAttribute("aFree", new THREE.BufferAttribute(free, 1));

      const uniforms = {
        uTime: { value: 0 },
        uForm: { value: reduce ? 1 : 0 },
        uDisperse: { value: 0 },
        uMouse: { value: new THREE.Vector2(9999, 9999) },
        uPR: { value: DPR },
        uSize: { value: mobile ? 3.4 : 4.6 },
      };
      const mat = new THREE.ShaderMaterial({
        uniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: /* glsl */ `
          attribute vec3 aStart; attribute float aSeed; attribute float aFree;
          uniform float uTime,uForm,uDisperse,uPR,uSize; uniform vec2 uMouse;
          varying float vSeed; varying float vAlpha;
          float ease(float t){ return t<.5 ? 4.*t*t*t : 1.-pow(-2.*t+2.,3.)/2.; }
          void main(){
            vSeed = aSeed;
            float f = ease(clamp(uForm*1.35 - aSeed*0.35, 0., 1.));
            vec3 p = mix(aStart, position, f);
            float sw = (1.-f) * 0.9;
            p.xy = mat2(cos(sw),-sin(sw),sin(sw),cos(sw)) * p.xy;
            p.x += sin(uTime*0.8 + aSeed*40.) * (1.2 + aFree*14.);
            p.y += cos(uTime*0.6 + aSeed*30.) * (1.2 + aFree*14.);
            vec2 dm = p.xy - uMouse; float dist = length(dm);
            p.xy += normalize(dm + 0.0001) * max(0., 120. - dist) * 0.9;
            vec2 dir = normalize(position.xy + vec2(0.001));
            p.xy += (dir * (250. + aSeed*650.) + vec2(0., 400. + aSeed*500.)) * uDisperse;
            vAlpha = (1. - uDisperse*0.85) * (aFree > .5 ? 0.55 : 1.);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
            float tw = 0.65 + 0.35*sin(uTime*3. + aSeed*60.);
            gl_PointSize = uSize * uPR * (0.55 + aSeed*0.9) * tw * (aFree>.5 ? 1.25 : 1.);
          }`,
        fragmentShader: /* glsl */ `
          varying float vSeed; varying float vAlpha;
          void main(){
            vec2 c = gl_PointCoord - .5; float d = length(c);
            float a = pow(smoothstep(.5, 0., d), 1.6);
            vec3 gold = vec3(.93,.77,.48), pearl = vec3(1.,.96,.90), rose = vec3(.96,.62,.70);
            vec3 col = vSeed < .55 ? gold : (vSeed < .82 ? pearl : rose);
            float core = smoothstep(.18, 0., d);
            gl_FragColor = vec4(col + core*.35, min(1., a * vAlpha * 1.7));
          }`,
      });
      const points = new THREE.Points(geo, mat);
      scene.add(points);

      const mouse = new THREE.Vector2(9999, 9999), mT = new THREE.Vector2(9999, 9999);
      const onMove = (e: PointerEvent) => {
        const r = cv.getBoundingClientRect();
        mT.set(e.clientX - r.left - W / 2, H / 2 - (e.clientY - r.top));
      };
      const onLeave = () => mT.set(9999, 9999);
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
      el.addEventListener("touchend", onLeave);

      const resize = () => {
        W = el.clientWidth; H = window.innerHeight;
        renderer.setSize(W, H, false);
        camera.left = -W / 2; camera.right = W / 2; camera.top = H / 2; camera.bottom = -H / 2;
        camera.updateProjectionMatrix();
      };
      resize();
      window.addEventListener("resize", resize);

      // Rendu seulement quand le hero est visible
      let visible = true;
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) loop(); });
      io.observe(el);
      const onVis = () => { if (!document.hidden && visible && !raf) loop(); };
      document.addEventListener("visibilitychange", onVis);
      const clock = new THREE.Clock();
      const loop = () => {
        raf = 0;
        if (!visible || disposed || document.hidden) return;
        uniforms.uTime.value = clock.getElapsedTime();
        if (mT.x > 5000) mouse.set(9999, 9999);
        else { if (mouse.x > 5000) mouse.copy(mT); mouse.lerp(mT, 0.12); }
        uniforms.uMouse.value.copy(mouse);
        renderer.render(scene, camera);
        raf = requestAnimationFrame(loop);
      };
      loop();

      let tl: gsap.core.Timeline | undefined;
      if (!reduce) {
        gsap.to(uniforms.uForm, {
          value: 1, duration: 3.4, ease: "power2.inOut", delay: 0.3,
          onComplete: () => el.querySelector(".fh-glow")?.classList.add("on"),
        });
        gsap.from(el.querySelectorAll(".fh-tag > *"), { y: 20, opacity: 0, stagger: 0.15, duration: 1.2, delay: 2.6, ease: "power3.out" });
        tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 1 } });
        tl.to(uniforms.uDisperse, { value: 1, duration: 0.5, ease: "power1.in" }, 0.05)
          .to(el.querySelectorAll(".fh-tag, .fh-hint"), { opacity: 0, y: -20, duration: 0.15 }, 0)
          .fromTo(el.querySelector(".fh-reveal"), { clipPath: "circle(0% at 50% 45%)" }, { clipPath: "circle(75% at 50% 45%)", duration: 0.45, ease: "power2.inOut" }, 0.2)
          .to(el.querySelector(".fh-claim"), { opacity: 1, duration: 0.01 }, 0.6)
          .to(el.querySelectorAll(".fh-claim .ln > span"), { y: 0, stagger: 0.06, duration: 0.25, ease: "power3.out" }, 0.6);
        el.querySelectorAll<HTMLVideoElement>("video").forEach((v) => v.play().catch(() => {}));
      }

      cleanups.push(() => {
        tl?.scrollTrigger?.kill(); tl?.kill();
        io.disconnect();
        window.removeEventListener("resize", resize);
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
        el.removeEventListener("touchend", onLeave);
        document.removeEventListener("visibilitychange", onVis);
        cv.removeEventListener("webglcontextlost", onLost);
        geo.dispose(); mat.dispose(); renderer.dispose();
        renderer.forceContextLoss(); // libère vraiment la carte graphique (limite ~16 contextes par navigateur)
      });
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      cleanups.forEach((f) => f());
    };
  }, []);

  return (
    <header className="fhero" ref={root}>
      <div className="fh-stage">
        <div className="fh-aura" />
        <div className="fh-glow" />
        <div className="fh-reveal">
          <video className="bg" src="/realisations/v03-loop.mp4" muted loop playsInline preload="metadata" />
          <video className="fg" src="/realisations/v03.mp4" poster="/realisations/v03.jpg" muted loop playsInline preload="metadata" />
        </div>
        <canvas className="fh-dust" ref={canvas} aria-hidden />
        <p className="fh-fallback serif" aria-hidden>Fairy <em>Beauty</em></p>
        <span ref={font} className="serif fh-font" aria-hidden>Fairy</span>
        <h1 className="sr">Fairy Beauty, salon d&apos;esthétique à Hevié</h1>
        <div className="fh-tag">
          <small>Salon d&apos;esthétique · Hevié</small>
          <p>Maquillage, gele noués haut, pose de perruque, soins et formations. Sur rendez-vous, 7 jours sur 7.</p>
          <Link href="/reserver" className="btn">Réserver mon créneau <span className="arr">→</span></Link>
        </div>
        <p className="fh-claim serif">
          <span className="ln"><span>Un peu de poussière d&apos;or,</span></span>
          <span className="ln"><span>beaucoup de talent :</span></span>
          <span className="ln"><span><em>vous êtes prête.</em></span></span>
        </p>
        <span className="fh-hint"><i />Défiler</span>
      </div>
    </header>
  );
}
