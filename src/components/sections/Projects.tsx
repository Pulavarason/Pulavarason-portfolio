"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { projects, type Project } from "@/data/projects";
import ProjectVisual from "@/components/ui/ProjectVisual";
import Magnetic from "@/components/ui/Magnetic";
import Words from "@/components/ui/Words";

function Links({ p }: { p: Project }) {
  return (
    <>
      {p.live ? <a className="btn" href={p.live} target="_blank" rel="noreferrer">Live site <ArrowUpRight size={15} /></a>
        : <span className="unavailable">Live link unavailable</span>}
      {p.github ? <a className="btn" href={p.github} target="_blank" rel="noreferrer"><SiGithub aria-hidden /> GitHub</a>
        : <span className="unavailable">Source not public</span>}
    </>
  );
}

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (open) { dialog.current?.showModal(); document.documentElement.style.overflow = "hidden"; }
    return () => { document.documentElement.style.overflow = ""; };
  }, [open]);

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <p className="eyebrow">Selected work</p>
        <h2 className="display title-xl"><Words text="FEATURED PROJECTS." /></h2>
        <div className="mt-16 space-y-24 md:space-y-36">
          {projects.map((p, i) => (
            <article key={p.slug} className={`project layout-${i % 3}`}>
              <button className="project-media" data-reveal onClick={() => !p.placeholder && setOpen(p)} aria-label={p.placeholder ? "Project placeholder" : `View ${p.title} case study`}>
                <div className="project-zoom"><ProjectVisual p={p} /></div>
              </button>
              <div className="project-info" data-reveal>
                <p className="eyebrow">Project {String(i + 1).padStart(2, "0")} — {p.category}</p>
                <h3 className="display project-title">{p.title}</h3>
                <p className="mt-4 max-w-md text-muted">{p.description}</p>
                {p.tech.length > 0 && <ul className="mt-5 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="chip">{t}</li>)}</ul>}
                {!p.placeholder && <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Magnetic><button className="btn btn-solid" onClick={() => setOpen(p)}>View project <ArrowUpRight size={15} /></button></Magnetic>
                  <Links p={p} />
                </div>}
              </div>
            </article>
          ))}
        </div>
      </div>
      <dialog ref={dialog} className="case" onClose={() => setOpen(null)} aria-labelledby="case-title" data-lenis-prevent
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}>
        {open && (
          <div className="p-5 md:p-10">
            <button className="btn float-right" onClick={() => dialog.current?.close()} aria-label="Close case study"><X size={16} /></button>
            <p className="eyebrow">{open.category}</p>
            <h3 id="case-title" className="display clear-both text-3xl font-bold uppercase md:text-5xl">{open.title}</h3>
            <div className="relative mt-6 aspect-[16/10]"><ProjectVisual p={open} /></div>
            {open.imageNote && <p className="mt-2 text-xs text-muted">{open.imageNote}</p>}
            <p className="mt-6 text-lg">{open.description}</p>
            <h4 className="eyebrow mt-8">Technologies</h4>
            {open.tech.length ? <ul className="flex flex-wrap gap-2">{open.tech.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
              : <p className="text-muted">Details available on request.</p>}
            <div className="mt-8 flex flex-wrap items-center gap-3"><Links p={open} /></div>
          </div>
        )}
      </dialog>
    </section>
  );
}
