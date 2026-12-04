"use client";
import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import Magnetic from "@/components/ui/Magnetic";
import HeroPortrait from "@/components/ui/HeroPortrait";

const chars = (t: string) => t.split("").map((c, i) => <span key={i} className="char">{c}</span>);

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia(ref);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const intro = gsap.timeline({ paused: true, defaults: { ease: "power4.out" } })
        .from(".hp-back", { scaleY: 0, transformOrigin: "bottom", duration: 1.2 }, 0)
        .from(".hp-photo", { yPercent: 14, opacity: 0, duration: 1.3 }, 0.2)
        .from(".hp-word, .hp-front", { opacity: 0, duration: 1 }, 0.7)
        .from(".char", { yPercent: 115, duration: 1.1, stagger: 0.028 }, 0.15)
        .from(".hero-fade", { y: 24, opacity: 0, duration: 0.9, stagger: 0.1 }, 0.6);
      const play = () => intro.play();
      if (document.documentElement.dataset.ready) play();
      else window.addEventListener("intro:done", play, { once: true });
      gsap.to(".hero-copy", { yPercent: -12, opacity: 0.2, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } });
      return () => window.removeEventListener("intro:done", play);
    });
    return () => mm.revert();
  }, []);
  return (
    <section id="home" ref={ref} className="hero">
      <div className="hero-glow" aria-hidden />
      <HeroPortrait />
      <div className="wrap hero-copy relative z-10 pointer-events-none">
        <p className="hero-fade eyebrow">Hello, I&apos;m</p>
        <h1 className="display font-bold uppercase">
          <span className="sr-only">Pulavarason, Creative Developer</span>
          <span aria-hidden className="hero-name">{chars("Pulavarason")}</span>
          <span aria-hidden className="hero-role">{chars("Creative")} <span className="inline-block w-[.3em]" />{chars("Developer")}</span>
        </h1>
        <p className="hero-fade mt-6 max-w-md text-base text-muted md:text-lg">
          Turning ideas into immersive digital experiences through code, creativity and technology.
        </p>
        <div className="hero-fade pointer-events-auto mt-8 flex flex-wrap gap-3">
          <Magnetic><a href="#projects" className="btn btn-solid">Explore my work <ArrowUpRight size={16} /></a></Magnetic>
          <Magnetic><a href="#contact" className="btn">Let&apos;s connect</a></Magnetic>
        </div>
      </div>
      <a href="#about" className="scroll-cue hero-fade" aria-label="Scroll to About"><span>Scroll</span><ArrowDown size={14} /></a>
    </section>
  );
}
