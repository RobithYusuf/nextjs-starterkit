"use client";

import ThemeIcon from "@/components/common/ThemeIcon";
import { useTheme } from "@/context/ThemeContext";

/** Round button for the header. */
export function ThemeToggleButton() {
  const { toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      className="relative flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
    >
      <ThemeIcon />
    </button>
  );
}
