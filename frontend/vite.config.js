import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { nodePolyfills } from "vite-plugin-node-polyfills";

export default defineConfig({
  plugins: [
    react(),
    nodePolyfills({ include: ["buffer", "process", "stream", "util", "events"], globals: { Buffer: true, global: true, process: true } }),
  ],
  define: { "process.env": {}, global: "globalThis" },
  optimizeDeps: { include: ["buffer", "process"], esbuildOptions: { define: { global: "globalThis" } } },
});