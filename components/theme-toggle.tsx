"use client";

import { Moon, Sun } from "@phosphor-icons/react";
import { useEffect, useSyncExternalStore } from "react";
import { tr, type Locale } from "@/lib/portfolio-copy";

function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener("theme-change", notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener("theme-change", notify);
  };
}

function isLight() {
  try {
    return localStorage.getItem("portfolio-theme") === "light";
  } catch {
    return document.documentElement.dataset.theme === "light";
  }
}

export function ThemeToggle({ locale }: { locale: Locale }) {
  const light = useSyncExternalStore(subscribe, isLight, () => false);
  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
  }, [light]);

  function toggle() {
    const next = light ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // The current page still reflects the choice.
    }
    window.dispatchEvent(new Event("theme-change"));
  }

  const label = light ? tr(locale, ["Mode sombre", "Dark mode"]) : tr(locale, ["Mode clair", "Light mode"]);
  return (
    <button className="theme-toggle" type="button" onClick={toggle} title={label} aria-label={label}>
      {light ? <Moon aria-hidden="true" /> : <Sun aria-hidden="true" />}
    </button>
  );
}
