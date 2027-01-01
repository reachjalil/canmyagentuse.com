import { comparisonPlugin } from "./scripts/comparison-plugin.mjs";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [comparisonPlugin()],
  test: {
    include: ["src/**/*.test.ts"],
    environment: "node",
  },
});
