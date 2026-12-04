"use client";
import { useSyncExternalStore } from "react";
export type Theme = "dark" | "light";
const subscribe = (cb: () => void) => {
  const o = new MutationObserver(cb);
  o.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => o.disconnect();
};
export const useTheme = () =>
  useSyncExternalStore<Theme>(subscribe, () => (document.documentElement.dataset.theme as Theme) || "dark", () => "dark");
