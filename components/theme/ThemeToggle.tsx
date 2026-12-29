"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { setTheme } = useTheme();
  return (
    <button
      type="button"
      className="icon-button theme-toggle"
      onClick={() => setTheme(document.documentElement.classList.contains("dark") ? "light" : "dark")}
    >
      <span className="dark:hidden">
        <Moon size={19} />
        <span className="sr-only">Switch to dark mode</span>
      </span>
      <span className="hidden dark:block">
        <Sun size={20} />
        <span className="sr-only">Switch to light mode</span>
      </span>
    </button>
  );
}
