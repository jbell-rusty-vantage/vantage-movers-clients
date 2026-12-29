import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: { alias: {
    "@": fileURLToPath(new URL("./src", import.meta.url)),
    // The package's own no-op, which Next.js also picks for server code.
    "server-only": fileURLToPath(new URL("../../packages/api-client/node_modules/server-only/empty.js", import.meta.url)),
  } },
  test: { environment: "node", include: ["src/**/*.test.ts"] },
});
