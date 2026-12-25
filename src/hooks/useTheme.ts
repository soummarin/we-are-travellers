import { useEffect, useState, useCallback } from "react";

export type Theme = "dark" | "light";
export type ThemePreference = Theme | null;
const STORAGE_KEY = "wat-theme";

function getSystemTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  return window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function getStoredPreference(): ThemePreference {
  if (typeof window === "undefined") return null;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "dark" || stored === "light") return stored;
  } catch {
    return null;
  }
  return null;
}

function applyTheme(resolved: Theme, preference: ThemePreference) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.classList.remove("light", "dark");
  root.classList.add(resolved);
  root.dataset.theme = resolved;

  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  if (colorSchemeMeta) {
    colorSchemeMeta.setAttribute("content", preference ?? "light dark");
  }
}

export const useTheme = () => {
  const [preference, setPreference] = useState<ThemePreference>(getStoredPreference);
  const [systemTheme, setSystemTheme] = useState<Theme>(getSystemTheme);

  const theme: Theme = preference ?? systemTheme;

  useEffect(() => {
    applyTheme(theme, preference);
  }, [theme, preference]);

  useEffect(() => {
    const media = window.matchMedia?.("(prefers-color-scheme: light)");
    const onMediaChange = () => {
      setSystemTheme(media?.matches ? "light" : "dark");
    };
    media?.addEventListener?.("change", onMediaChange);

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        setPreference(e.newValue === "dark" || e.newValue === "light" ? e.newValue : null);
      }
    };
    window.addEventListener("storage", onStorage);

    return () => {
      media?.removeEventListener?.("change", onMediaChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const toggle = useCallback(() => {
    const currentResolved = preference ?? systemTheme;
    const target: Theme = currentResolved === "dark" ? "light" : "dark";
    const nextPreference: ThemePreference = target === systemTheme ? null : target;
    try {
      if (nextPreference === null) {
        localStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, nextPreference);
      }
    } catch {
      // Ignore storage failures in restricted contexts
    }
    setPreference(nextPreference);
  }, [preference, systemTheme]);

  const setTheme = useCallback((next: Theme) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage failures
    }
    setPreference(next);
  }, []);

  return { theme, preference, toggle, setTheme };
};
