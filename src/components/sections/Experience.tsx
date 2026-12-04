import Image from "next/image";
import { experience } from "@/data/site";
import Words from "@/components/ui/Words";

export default function Experience() {
  return (
    <section id="experience" className="section bg-surface">
      <div className="wrap">
        <p className="eyebrow">Experience</p>
        <h2 className="display title-lg"><Words text="WHERE I’VE WORKED." /></h2>
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {experience.map((x) => (
            <article key={x.company} className="border-t border-line pt-8" data-reveal>
              <div className="flex min-h-16 items-center justify-between gap-6">
                <div>
                  <p className="eyebrow">{x.status}</p>
                  <h3 className="display mt-2 text-2xl font-bold md:text-3xl">{x.company}</h3>
                </div>
                <div className="relative size-20 shrink-0 overflow-hidden rounded bg-white">
                  <Image src={x.image} alt={`${x.company} logo`} fill sizes="80px" className="object-contain" />
                </div>
              </div>
              <p className="display mt-6 text-2xl text-accent">{x.role}</p>
              <p className="mt-2 text-muted">{x.duration}</p>
              {x.points && <ol className="mt-8 border-l border-line">
                {x.points.map(([k, v], i) => (
                  <li key={k} className="relative border-b border-line py-5 pl-7">
                    <span className="absolute -left-[5px] top-8 size-[9px] rounded-full bg-accent" aria-hidden />
                    <p className="eyebrow">{String(i + 1).padStart(2, "0")} · {k}</p>
                    <p className="display text-xl md:text-2xl">{v}</p>
                  </li>
                ))}
              </ol>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
