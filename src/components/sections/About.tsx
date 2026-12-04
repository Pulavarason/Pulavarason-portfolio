import Image from "next/image";
import { journey, site, stats } from "@/data/site";
import Words from "@/components/ui/Words";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <p className="eyebrow">About</p>
        <h2 className="display title-xl"><Words text="BEYOND THE CODE." /></h2>
        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <figure className="portrait lg:col-span-5" data-reveal data-cursor>
            <div className="overflow-hidden">
              <div data-parallax>
                <Image src="/images/pulav-about.jpg" alt="Pulavarason K in a black suit, seated at his office desk" width={1086} height={1448} sizes="(max-width: 1024px) 100vw, 40vw" />
              </div>
            </div>
            <figcaption><span>Pulavarason K</span><span>{site.location}</span></figcaption>
          </figure>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="display text-2xl leading-snug md:text-4xl"><Words text="I believe great digital experiences are built at the intersection of design, technology and imagination." /></p>
            <p className="mt-8 text-muted" data-reveal>{site.summary}</p>
            <p className="mt-4 text-muted" data-reveal>I hold a Master of Computer Applications (MCA) and currently work as a Full Stack Developer at VESTRA TECHNOLOGIES.</p>
            <ol className="mt-12 border-t border-line">
              {journey.map((j) => (
                <li key={j.year} data-reveal className="flex gap-8 border-b border-line py-6">
                  <span className="display text-2xl font-bold text-accent">{j.year}</span><span className="self-center">{j.text}</span>
                </li>
              ))}
            </ol>
            <dl className="mt-10 grid grid-cols-3 gap-4">
              {stats.map((s) => (
                <div key={s.label} data-reveal className="flex flex-col">
                  <dt className="order-2 mt-2 text-xs text-muted">{s.label}</dt>
                  <dd className="display text-3xl font-bold md:text-5xl">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
