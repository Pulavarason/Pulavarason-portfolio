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
    github: "https://github.com/Pulavarason/SYNC-FITNESS-STUDIO" },
  { slug: "billing-software", title: "Billing Software", category: "Business Application",
    description: "A billing and business management application focused on practical workflows and usability.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Razorpay"],
    image: "/images/projects/billing-software.png", art: "photo", accent: "#c2661d" },
  { slug: "amsa-portfolio", title: "Amsa Portfolio", category: "Portfolio Website",
    description: "A portfolio website project for Amsa.", tech: [], art: "network", accent: "#6d5dfc",
    github: "https://github.com/Pulavarason/Amsa-Portfolio" },
];
