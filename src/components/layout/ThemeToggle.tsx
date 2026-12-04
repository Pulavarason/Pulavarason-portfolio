"use client";
import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

export default function ThemeToggle() {
  const theme = useTheme();
  const toggle = (e: React.MouseEvent) => {
    const next = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    const apply = () => {
      root.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch {}
    };
    root.style.setProperty("--tx", `${e.clientX}px`);
    root.style.setProperty("--ty", `${e.clientY}px`);
    const doc = document as Document & { startViewTransition?: (cb: () => void) => void };
    if (!doc.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) apply();
    else doc.startViewTransition(() => flushSync(apply));
  };
  return (
    <button onClick={toggle} className="toggle" aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
      <Sun size={13} aria-hidden /><Moon size={13} aria-hidden /><span className="knob" />
    </button>
  );
}
