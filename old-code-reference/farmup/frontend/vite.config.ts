import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// https://vite.dev/config/
export default defineConfig(({ mode }: { mode: string }) => ({
  plugins: [
    react(),
    tsconfigPaths(), // <— add this
  ],
  // Keep the manual alias for '@' as a backstop
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
    },
  },
  base: mode === "production" ? "/static/" : "/",
  build: { outDir: "dist", emptyOutDir: true, sourcemap: true },
}));
