import { readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { getSearchEntries, searchPages } from "@/config/navigation";

/** URLs of all `page.tsx` files; route groups like `(admin)` are left out. */
function getRoutes(dir = "src/app", route = ""): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory()) {
      const segment = entry.name.startsWith("(") ? "" : `/${entry.name}`;
      return getRoutes(join(dir, entry.name), route + segment);
    }
    return entry.name === "page.tsx" ? [route || "/"] : [];
  });
}

describe("navigation", () => {
  const paths = getSearchEntries().map(({ path }) => path);

  it("only links to pages that exist", () => {
    const routes = getRoutes();
    expect(routes).toContain("/calendar");
    expect(paths.filter((path) => !routes.includes(path))).toEqual([]);
  });

  it("links to each page once", () => {
    expect(new Set(paths).size).toBe(paths.length);
  });

  it("finds pages by name and group, in any case and order", () => {
    const names = (query: string) => searchPages(query).map(({ name }) => name);
    expect(names("CHART line")).toEqual(["Line Chart"]);
    expect(names("authentication")).toEqual([
      "Sign In",
      "Sign Up",
      "Reset Password",
    ]);
    expect(names("does not exist")).toEqual([]);
  });
});
