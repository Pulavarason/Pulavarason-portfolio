"use client";
import { useEffect } from "react";
import { gsap } from "@/lib/gsap";

/** One controller for all scroll effects: data-reveal, data-words, data-parallax. */
export default function Reveals() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) =>
        gsap.from(el, { y: 48, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } }));
      gsap.utils.toArray<HTMLElement>("[data-words]").forEach((el) =>
        gsap.from(el.querySelectorAll(".w > span"), { yPercent: 110, duration: 1, stagger: 0.06, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 85%" } }));
    });
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 900px)", () => {
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) =>
        gsap.fromTo(el, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: el.parentElement, scrub: true } }));
    });
    return () => mm.revert();
  }, []);
  return null;
}
