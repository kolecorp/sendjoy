"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ComputerIcon, Moon02Icon, Sun03Icon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";

type ThemeChoice = "system" | "light" | "dark";

const THEME_EVENT = "sendjoy-theme-change";

function readStoredTheme(): ThemeChoice {
  if (typeof window === "undefined") return "system";
  try {
    const stored = localStorage.getItem("color-scheme");
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // Ignore storage access errors
  }
  return "system";
}

function readSystemScheme(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function subscribeTheme(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const onChange = () => {
    const choice = readStoredTheme();
    if (choice === "system") {
      document.documentElement.classList.toggle("dark", media.matches);
    }
    callback();
  };
  media.addEventListener("change", onChange);
  window.addEventListener("storage", onChange);
  window.addEventListener(THEME_EVENT, onChange);
  return () => {
    media.removeEventListener("change", onChange);
    window.removeEventListener("storage", onChange);
    window.removeEventListener(THEME_EVENT, onChange);
  };
}

function applyScheme(choice: ThemeChoice) {
  try {
    if (choice === "system") {
      localStorage.removeItem("color-scheme");
    } else {
      localStorage.setItem("color-scheme", choice);
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }

  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute("content", choice === "system" ? "light dark" : choice);
  }

  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const resolvedDark = choice === "dark" || (choice === "system" && prefersDark);
  document.documentElement.classList.toggle("dark", resolvedDark);
  window.dispatchEvent(new Event(THEME_EVENT));
}

export function ThemeControl({ className }: { className?: string }) {
  const choice = React.useSyncExternalStore(
    subscribeTheme,
    readStoredTheme,
    (): ThemeChoice => "system"
  );
  const systemScheme = React.useSyncExternalStore(
    subscribeTheme,
    readSystemScheme,
    (): "light" | "dark" => "light"
  );

  const options: { value: ThemeChoice; label: string; icon: typeof Sun03Icon }[] = [
    {
      value: "system",
      label: `System (${systemScheme === "dark" ? "Dark" : "Light"})`,
      icon: ComputerIcon,
    },
    { value: "light", label: "Light", icon: Sun03Icon },
    { value: "dark", label: "Dark", icon: Moon02Icon },
  ];

  return (
    <div
      role="group"
      aria-label="Color theme preference"
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full border border-border bg-card p-1",
        className
      )}
    >
      {options.map((opt) => {
        const active = choice === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => applyScheme(opt.value)}
            aria-pressed={active}
            title={opt.label}
            className={cn(
              "inline-flex min-h-7 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring",
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <HugeiconsIcon icon={opt.icon} className="size-3.5" strokeWidth={1.8} />
            <span>{opt.value === "system" ? "Auto" : opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
