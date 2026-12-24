import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { ThemeToggleButton } from "@/components/common/ThemeToggleButton";
import { ThemeProvider } from "@/context/ThemeContext";
import { THEME_STORAGE_KEY, themeInitScript } from "@/lib/theme";

const root = document.documentElement;

beforeEach(() => {
  localStorage.clear();
  root.className = "";
});

describe("theme", () => {
  it("restores the saved theme before React loads", () => {
    localStorage.setItem(THEME_STORAGE_KEY, "dark");
    new Function(themeInitScript)();
    expect(root).toHaveClass("dark");
  });

  it("falls back to the default theme when the saved value is unknown", () => {
    localStorage.setItem(THEME_STORAGE_KEY, "purple");
    new Function(themeInitScript)();
    expect(root).not.toHaveClass("dark");
  });

  it("switches and remembers the theme", async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <ThemeToggleButton />
      </ThemeProvider>,
    );
    const button = screen.getByRole("button", { name: "Toggle dark mode" });

    await user.click(button);
    expect(root).toHaveClass("dark");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");

    await user.click(button);
    expect(root).not.toHaveClass("dark");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
  });
});
