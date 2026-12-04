import Image from "next/image";
import type { Project } from "@/data/projects";

export default function ProjectVisual({ p }: { p: Project }) {
  return (
    <div className="visual" style={{ ["--p" as string]: p.accent }}>
      {p.placeholder ? (
        <div className="flex h-full min-h-[260px] items-center justify-center border border-dashed border-line">
          <div className="text-center">
            <span className="display text-6xl text-accent" aria-hidden>+</span>
            <p className="eyebrow mt-3">Project slot available</p>
          </div>
        </div>
      ) : p.image ? (
        <Image src={p.image} alt={`${p.title} interface preview`} fill sizes="(max-width: 1024px) 100vw, 65vw" className="object-cover object-top" />
      ) : (
        <>
          <svg viewBox="0 0 800 500" role="img" aria-label={`${p.title} abstract concept artwork, not a product screenshot`} preserveAspectRatio="xMidYMid slice">
            {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${i * 66} 0V500M0 ${i * 42}H800`} className="grid-line" />)}
            {p.art === "chart" ? (
              <>
                {Array.from({ length: 24 }, (_, i) => {
                  const y = 350 - i * 9 - Math.round(Math.sin(i * 1.7) * 40);
                  return <path key={i} d={`M${60 + i * 29} ${y - 30}v100M${60 + i * 29} ${y}v42`} stroke="var(--p)" strokeWidth={i % 3 ? 2 : 1} opacity=".45" />;
                })}
                <path d="M40 400C140 380 170 290 260 310S370 240 450 250S560 120 640 160S730 90 770 80" fill="none" stroke="var(--p)" strokeWidth="4" />
              </>
            ) : (
              <>
                {Array.from({ length: 9 }, (_, i) => {
                  const a = (i / 9) * Math.PI * 2, x = Math.round(400 + Math.cos(a) * 230), y = Math.round(250 + Math.sin(a) * 165);
                  return <g key={i}><path d={`M400 250L${x} ${y}`} stroke="var(--p)" opacity=".5" /><circle cx={x} cy={y} r={14 + (i % 3) * 8} fill="var(--p)" opacity=".8" /></g>;
                })}
                <circle cx="400" cy="250" r="64" fill="none" stroke="var(--p)" strokeWidth="3" /><circle cx="400" cy="250" r="34" fill="var(--p)" />
              </>
            )}
          </svg>
          <span className="visual-tag">Concept art · screenshot not available</span>
        </>
      )}
    </div>
  );
}
