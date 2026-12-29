"use client";

import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  // Both labels render on the server and CSS picks one, so hydration never mismatches.
  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}
      className="min-h-11 rounded-md border border-line px-3 text-sm"
    >
      <span className="in-data-[theme=light]:hidden">Light theme</span>
      <span className="hidden in-data-[theme=light]:inline">Dark theme</span>
    </button>
  );
}
