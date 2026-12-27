import { useEffect, useState } from "react";

export type CatalogTheme = {
  bg: { base: string; subtle: string; elevated: string };
  text: { primary: string; secondary: string };
  border: { default: string; subtle: string };
  shadow: string;
  dark: boolean;
};

export const THEME_KEY = "design-catalog-01-theme";

const LIGHT: CatalogTheme = {
  bg: { base: "#F6F3EC", subtle: "#EBE6DC", elevated: "#FBF8F2" },
  text: { primary: "#1C1917", secondary: "#6F6860" },
  border: { default: "#D5CFC4", subtle: "#E4DED3" },
  shadow: "0 10px 28px rgba(28, 25, 23, 0.10)",
  dark: false,
};

const DARK: CatalogTheme = {
  bg: { base: "#12100E", subtle: "#1C1916", elevated: "#1A1714" },
  text: { primary: "#EBE4D8", secondary: "#9C948A" },
  border: { default: "#2C2824", subtle: "#24201C" },
  shadow: "none",
  dark: true,
};

type ThemeName = "light" | "dark";

const listeners = new Set<() => void>();

function readStoredTheme(): ThemeName | null {
  try {
    const stored = window.localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // Storage unavailable.
  }
  return null;
}

function readPrefersDark(): boolean {
  try {
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  } catch {
    return false;
  }
}

export function readInitialTheme(): ThemeName {
  if (typeof window === "undefined") return "light";
  return readStoredTheme() ?? (readPrefersDark() ? "dark" : "light");
}

let current: ThemeName = typeof window === "undefined" ? "light" : readInitialTheme();

function applyTheme(name: ThemeName) {
  const theme = name === "dark" ? DARK : LIGHT;
  const root = document.documentElement;
  root.style.colorScheme = name;
  root.style.background = theme.bg.base;
  root.style.setProperty("--bg-base", theme.bg.base);
  root.style.setProperty("--bg-subtle", theme.bg.subtle);
  root.style.setProperty("--bg-elevated", theme.bg.elevated);
  root.style.setProperty("--text-primary", theme.text.primary);
  root.style.setProperty("--text-secondary", theme.text.secondary);
  root.style.setProperty("--border-default", theme.border.default);
  root.style.setProperty("--border-subtle", theme.border.subtle);
  root.dataset.theme = name;
}

function notify() {
  for (const listener of listeners) listener();
}

export function setCatalogTheme(name: ThemeName) {
  current = name;
  try {
    window.localStorage.setItem(THEME_KEY, name);
  } catch {
    // Storage unavailable: keep the choice for this session.
  }
  applyTheme(name);
  notify();
}

export function toggleCatalogTheme() {
  setCatalogTheme(current === "dark" ? "light" : "dark");
}

if (typeof window !== "undefined") {
  applyTheme(current);
}

export function useCatalogTheme(): CatalogTheme {
  const [, setTick] = useState(0);

  useEffect(() => {
    const sync = () => setTick((value) => value + 1);
    listeners.add(sync);
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (readStoredTheme()) return;
      current = media.matches ? "dark" : "light";
      applyTheme(current);
      notify();
    };
    media.addEventListener("change", onChange);
    return () => {
      listeners.delete(sync);
      media.removeEventListener("change", onChange);
    };
  }, []);

  return current === "dark" ? DARK : LIGHT;
}
