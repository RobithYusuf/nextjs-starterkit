"use client";

import ThemeIcon from "@/components/common/ThemeIcon";
import { useTheme } from "@/context/ThemeContext";

/** Floating button for pages without the header. */
export default function ThemeTogglerTwo() {
  const { toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      className="inline-flex size-14 items-center justify-center rounded-full bg-brand-500 text-white transition-colors hover:bg-brand-600"
    >
      <ThemeIcon />
    </button>
  );
}
