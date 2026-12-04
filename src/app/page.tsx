import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Playground from "@/components/sections/Playground";
import Contact from "@/components/sections/Contact";
import SmoothScroll from "@/components/animations/SmoothScroll";
import Reveals from "@/components/animations/Reveals";
import Loader from "@/components/ui/Loader";
import Cursor from "@/components/ui/Cursor";

export default function Page() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Loader />
      <noscript><style>{`.loader{display:none}`}</style></noscript>
      <Navbar />
      <main id="main">
        <Hero /><About /><Skills /><Projects /><Experience /><Playground /><Contact />
      </main>
      <SmoothScroll /><Reveals /><Cursor />
    </>
  );
}
