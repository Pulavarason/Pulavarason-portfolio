"use client";
import { useState } from "react";
import { skillGroups, type Skill } from "@/data/skills";
import Words from "@/components/ui/Words";

const RADII = [48, 21, 34];

export default function Skills() {
  const [active, setActive] = useState<Skill>(skillGroups[0].skills[0]);
  const [paused, setPaused] = useState(false);
  const Icon = active.icon;
  return (
    <section id="skills" className="section overflow-clip bg-surface">
      <div className="wrap">
        <p className="eyebrow">Tech stack</p>
        <h2 className="display title-lg"><Words text="A SYSTEM IN ORBIT." /></h2>
        <p className="mt-4 max-w-lg text-muted">Hover, tap or tab to any technology to see how I use it.</p>
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.35fr_1fr]">
          <div className={`orbit ${paused ? "paused" : ""}`} data-reveal
            onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
            {skillGroups.map((g, gi) => {
              const r = RADII[gi];
              return (
                <div key={g.id} className={`orbit-track track-${gi}`} role="group" aria-label={g.label}>
                  <div className="orbit-line" style={{ inset: `${50 - r}%` }} />
                  {g.skills.map((s, i) => {
                    const a = (i / g.skills.length) * Math.PI * 2 + gi * 0.7;
                    const I = s.icon;
                    return (
                      <span key={s.name} className="node-pos" style={{ left: `${(50 + Math.cos(a) * r).toFixed(3)}%`, top: `${(50 + Math.sin(a) * r).toFixed(3)}%` }}>
                        <button className="node" aria-pressed={active.name === s.name} aria-label={s.name}
                          onPointerEnter={() => setActive(s)} onFocus={() => setActive(s)} onClick={() => setActive(s)}>
                          <I aria-hidden />
                        </button>
                      </span>
                    );
                  })}
                </div>
              );
            })}
            <div className="orbit-core" aria-hidden><Icon key={active.name} /></div>
          </div>
          <div>
            <div aria-live="polite" className="min-h-32 border-l-2 border-accent pl-5">
              <h3 className="display text-3xl font-bold">{active.name}</h3>
              <p className="mt-2 text-muted">{active.text}</p>
            </div>
            {skillGroups.map((g) => (
              <div key={g.id} className="mt-7">
                <h3 className="eyebrow">{g.label}</h3>
                <ul className="flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <li key={s.name}><button className="chip" aria-pressed={active.name === s.name} onClick={() => setActive(s)} onPointerEnter={() => setActive(s)}>{s.name}</button></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
