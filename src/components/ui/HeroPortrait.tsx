"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

/** Layered portrait: type, arch and photo move at different depths with the pointer. */
export default function HeroPortrait() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const move = (e: PointerEvent) => {
      ref.current?.style.setProperty("--px", (e.clientX / innerWidth - 0.5).toFixed(3));
      ref.current?.style.setProperty("--py", (e.clientY / innerHeight - 0.5).toFixed(3));
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return (
    <div ref={ref} className="hp">
      <div className="hp-stage">
        <div className="hp-layer hp-back" aria-hidden><div className="hp-arch" /></div>
        <div className="hp-layer hp-word" aria-hidden><span className="display">DEV</span></div>
        <div className="hp-layer hp-photo">
          <Image src="/images/pulav-hero.webp" alt="Pulavarason K" fill priority sizes="(max-width: 899px) 80vw, 40vw" className="object-contain object-bottom" />
        </div>
        <div className="hp-layer hp-front" aria-hidden>
          <span className="hp-tag hp-tag-a">React · Next.js</span>
          <span className="hp-tag hp-tag-b">GSAP · Three.js</span>
        </div>
      </div>
    </div>
  );
}
