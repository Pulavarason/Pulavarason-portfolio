import type { IconType } from "react-icons";
import { SiReact, SiNextdotjs, SiJavascript, SiHtml5, SiCss, SiTailwindcss, SiRedux, SiGreensock, SiThreedotjs, SiFramer } from "react-icons/si";
import { TbApi, TbDevices, TbComponents, TbCube } from "react-icons/tb";

export type Skill = { name: string; icon: IconType; text: string };
export const skillGroups: { id: string; label: string; skills: Skill[] }[] = [
  { id: "frontend", label: "Frontend", skills: [
    { name: "React.js", icon: SiReact, text: "Component-driven interfaces with predictable state." },
    { name: "Next.js", icon: SiNextdotjs, text: "Routing, rendering and SEO for production React apps." },
    { name: "JavaScript", icon: SiJavascript, text: "The language behind every interaction I build." },
    { name: "HTML5", icon: SiHtml5, text: "Semantic, accessible page structure." },
    { name: "CSS3", icon: SiCss, text: "Layout, motion and theming." },
    { name: "Tailwind CSS", icon: SiTailwindcss, text: "Consistent design systems built quickly." },
    { name: "Redux", icon: SiRedux, text: "Shared application state for data-heavy screens." },
  ]},
  { id: "development", label: "Development", skills: [
    { name: "REST APIs", icon: TbApi, text: "Connecting interfaces to live backend data." },
    { name: "Responsive Design", icon: TbDevices, text: "One experience from phone to widescreen." },
    { name: "Component Architecture", icon: TbComponents, text: "Reusable pieces that stay maintainable." },
  ]},
  { id: "creative", label: "Creative Technologies", skills: [
    { name: "GSAP", icon: SiGreensock, text: "Timelines and scroll-driven animation." },
    { name: "Three.js", icon: SiThreedotjs, text: "Real-time 3D in the browser." },
    { name: "React Three Fiber", icon: TbCube, text: "Three.js scenes written as React components." },
    { name: "Framer Motion", icon: SiFramer, text: "Fluid UI transitions and gestures." },
  ]},
];
