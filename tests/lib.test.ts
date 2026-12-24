import { describe, expect, it } from "vitest";
import { addDays, parseDateString, toDateString } from "@/lib/date";
import { getPageItems } from "@/lib/pagination";
import { cn } from "@/lib/utils";

describe("cn", () => {
  it("lets later classes win", () => {
    expect(cn("px-4 py-2", "px-6")).toBe("py-2 px-6");
  });

  it("keeps a custom text size next to a text color", () => {
    expect(cn("text-theme-sm", "text-gray-500")).toBe(
      "text-theme-sm text-gray-500",
    );
    expect(cn("text-sm", "text-theme-xs")).toBe("text-theme-xs");
  });

  it("ignores falsy values", () => {
    expect(cn("a", false, undefined, null, "b")).toBe("a b");
  });
});

describe("date helpers", () => {
  it("uses the local day, not the UTC day", () => {
    // 02:00 in Jakarta is still the previous day in UTC.
    const date = new Date(2026, 0, 1, 2);
    expect(date.toISOString().slice(0, 10)).toBe("2025-12-31");
    expect(toDateString(date)).toBe("2026-01-01");
  });

  it("round-trips a date string", () => {
    expect(toDateString(parseDateString("2024-02-29"))).toBe("2024-02-29");
  });

  it("adds days across months without changing the input", () => {
    const date = parseDateString("2026-01-31");
    expect(toDateString(addDays(date, 1))).toBe("2026-02-01");
    expect(toDateString(date)).toBe("2026-01-31");
  });
});

describe("getPageItems", () => {
  it("lists every page when there are few", () => {
    expect(getPageItems(1, 3)).toEqual([1, 2, 3]);
    expect(getPageItems(1, 0)).toEqual([]);
  });

  it("adds an ellipsis only where pages are skipped", () => {
    expect(getPageItems(1, 10)).toEqual([1, 2, 3, 4, 5, "ellipsis-end", 10]);
    expect(getPageItems(5, 10)).toEqual([
      1,
      "ellipsis-start",
      4,
      5,
      6,
      "ellipsis-end",
      10,
    ]);
    expect(getPageItems(10, 10)).toEqual([1, "ellipsis-start", 6, 7, 8, 9, 10]);
  });

  it("always contains the current page exactly once", () => {
    for (let total = 1; total <= 20; total++) {
      for (let current = 1; current <= total; current++) {
        const items = getPageItems(current, total);
        expect(items.filter((item) => item === current)).toHaveLength(1);
        expect(new Set(items).size).toBe(items.length);
        expect(items).toHaveLength(Math.min(total, 7));
      }
    }
  });
});
