export const site = {
  name: "Pulavarason K",
  title: "Full Stack Developer | Creative Developer | UI/UX Enthusiast",
  email: "pulavarsonk@gmail.com", // taken from your old resume: please confirm
  location: "Chennai, India",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://pulavarason-portfolio.vercel.app",
  github: "https://github.com/Pulavarason",
  linkedin: "https://www.linkedin.com/in/pulavarson-3b5051238/", // from your old portfolio: please confirm
  summary:
    "I am a full stack developer passionate about building modern, interactive, visually engaging digital experiences. I specialize in developing responsive web applications, premium websites, dashboards, and interactive interfaces.",
};
export const nav = [
  ["home", "Home"], ["about", "About"], ["skills", "Skills"],
  ["projects", "Projects"], ["experience", "Experience"], ["contact", "Contact"],
] as const;
export const journey = [
  { year: "2025", text: "Frontend Development Experience" },
  { year: "2026", text: "Expanding into advanced creative development and interactive applications." },
];
export const stats = [
  { value: "1+", label: "Years of professional experience" },
  { value: "MCA", label: "Master of Computer Applications" },
  { value: "3", label: "Project slots" },
];
export const experience = [
  {
    company: "VESTRA TECHNOLOGIES",
    role: "Full Stack Developer",
    duration: "September 15, 2026 – Present · Currently working here",
    image: "/images/vestra-technologies.png",
    status: "Current role",
  },
  {
    company: "PRINCE CAPITAL",
    role: "Frontend Developer",
    duration: "May 2025 – June 2026 · 1 year and 1 month",
    image: "/images/prince-capital.png",
    status: "Previous role",
    points: [
      ["Interfaces", "Frontend interface development."],
      ["React", "React.js development."],
      ["APIs", "API integration."],
      ["Live data", "Real-time data interfaces."],
      ["Teamwork", "Collaboration with backend developers."],
      ["Markets", "Stock market prediction interface development."],
    ],
  },
];
