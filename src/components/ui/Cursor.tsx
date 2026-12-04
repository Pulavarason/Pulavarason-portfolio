"use client";
import { useEffect, useRef } from "react";
import { useMedia } from "@/hooks/useMedia";

/** Trailing ring that complements the native cursor, so it never gets lost. */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
  useEffect(() => {
    if (!enabled) return;
    let x = -100, y = -100, cx = x, cy = y, raf = 0;
    const loop = () => {
      cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
      if (ref.current) ref.current.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      raf = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      ref.current?.classList.toggle("is-hover", !!(e.target as Element).closest?.("a,button,input,textarea,[data-cursor]"));
    };
    window.addEventListener("pointermove", move);
    loop();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", move); };
  }, [enabled]);
  return enabled ? <div ref={ref} className="cursor" aria-hidden><i /></div> : null;
}
