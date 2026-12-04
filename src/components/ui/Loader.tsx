"use client";
import { useEffect, useState } from "react";

/** Intro screen: counter, name reveal, then a curtain lift. Sets html[data-ready] when done. */
export default function Loader() {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<"load" | "exit" | "done">("load");

  useEffect(() => {
    const root = document.documentElement;
    const ready = () => { root.dataset.ready = "1"; window.dispatchEvent(new Event("intro:done")); };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { ready(); setPhase("done"); return; }
    root.style.overflow = "hidden";
    let raf = 0, t1 = 0, t2 = 0, loaded = false;
    const photo = new Image();
    photo.onload = photo.onerror = () => { loaded = true; };
    photo.src = "/images/pulav-hero.webp";
    const start = performance.now();
    const tick = (now: number) => {
      // at least 1.8s; waits for the hero photo, but never longer than 5s
      const t = Math.min(1, (now - start) / 1800);
      const done = t === 1 && (loaded || now - start > 5000);
      setCount(done ? 100 : Math.min(96, Math.round((1 - Math.pow(1 - t, 3)) * 100)));
      if (!done) { raf = requestAnimationFrame(tick); return; }
      t1 = window.setTimeout(() => { setPhase("exit"); root.style.overflow = ""; ready(); }, 200);
      t2 = window.setTimeout(() => setPhase("done"), 1200);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); clearTimeout(t1); clearTimeout(t2); root.style.overflow = ""; };
  }, []);

  if (phase === "done") return null;
  return (
    <div className={`loader ${phase === "exit" ? "loader-exit" : ""}`} role="status" aria-label="Loading portfolio">
      <div className="loader-mark" aria-hidden><i /><i /><span className="display">PK</span></div>
      <p className="display loader-name" aria-hidden>
        {"PULAVARASON".split("").map((c, i) => <span key={i} style={{ animationDelay: `${i * 0.06}s` }}>{c}</span>)}
      </p>
      <div className="loader-foot" aria-hidden>
        <span className="eyebrow">Creative Developer</span>
        <span className="display loader-count">{count}%</span>
      </div>
      <div className="loader-bar" aria-hidden style={{ transform: `scaleX(${count / 100})` }} />
    </div>
  );
}
