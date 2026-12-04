export type Project = {
  slug: string; title: string; category: string; description: string;
  /** Only technologies verified in the repository. Empty = not yet confirmed. */
  tech: string[]; image?: string; imageNote?: string; live?: string; github?: string;
  art: "chart" | "network" | "photo"; accent: string;
  placeholder?: boolean;
};

export const projects: Project[] = [
  { slug: "sync-fitness-studio", title: "SYNC Fitness Studio", category: "Fitness Studio Website",
    description: "A website project for SYNC Fitness Studio.", tech: [], art: "network", accent: "#6d5dfc",
    live: "https://sync-fitness-studio.vercel.app/", github: "https://github.com/Pulavarason/SYNC-FITNESS-STUDIO" },
  { slug: "billing-software", title: "Billing Software", category: "Business Application",
    description: "A billing and business management application focused on practical workflows and usability.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Razorpay"],
    image: "/images/projects/billing-software.png", live: "https://billing-software-paid.vercel.app", art: "photo", accent: "#c2661d" },
  { slug: "amsa-portfolio", title: "Amsa Portfolio", category: "Portfolio Website",
    description: "A portfolio website project for Amsa.", tech: [], art: "network", accent: "#6d5dfc",
    live: "https://amsareka-portfolio.vercel.app",
    github: "https://github.com/Pulavarason/Amsa-Portfolio" },
  { slug: "dark-knight-fitness", title: "Dark Knight Fitness", category: "Fitness Studio Website",
    description: "A website project for Dark Knight Fitness.", tech: [], image: "/images/projects/dark-knight.jpg",
    live: "https://dark-knight-fitness.vercel.app/", art: "photo", accent: "#c2661d" },
  { slug: "voltt-fitness", title: "VOLTT Fitness", category: "Fitness Studio Website",
    description: "A website project for VOLTT Fitness.", tech: [], image: "/images/projects/voltt.jpg",
    live: "https://volt-fitness-site.vercel.app", art: "photo", accent: "#c2661d" },
];
