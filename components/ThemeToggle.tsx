"use client";

import { useEffect, useState } from "react";

type Preference = "system" | "light" | "dark";
const MODES: Preference[] = ["system", "light", "dark"];
import { THEME_STORAGE_KEY as STORAGE_KEY } from "@/lib/theme";


function readPreference(): Preference {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) as Preference | null;
    if (saved && MODES.includes(saved)) return saved;
  } catch {
    /* Storage may be disabled. */
  }
  return "system";
}

function apply(preference: Preference) {
  const system = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  const theme = preference === "system" ? system : preference;
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.dataset.themePreference = preference;
  root.style.colorScheme = theme;
}

const ICONS: Record<Preference, React.ReactElement> = {
  system: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
    </svg>
  ),
  light: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
    </svg>
  ),
  dark: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
    </svg>
  ),
};

/** Cycles System → Light → Dark, remembered in localStorage and synced across tabs. */
export default function ThemeToggle() {
  // "system" on the server and first client render, so hydration matches; the
  // real preference is read right after mount.
  const [preference, setPreference] = useState<Preference>("system");

  useEffect(() => {
    let current = readPreference();
    setPreference(current);
    apply(current);

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystem = () => apply(current);
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY && e.key !== null) return;
      current = readPreference();
      setPreference(current);
      apply(current);
    };
    media.addEventListener("change", onSystem);
    window.addEventListener("storage", onStorage);
    const onLocal = (e: Event) => {
      current = (e as CustomEvent<Preference>).detail;
    };
    window.addEventListener("portfolio-theme", onLocal);
    return () => {
      media.removeEventListener("change", onSystem);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("portfolio-theme", onLocal);
    };
  }, []);

  const cycle = () => {
    const next = MODES[(MODES.indexOf(preference) + 1) % MODES.length];
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
    setPreference(next);
    apply(next);
    window.dispatchEvent(new CustomEvent("portfolio-theme", { detail: next }));
  };

  const label = preference[0].toUpperCase() + preference.slice(1);
  const nextLabel = MODES[(MODES.indexOf(preference) + 1) % MODES.length];

  return (
    <button
      id="theme-toggle"
      type="button"
      className="theme-toggle"
      onClick={cycle}
      aria-label={`Tema: ${label}. Ganti ke ${nextLabel}`}
      title={`Tema: ${label}`}
    >
      <span id="theme-icon" aria-hidden="true">
        {ICONS[preference]}
      </span>
      <span id="theme-label">{label}</span>
    </button>
  );
}
