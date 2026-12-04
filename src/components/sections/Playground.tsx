"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { Shape } from "@/components/three/PlaygroundScene";

const Scene = dynamic(() => import("@/components/three/PlaygroundScene"), { ssr: false });
const WORD = "PLAYGROUND";

export default function Playground() {
  const [shape, setShape] = useState<Shape>("knot");
  const [wire, setWire] = useState(false);
  const [burst, setBurst] = useState(0);
  const [near, setNear] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const letters = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "400px" });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const move = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    ref.current?.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current?.style.setProperty("--my", `${e.clientY - r.top}px`);
    letters.current.forEach((l) => {
      if (!l) return;
      const b = l.getBoundingClientRect();
      const k = Math.max(0, 1 - Math.hypot(e.clientX - b.x - b.width / 2, e.clientY - b.y - b.height / 2) / 220);
      l.style.fontVariationSettings = `"wght" ${Math.round(400 + k * 400)}`;
      l.style.transform = `translateY(${-k * 14}px)`;
    });
  };

  return (
    <section ref={ref} id="playground" className="playground section" onPointerMove={move} aria-labelledby="pg-title">
      <div className="spot" aria-hidden />
      <div className="wrap relative">
        <p className="eyebrow">Creative lab</p>
        <h2 id="pg-title" className="display pg-title" aria-label={WORD}>
          {WORD.split("").map((c, i) => <span key={i} aria-hidden ref={(el) => { letters.current[i] = el; }}>{c}</span>)}
        </h2>
        <div className="pg-stage" data-cursor>{near && <Scene shape={shape} wire={wire} burst={burst} onBurst={() => setBurst((b) => b + 1)} />}</div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {(["knot", "gem", "ring"] as Shape[]).map((s) => <button key={s} className="chip capitalize" aria-pressed={shape === s} onClick={() => setShape(s)}>{s}</button>)}
          <button className="chip" aria-pressed={wire} onClick={() => setWire(!wire)}>Wireframe</button>
          <button className="chip" onClick={() => setBurst(burst + 1)}>Burst particles</button>
        </div>
        <p className="mt-4 text-center text-sm text-muted">Drag the object to throw it. Tap it to scatter the particles.</p>
      </div>
    </section>
  );
}
