"use client";
import { useSyncExternalStore } from "react";

const storageKey = "evyplex-theme";
let fallback: "light" | "dark" | undefined;
function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh);
  window.addEventListener("evyplex-theme-change", refresh);
  return () => {
    window.removeEventListener("storage", refresh);
    window.removeEventListener("evyplex-theme-change", refresh);
  };
}
function preference() {
  try {
    const stored = localStorage.getItem(storageKey);
    return stored === "dark" || stored === "light" ? stored : fallback;
  } catch {
    return fallback;
  }
}

export default function ThemeToggle() {
  const mode = useSyncExternalStore(subscribe, preference, () => undefined);
  function toggle() {
    const dark = mode
      ? mode === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    const next = dark ? "light" : "dark";
    try {
      localStorage.setItem(storageKey, next);
    } catch {
      fallback = next;
    }
    window.dispatchEvent(new Event("evyplex-theme-change"));
  }
  return (
    <button
      type="button"
      data-theme={mode}
      className="theme-toggle"
      aria-label="Switch light and dark mode"
      title="Switch light and dark mode"
      onClick={toggle}
    >
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path className="moon" d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z" />
        <g className="sun">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </g>
      </svg>
    </button>
  );
}
