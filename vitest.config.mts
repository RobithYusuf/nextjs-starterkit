import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Ahead of UTC, so a date that wrongly goes through UTC shifts by a day.
process.env.TZ = "Asia/Jakarta";

export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  oxc: { jsx: { runtime: "automatic" } },
  plugins: [
    {
      // Next.js turns .svg files into components; do the same here.
      name: "svg-component",
      enforce: "pre",
      load(id) {
        if (!id.endsWith(".svg")) return;
        return `import { createElement } from "react";
export default (props) => createElement("svg", props);`;
      },
    },
  ],
  test: {
    environment: "jsdom",
    include: ["tests/**/*.test.{ts,tsx}"],
    setupFiles: ["./tests/setup.ts"],
    restoreMocks: true,
  },
});
