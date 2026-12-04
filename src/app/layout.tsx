import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";
import "@/styles/globals.css";
import { site } from "@/data/site";

const description = "Pulavarason K, frontend and creative developer building interactive web experiences with React, Next.js, GSAP and Three.js.";
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Pulavarason K — Frontend & Creative Developer",
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: site.name, title: "Pulavarason K — Creative Developer", description, images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Pulavarason K portfolio" }] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

// Runs before paint: saved choice first, otherwise the system preference.
const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.dataset.theme=t})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const person = { "@context": "https://schema.org", "@type": "Person", name: site.name, jobTitle: "Full Stack Developer", url: site.url, sameAs: [site.github, site.linkedin] };
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
